import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import "./keep-superdoc-bridge";

type Credentials = { email: string; password: string };
type Lead = { name: string; email: string; site: string };
type AuthResult = { error?: string; confirm?: string };

declare global {
  interface Window {
    KeepAuth: {
      session: Session | null;
      preview: boolean;
      hasAccess: boolean;
      notice: string;
      sign: (mode: string, credentials: Credentials) => Promise<AuthResult>;
      saveLead: (lead: Lead) => Promise<AuthResult>;
      updatePassword: (input: {
        currentPassword: string;
        newPassword: string;
      }) => Promise<AuthResult & { ok?: boolean }>;
      signOut: () => Promise<void>;
    };
    KeepUI: { route: () => void; go: (path: string) => void };
    KeepSupabase: typeof supabase | null;
    KeepHarvestConfig: {
      functionUrl: string;
      anonKey: string;
      localUrl: string;
    };
  }
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnon = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY) as string | undefined;

window.KeepSupabase = supabase;
window.KeepHarvestConfig = {
  functionUrl: supabaseUrl
    ? `${String(supabaseUrl).replace(/\/$/, "")}/functions/v1/keep-harvest`
    : "",
  anonKey: supabaseAnon || "",
  localUrl: "http://127.0.0.1:8787/harvest",
};

const missing = "O banco deste projeto ainda não está conectado.";

window.KeepAuth = {
  session: null,
  preview: !supabase,
  hasAccess: !supabase,
  notice: "",
  async sign(mode, credentials) {
    if (!supabase) return { error: missing };
    if (mode === "sign-up") {
      const { error } = await supabase.auth.signUp({
        email: credentials.email,
        password: credentials.password,
        options: { emailRedirectTo: `${location.origin}/login` },
      });
      if (error) return { error: error.message };
      return { confirm: "Enviamos o link de confirmação para o seu e-mail." };
    }
    const { data, error } = await supabase.auth.signInWithPassword(credentials);
    if (error) return { error: error.message };
    window.KeepAuth.session = data.session;
    if (!data.user?.email_confirmed_at) {
      window.KeepAuth.hasAccess = false;
      return { confirm: "Confirme o e-mail para abrir o painel." };
    }
    const marked = await supabase.rpc("keep_mark_email_ok");
    if (marked.error) {
      window.KeepAuth.hasAccess = false;
      window.KeepAuth.notice = marked.error.message;
      return { error: marked.error.message };
    }
    window.KeepAuth.hasAccess = true;
    window.KeepAuth.notice = "";
    return {};
  },
  async saveLead(lead) {
    if (!supabase) return { error: missing };
    const { error } = await supabase.from("keep_leads").insert({
      name: lead.name,
      email: lead.email,
      site: lead.site || null,
    });
    return error ? { error: error.message } : {};
  },
  async updatePassword({ currentPassword, newPassword }) {
    if (!supabase) return { error: missing };
    const email = window.KeepAuth.session?.user?.email;
    if (!email) return { error: "Entre na conta para trocar a senha." };
    const { error: reauthError } = await supabase.auth.signInWithPassword({
      email,
      password: currentPassword,
    });
    if (reauthError) return { error: "Senha atual incorreta." };
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    return error ? { error: error.message } : {};
  },
  async signOut() {
    if (supabase) await supabase.auth.signOut();
    window.KeepAuth.session = null;
    window.KeepAuth.hasAccess = false;
    window.KeepAuth.notice = "";
    location.assign("/");
  },
};

async function start() {
  if (supabase) {
    const { data } = await supabase.auth.getSession();
    window.KeepAuth.session = data.session;
    if (data.session?.user?.email_confirmed_at) {
      const marked = await supabase.rpc("keep_mark_email_ok");
      window.KeepAuth.hasAccess = !marked.error;
      window.KeepAuth.notice = marked.error?.message || "";
    } else {
      window.KeepAuth.hasAccess = false;
    }
    supabase.auth.onAuthStateChange((_event, session) => {
      window.KeepAuth.session = session;
      window.KeepAuth.hasAccess = !!session?.user?.email_confirmed_at;
    });
  }
  window.KeepUI.route();
}

void start();
