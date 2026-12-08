import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

export const URL = "https://ydfphyzpqqecunqyxofo.supabase.co";

export const ANON_KEY = "sb_publishable_hdUrET5y52OUqQsk5fohtQ_akwRjgpj";

export const configured = URL.startsWith("https://") &&
  !URL.includes("PASTE_") &&
  !ANON_KEY.includes("PASTE_");

export const supabase = configured
  ? createClient(URL, ANON_KEY)
  : null;