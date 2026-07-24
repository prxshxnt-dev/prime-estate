import { createBrowserClient } from '@supabase/ssr';
// Typed as the default (permissive) schema. Regenerate strict types with:
//   npx supabase gen types typescript --project-id <ref> > src/types/database.ts
// then add the <Database> generic here.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
