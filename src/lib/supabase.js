import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function saveResponse(data) {
  const { error } = await supabase
    .from("responses")
    .upsert(data, { onConflict: "session_id" });

  if (error) console.error(error);
}
