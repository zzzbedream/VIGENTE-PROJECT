import { handleContact } from "@/lib/contact";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/** Solicitudes de conversacion. La tabla esta en web/supabase/landing.sql. */
export async function POST(request: Request) {
  return handleContact(request, async (value) => {
    const { error } = await getSupabaseAdmin().from("contact_requests").insert(value);
    if (error) throw error;
  });
}
