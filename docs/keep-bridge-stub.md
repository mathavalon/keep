# Keep Bridge para sites

O Keep usa um único contrato para WordPress, HTML estático e integrações HTTP customizadas. A stack muda o receptor, não o payload enviado pela interface.

No protótipo, `public/keep-connectors.js` não faz requisições. Ele simula teste e publicação, grava a configuração e registra o último envio no navegador. Os exemplos abaixo mostram como implementar um receptor real no site.

## Persistência do protótipo

O módulo usa a chave `keep-ui-v1` do `localStorage`.

```json
{
  "connectors": {
    "Marca": {
      "stack": "wordpress",
      "endpoint": "https://marca.com/wp-json/keep/v1/publish",
      "siteKey": "demo-key",
      "mode": "draft",
      "status": "connected"
    }
  },
  "lastPublish": {
    "workspace": "Marca",
    "payload": {},
    "response": {},
    "publishedAt": "ISO"
  }
}
```

Leituras e gravações preservam as outras propriedades já existentes em `keep-ui-v1`.

## Contrato HTTP real

O bridge real recebe:

- Método: `POST`
- `Content-Type: application/json`
- `X-Keep-Site-Key: <siteKey>`
- Corpo: um `KeepPublishPayload`

```json
{
  "v": 1,
  "workspace": "Marca",
  "slug": "titulo-do-artigo",
  "title": "Título do artigo",
  "excerpt": "Resumo curto",
  "html": "<article>...</article>",
  "templateId": "ebookgpt",
  "language": "pt-BR",
  "mode": "draft",
  "idempotencyKey": "uuid"
}
```

O receptor responde:

```json
{
  "ok": true,
  "url": "https://marca.com/titulo-do-artigo",
  "remoteId": "123"
}
```

Em caso de falha:

```json
{
  "ok": false,
  "error": "Motivo seguro para exibir ao operador"
}
```

O receptor deve guardar `idempotencyKey` e devolver o resultado anterior quando receber a mesma chave novamente. Assim, uma repetição não cria dois artigos.

## WordPress

O endpoint esperado é:

```text
https://marca.com/wp-json/keep/v1/publish
```

Esboço de plugin:

```php
<?php
/**
 * Plugin Name: Keep Publish Bridge
 */

add_action('rest_api_init', function () {
    register_rest_route('keep/v1', '/publish', [
        'methods' => 'POST',
        'callback' => 'keep_publish_article',
        'permission_callback' => function (WP_REST_Request $request) {
            $received = (string) $request->get_header('x-keep-site-key');
            $expected = (string) get_option('keep_site_key');
            return $expected !== '' && hash_equals($expected, $received);
        },
    ]);
});

function keep_publish_article(WP_REST_Request $request) {
    $payload = $request->get_json_params();

    if (($payload['v'] ?? null) !== 1) {
        return new WP_REST_Response(['ok' => false, 'error' => 'Versão inválida'], 400);
    }

    $mode = ($payload['mode'] ?? 'draft') === 'publish' ? 'publish' : 'draft';
    $post_id = wp_insert_post([
        'post_type' => 'post',
        'post_status' => $mode,
        'post_name' => sanitize_title($payload['slug'] ?? ''),
        'post_title' => sanitize_text_field($payload['title'] ?? ''),
        'post_excerpt' => sanitize_textarea_field($payload['excerpt'] ?? ''),
        'post_content' => wp_kses_post($payload['html'] ?? ''),
    ], true);

    if (is_wp_error($post_id)) {
        return new WP_REST_Response([
            'ok' => false,
            'error' => $post_id->get_error_message(),
        ], 500);
    }

    update_post_meta($post_id, '_keep_idempotency_key', sanitize_text_field(
        $payload['idempotencyKey'] ?? ''
    ));

    return new WP_REST_Response([
        'ok' => true,
        'url' => get_permalink($post_id),
        'remoteId' => (string) $post_id,
    ], 200);
}
```

Antes de produção, complete o esboço com busca por `_keep_idempotency_key`, validação de todos os campos, limite de tamanho, log seguro e uma tela administrativa para rotacionar a chave.

## HTML estático

Um site estático precisa de um receptor HTTPS separado. Ele pode ser uma função serverless, Worker ou serviço pequeno. O receptor não precisa editar o site diretamente. Pode gravar um arquivo ou colocar o payload em uma fila para o pipeline de build.

Exemplo de fluxo:

1. Receber e validar `X-Keep-Site-Key`.
2. Validar o payload e consultar `idempotencyKey`.
3. Converter `slug` em um nome seguro.
4. Gravar `content/articles/<slug>.html` ou enviar o payload a uma fila.
5. Disparar o build do site.
6. Responder com `ok`, `url` e `remoteId`.

Esboço de receptor Node com gravação atômica:

```js
import { mkdir, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function receiveKeepPublish(request) {
  if (request.headers.get('x-keep-site-key') !== process.env.KEEP_SITE_KEY) {
    return Response.json({ ok: false, error: 'Não autorizado' }, { status: 401 });
  }

  const payload = await request.json();
  const slug = String(payload.slug || '').toLowerCase();
  if (payload.v !== 1 || !/^[a-z0-9-]+$/.test(slug)) {
    return Response.json({ ok: false, error: 'Payload inválido' }, { status: 400 });
  }

  const directory = join(process.cwd(), 'content', 'articles');
  const target = join(directory, `${slug}.html`);
  const temporary = `${target}.tmp`;
  await mkdir(directory, { recursive: true });
  await writeFile(temporary, payload.html, 'utf8');
  await rename(temporary, target);

  return Response.json({
    ok: true,
    url: `https://marca.com/${slug}`,
    remoteId: payload.idempotencyKey
  });
}
```

Se o deploy não tiver disco persistente, use fila, repositório, bucket ou banco como destino. Nunca aceite `slug` como caminho livre.

## HTTP customizado

Para a stack `custom`, o endpoint é qualquer URL HTTPS controlada pelo site. Ele recebe o mesmo método, cabeçalho, payload e formato de resposta.

O adaptador do receptor pode transformar o payload depois da entrada:

- mapear `title`, `excerpt` e `html` para o CMS;
- traduzir `draft|publish` para os status internos;
- associar `templateId` e `language` a campos do destino;
- guardar `workspace` e `idempotencyKey` como metadados;
- devolver o identificador e a URL do conteúdo criado.

Não altere o contrato do Keep para acomodar o CMS. Faça a tradução dentro do receptor customizado.

## Checklist de produção

- HTTPS obrigatório.
- Chave armazenada no servidor, nunca em código versionado.
- Comparação segura e rotação da chave.
- CORS limitado à origem do Keep quando o envio sair do navegador.
- Limite de tamanho e validação de HTML.
- Idempotência persistente.
- Logs sem `siteKey` nem conteúdo sensível.
- Respostas de erro sem detalhes internos.
- Publicação em `draft` como padrão seguro.
