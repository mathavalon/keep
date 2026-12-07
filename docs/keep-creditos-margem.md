# Keep — Créditos & margem (modelo interno)

## Decisão de produto

- **Moeda única no UI:** `Créditos Keep`.
- Usuário **não** vê duas carteiras. Isso reduz atrito e bate com a arquitetura comercial (OS + packs).
- **Texto e imagem** entram no mesmo saldo, mas o custo interno é separado para cálculo de margem.

Fonte de verdade no front: `KEEP_PRICING` em `public/keep-app.js`.

## Templates reais (Brand Heart)

| `templateId` | Nome no produto | Créditos cobrados | Split interno (COGS) |
| --- | --- | ---: | --- |
| `digest` | Digest · Leitura leve | **10** | texto **8** · imagem **2** |
| `editorial` | Editorial · Leitura completa | **10** | texto **8** · imagem **2** |
| — | Radar / Re-Audit avulso | **2** | texto **2** · imagem **0** |

> **Provisório:** Digest e Editorial debitam o mesmo até haver medição real de COGS com uso dogfood. Recalibrar depois.

O split `costSplit` é só contábil. O debit no saldo é sempre `credits` total.

## Assinatura e packs

| Oferta | Créditos | Preço avulso | Preço assinante (−30%) |
| --- | ---: | ---: | ---: |
| Keep OS (mensal) | 60 / mês | € 79 / mês | — |
| Keep OS (anual) | 60 / mês | € 65 / mês | — |
| Starter Pack | 30 | € 49 | € 34 |
| Growth Pack | 100 | € 129 | € 90 |
| Agency Scale | 300 | € 329 | € 230 |

- Créditos do **OS** renovam mensalmente.
- Créditos de **pack** não expiram (enquanto a conta estiver ativa).
- Workspace extra no OS: € 15 / mês.

## Como calcular margem (esqueleto)

Para cada job consumido:

```
receita_unitaria ≈ preço_médio_do_crédito × créditos_debitados
cogs_texto       = costSplit.text  × custo_médio_LLM_por_crédito_texto
cogs_imagem      = costSplit.image × custo_médio_modelo_imagem_por_crédito
margem_bruta     = receita_unitaria − cogs_texto − cogs_imagem − cogs_infra
```

Onde:

- `preço_médio_do_crédito` = mix ponderado (assinatura vs packs, com e sem −30%).
- `custo_médio_LLM_por_crédito_texto` e `custo_médio_modelo_imagem_por_crédito` são placeholders a calibrar com provedores reais (tokens, retries, resolução).

### Exemplo artigo (10 créditos · Digest ou Editorial)

| Parte | Créditos | Uso |
| --- | ---: | --- |
| Texto / operação | 8 | Radar + redação + schema + publish |
| Imagem | 2 | capas/diagramas sob Brand Heart |

Split provisório idêntico nos dois templates; a diferença de custo real será medida no dogfood.

## Por que não duas moedas no UI

1. O Brand Heart já separa **voz** e **prompt de imagem** no produto — o split de custo fica no ledger, não na cabeça do comprador.
2. Packs e OS vendem um número só; dual wallet quebraria a tabela de rendimento (3 / 10 / 30 artigos).
3. Margem continua auditável via `costSplit` sem mudar o checkout.

Se no futuro a margem de imagem explodir, dá para:

- diferenciar de novo `digest` vs `editorial` com base no COGS medido, ou
- introduzir um *addon* “Image Boost” sem abandonar a moeda única.
