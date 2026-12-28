import { handleEvent } from "@/lib/contact";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/** Visitas y clics de la portada, sin datos de la persona. */
export async function POST(request: Request) {
  return handleEvent(request, async (value) => {
    const { error } = await getSupabaseAdmin().from("site_events").insert(value);
    if (error) throw error;
  });
}
