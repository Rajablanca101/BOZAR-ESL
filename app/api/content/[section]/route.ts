import { createClient } from "@supabase/supabase-js";
import { NextRequest } from "next/server";

const SUPABASE_URL = "https://bahazugxprqalmglbaae.supabase.co";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ section: string }> }
) {
  const { section } = await params;

  try {
    const supabase = createClient(SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    const { data, error } = await supabase
      .from("site_content")
      .select("data")
      .eq("section", section)
      .single();

    if (error || !data) {
      return Response.json({ data: null });
    }

    return Response.json({ data: data.data });
  } catch {
    return Response.json({ data: null });
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ section: string }> }
) {
  const { section } = await params;

  // Verify auth token
  const authHeader = request.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const token = authHeader.slice(7);

  try {
    // Verify user identity
    const ANON_KEY = "sb_publishable_GJgQC6TPTn84jI_bMDsBgw_atEXffyi";
    const anonClient = createClient(SUPABASE_URL, ANON_KEY);
    const { data: userData, error: userError } = await anonClient.auth.getUser(token);

    if (userError || !userData.user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (userData.user.email !== process.env.ADMIN_EMAIL) {
      return Response.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();

    // Use service role key for writes
    const adminClient = createClient(SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    const { error } = await adminClient
      .from("site_content")
      .upsert({ section, data: body.data }, { onConflict: "section" });

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
