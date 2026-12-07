/**
 * Keep Harvest — Supabase Edge Function
 * POST /functions/v1/keep-harvest
 * Body: { name, domain, stack?, langs?, limit? }
 * Returns the same radar pack shape used by the Keep SPA.
 */
import { harvestBrand } from "./harvest.ts";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
};

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json; charset=utf-8" },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: cors });
  }

  if (req.method === "GET") {
    return json(200, {
      ok: true,
      service: "keep-harvest",
      runtime: "supabase-edge",
    });
  }

  if (req.method !== "POST") {
    return json(405, { ok: false, error: "Method not allowed" });
  }

  let data: Record<string, unknown> = {};
  try {
    data = await req.json();
  } catch {
    return json(400, { ok: false, error: "JSON inválido" });
  }

  const name = String(data.name || "").trim();
  const domain = String(data.domain || "").trim();
  const stack = String(data.stack || "auto").trim();
  const langs = String(data.langs || "PT-BR").trim();
  const limit = Math.max(10, Math.min(Number(data.limit) || 60, 100));

  if (!domain) {
    return json(400, { ok: false, error: "domain é obrigatório" });
  }

  try {
    const result = await harvestBrand({
      name: name || domain,
      domain,
      stack,
      langs,
      limit,
    });
    return json(200, result);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return json(500, { ok: false, error: `Harvest falhou: ${message}` });
  }
});
