# Keep Brand: pontos de integração

`keep-brand.js` é um módulo clássico sem bundler. Ele expõe `window.KeepBrand` e usa o documento `keep-ui-v1` no `localStorage`.

## 1. Carregar o módulo

Inclua o script antes de `keep-app.js` na página que inicia o app:

```html
<script src="/keep-brand.js"></script>
<script src="/keep-app.js"></script>
```

## 2. Preservar o documento compartilhado

O `persist()` atual de `keep-app.js` substitui todo o valor de `keep-ui-v1`. Isso apagaria `brandHearts`, `customWorkspaces` e `connectors` após outra ação do app.

Faça o `persist()` mesclar o estado do app com o documento já salvo:

```js
function persist() {
  try {
    const document = savedRead();
    localStorage.setItem('keep-ui-v1', JSON.stringify(Object.assign(document, {
      brand: state.brand,
      plan: state.plan,
      profile: state.profile,
      drafts: state.drafts,
      page: state.page,
      connections: state.connections,
      siteName: state.siteName,
      notify: state.notify,
      articleHtml: state.articleHtml,
      articleTitle: state.articleTitle
    })));
  } catch {
    toast('O navegador não permitiu salvar as alterações nesta sessão.');
  }
}
```

## 3. Criar o rascunho com o template da marca

No envio de `new-article-form`, substitua a chamada de `defaultArticle(title)` pelo Brand Heart do workspace:

```js
const heart = window.KeepBrand.getHeart(state.brand);
state.articleTitle = title;
state.articleHtml = state.drafts.find((draft) => draft.title === title)?.html ||
  window.KeepBrand.renderTemplate(heart.templateId, {
    title,
    topic: title,
    brand: state.brand,
    heart
  });
```

O HTML retornado contém um único `<article>` e funciona dentro de `#article-content`. O `<h1>` continua disponível para a rotina atual que atualiza `state.articleTitle`.

## 4. Mostrar as dicas de voz no writer

No início de `writerPage()`, leia o coração uma vez:

```js
const heart = window.KeepBrand.getHeart(state.brand);
```

Adicione o checklist a um painel da lateral:

```js
'<div class="panel">' +
  window.KeepBrand.applyVoiceHints(heart) +
'</div>'
```

## 5. Escolher e salvar o Brand Heart

Use a lista pública para preencher o seletor:

```js
window.KeepBrand.listTemplates().map((template) =>
  '<option value="' + template.id + '">' + template.name + '</option>'
).join('');
```

Ao abrir o formulário:

```js
const heart = window.KeepBrand.getHeart(state.brand);
```

Ao salvar:

```js
window.KeepBrand.saveHeart(state.brand, {
  voice: {
    tone: form.tone.value,
    person: form.person.value,
    forbidden: form.forbidden.value.split(',').map((item) => item.trim()).filter(Boolean),
    cta: form.cta.value
  },
  imagery: {
    style: form.imageStyle.value,
    ratio: form.imageRatio.value,
    palette: [form.colorInk.value, form.colorAccent.value, form.colorPaper.value]
  },
  templateId: form.templateId.value
});
```

`saveHeart()` preserva as demais propriedades do documento `keep-ui-v1`, normaliza campos ausentes e devolve o coração salvo.

## 6. Troca de workspace

Não mantenha um Brand Heart global em memória. Sempre chame `getHeart(state.brand)` depois de trocar `state.brand`, antes de abrir o writer ou as configurações. Assim cada workspace mantém voz, direção visual e template próprios.

## 7. IDs canônicos

- `digest`: leitura leve (ex-Digest).
- `editorial`: ritmo editorial inspirado em Carsales, com rótulos em PT-BR.
