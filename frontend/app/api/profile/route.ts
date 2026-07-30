import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

const TABLE = "profiles";

export async function GET() {
  const supabase = await createAdminClient();
  const { data, error } = await supabase.from(TABLE).select("*").limit(1).maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data || {});
}

export async function PUT(req: Request) {
  const body = await req.json();
  const supabase = await createAdminClient();
  const { data, error } = await supabase
    .from(TABLE)
    .update(body)
    .eq("id", body.id)
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const body = await req.json();
  const supabase = await createAdminClient();
  const { id, ...insert } = body;
  const { data, error } = await supabase
    .from(TABLE)
    .insert(insert)
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
