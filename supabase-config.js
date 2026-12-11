// VITRINE LITERÁRIA
// Conexão com o Supabase

const SUPABASE_URL = "https://jjivapsoazwdrwlzmgot.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_P91FNzclB1C6RawrK1LJwQ_HDsUH1-j";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
