export function hasSupabaseConfig(): boolean {
  const runtimeEnv = typeof process === "undefined" ? undefined : process.env;
  const url = import.meta.env["VITE_SUPABASE_URL"] || runtimeEnv?.["SUPABASE_URL"];
  const key =
    import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] || runtimeEnv?.["SUPABASE_PUBLISHABLE_KEY"];
  return Boolean(url && key);
}
