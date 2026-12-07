# Keep · e-mails transacionais

Templates alinhados ao design system da homepage (`--indigo #221c7a`, `--blue #4b6bfb`, `--surface #f6f7fb`, voz da tela `/login`).

## Confirmação de conta (`confirm-signup.html`)

| Campo | Valor sugerido |
|---|---|
| Subject | `Confirme seu e-mail no Keep` |
| From name | `Keep` |
| Body | Conteúdo de `confirm-signup.html` |

### Onde colar (Lovable / Supabase Auth)

1. Abra o projeto Keep no Lovable (ou Supabase → Authentication → Email Templates).
2. Template **Confirm signup** / **Confirm your signup**.
3. Cole o HTML de `confirm-signup.html`.
4. Subject: `Confirme seu e-mail no Keep`.
5. Envie um teste para `methz@avalonx8.com`.

Tokens padrão Supabase/Lovable: `{{ .ConfirmationURL }}`, `{{ .Email }}`, `{{ .SiteURL }}`.

### Design (vs. e-mail genérico atual)

- Removido botão preto + copy EN genérica (“Verify Email”, “Keep app”).
- Faixa indigo + CTA azul Keep; tipografia Arial (fonte Keep não carrega bem em clientes de e-mail).
- Voz PT alinhada ao auth: “Bom ter você por aqui”, painel só após confirmação, sem clichê de IA / sem travessão.
