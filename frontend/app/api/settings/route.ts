import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

const TABLE = "site_settings";

export async function GET(req: NextRequest) {
  const supabase = await createAdminClient();
  const key = req.nextUrl.searchParams.get("key");
  if (key) {
    const { data, error } = await supabase.from(TABLE).select("*").eq("key", key).single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
  }
  const { data, error } = await supabase.from(TABLE).select("*");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function PUT(req: Request) {
  const body = await req.json();
  const { key, value } = body;
  const supabase = await createAdminClient();
  const { data, error } = await supabase
    .from(TABLE)
    .upsert({ key, value })
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
