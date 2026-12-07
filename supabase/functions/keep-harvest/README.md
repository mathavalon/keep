# Keep Harvest (Supabase Edge Function)

`POST /functions/v1/keep-harvest`

```json
{ "name": "Iki", "domain": "ikiapp.co", "stack": "auto", "langs": "PT-BR", "limit": 60 }
```

Returns `{ ok, radar, articles_indexed, vitals, scores, ... }` for the Keep SPA Radar.

## Deploy (Lovable / Supabase CLI)

```bash
# After the Keep Supabase project is linked:
supabase functions deploy keep-harvest
supabase db push   # applies keep_workspace_harvests migration
```

Front config (injected by `src/main.tsx` when `VITE_SUPABASE_URL` exists):

- `KeepHarvestConfig.functionUrl` = `$VITE_SUPABASE_URL/functions/v1/keep-harvest`
- Fallback local: `http://127.0.0.1:8787/harvest` (`python3 scripts/keep_harvest_api.py`)
