# OFICIAL — Contrato Hermes — Avalon Insights

> Variação do contrato Digest (leitura leve) / Editorial (leitura completa) para o hub **Avalon Insights** (dogfood Keep).  
> Idioma inicial: **somente `pt` (pt-BR)**. Multilíngue fica fora deste MVP.  
> Autor: Equipe Avalon / Avalon Ecossistema.  
> Seed Keep: `data/avalon_workspace.json` · Painel: workspace `avalon`.

Cada matéria publicada no Insights é **um** registro PT-BR. Sem clonar campos de idioma neste slice.

---

## Categorias (pilares fechados)

Um id da lista. Nunca inventar outro.

| id | Rótulo | Quando usar |
| --- | --- | --- |
| `operacao` | Operação de Agência | App, briefings, design systems, capacidade do time, stack de gestão. |
| `ia-criativa` | IA Criativa | Dragões, Studio, consistência visual, automação criativa. |
| `yara` | Yara / Vendas | Qualificação 24h, CRM, API, perda de leads, atendimento. |
| `funil` | Funil Infinito / Growth | GTM, perpétuo, retenção, previsibilidade de receita, 5 camadas. |
| `academy` | Academy / Cases | Treinamento do time, método Avalon, cases e prova social. |

Antes de escrever, conferir o catálogo no Keep. Preferir a prateleira com menos posts.

---

## Âncoras de produto (obrigatório citar com naturalidade)

App Avalon · Dragões · Studio · Yara · Academy · Funil Infinito

Todo artigo deve responder: **como isso muda a operação de quem usa Avalon?**

---

## Campos mínimos (rascunho Keep / futuro CMS)

| Campo | Regra |
| --- | --- |
| `slug` | Minúsculas, hífen, único, imutável. |
| `title` | H1 e title da aba. Busca principal + marca Avalon. Sem travessão longo (`—`). |
| `excerpt` | 150 a 160 caracteres. Meta description. Não copiar a 1ª frase do corpo. |
| `contentMd` | Sequência abaixo. Sem placeholders. Sem travessão longo. |
| `coverUrl` | Absoluta, 16:9, arquivo com `avalon` no nome. |
| `categories` | Array com **um** id da tabela. |
| `tags` | 5 a 8 buscas reais em PT-BR. |
| `readingTime` | `ceil(words/200)` (mín. 1). |
| `language` | `pt` |

---

## `contentMd`, nesta ordem

Exatamente **seis** `##` (H2) e **dois** `###` no final (continuar + referências).

1. Dois parágrafos de abertura. O primeiro responde a pergunta sem rodeio (GEO). O segundo é o destaque em **negrito**.
2. GIF Giphy relevante + legenda em itálico.
3. `##` primeiro desenvolvimento.
4. Citação em blockquote.
5. `##` do gráfico + tabela (`Item` \| `Valor`) + nota em itálico (se ilustrativo, dizer).
6. `##` segundo desenvolvimento + lista com ≥3 itens acionáveis.
7. Imagem de corpo (arquivo com `avalon`) + legenda.
8. Insight em itálico.
9. Callout em blockquote: linha 1 em negrito (título), linha 2 texto.
10. `##` fecho com próximo passo.
11. `##` Depois de publicar — práticas SEO/GEO, links internos e externos.
12. `###` Continue no Insights · `###` Referências.

Esqueleto:

```md
Primeiro parágrafo. Responde a pergunta deste assunto.

**Frase de destaque, específica.**

![texto alternativo do gif](https://media.giphy.com/media/ID/giphy.gif)

*Legenda do gif.*

## Título do primeiro desenvolvimento

Parágrafos deste desenvolvimento.

> Uma frase que só este assunto sustentaria.

## Título do gráfico

| Item | Valor |
| --- | --- |
| Nome | 0 |
| Nome | 0 |

*Nota: o que o número representa. Se for ilustrativo, dizer isso.*

## Título do segundo desenvolvimento

- Item acionável
- Item acionável
- Item acionável

![texto alternativo](https://cdn.example.com/avalon-nome.webp)

*Legenda da imagem.*

*Insight que avança o texto, sem repetir a abertura.*

> **Título do callout**
>
> Texto curto do callout.

## Título do fecho

Último parágrafo. Próximo passo do leitor (App, Yara ou Academy).

## Depois de publicar

- Título direto, com a busca principal e a marca Avalon.
- Descrição de 150 a 160 caracteres que responde a pergunta.
- Links internos para outras matérias do Insights / páginas de produto.
- Links externos para fontes oficiais.
- Imagem com avalon no nome do arquivo.

### Continue no Insights

- [Título da outra matéria](/insights/slug-da-outra-materia)

### Referências

- [Nome da fonte oficial](https://url-da-fonte)
```

---

## SEO e GEO

- Abertura citável nos dois primeiros parágrafos.
- Tags e H2 carregam as buscas reais.
- Pelo menos um link interno e um externo oficial.
- JSON-LD futuro: `Article` + `publisher` Organization Avalon Ecossistema; produtos citados como `SoftwareApplication` quando houver página de produto.

---

## Validação Keep (rascunho no editor)

- Workspace = Avalon.
- Categoria = um dos 5 pilares.
- `contentMd` segue a ordem Hermes.
- Âncora de produto presente.
- Sem travessão longo.
- Catálogo Avalon ainda pode estar vazio: links internos podem apontar para home de produto (`/`, Yara, Academy) até o hub ter malha.
