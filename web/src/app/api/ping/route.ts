import { handlePing } from "@/lib/contact";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const TABLES = ["contact_requests", "site_events"] as const;

/**
 * Lee las dos tablas de la portada. La llama .github/workflows/site-check.yml:
 * mantiene activa la base, que en el plan gratis se pausa si nadie la usa, y
 * falla el dia que el formulario dejaria de guardar.
 */
export async function GET(request: Request) {
  return handlePing(request, async () => {
    const db = getSupabaseAdmin();
    for (const table of TABLES) {
      const { error } = await db.from(table).select("id").limit(1);
      if (error) throw error;
    }
  });
}
