import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

type ApiHandlerOptions = {
  table: string;
  allowedFields?: string[];
};

export function createApiHandler({ table, allowedFields }: ApiHandlerOptions) {
  return {
    async GET(request: NextRequest) {
      try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get("id");
        const supabase = await createAdminClient();

        if (id) {
          const { data, error } = await supabase.from(table).select("*").eq("id", id).single();
          if (error) return NextResponse.json({ error: error.message }, { status: 500 });
          return NextResponse.json(data);
        }

        const { data, error } = await supabase.from(table).select("*").order("sort_order", { ascending: true });
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(data);
      } catch {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
      }
    },

    async POST(request: Request) {
      try {
        const body = await request.json();
        const supabase = await createAdminClient();
        const { data, error } = await supabase.from(table).insert(body).select().single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(data, { status: 201 });
      } catch {
        return NextResponse.json({ error: "Invalid request" }, { status: 400 });
      }
    },

    async PUT(request: Request) {
      try {
        const body = await request.json();
        const { id, ...updates } = body;
        if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });
        const supabase = await createAdminClient();
        const { data, error } = await supabase.from(table).update(updates).eq("id", id).select().single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(data);
      } catch {
        return NextResponse.json({ error: "Invalid request" }, { status: 400 });
      }
    },

    async DELETE(request: NextRequest) {
      try {
        const id = request.nextUrl.searchParams.get("id");
        if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });
        const supabase = await createAdminClient();
        const { error } = await supabase.from(table).delete().eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json({ success: true });
      } catch {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
      }
    },
  };
}
