import { createAdminClient } from "./server";

export async function adminQuery<T>(
  table: string,
  operation: "select" | "insert" | "update" | "delete" | "upsert",
  options?: {
    match?: Record<string, unknown>;
    data?: Record<string, unknown>;
    id?: string;
    order?: { column: string; ascending?: boolean };
  }
): Promise<{ data: T | null; error: string | null }> {
  try {
    const supabase = await createAdminClient();

    if (operation === "select") {
      let query = supabase.from(table).select("*");
      if (options?.match) query = query.match(options.match);
      if (options?.order)
        query = query.order(options.order.column, {
          ascending: options.order.ascending ?? true,
        });
      const { data, error } = await query;
      return { data: data as T, error: error?.message || null };
    }

    if (operation === "insert" && options?.data) {
      const { data, error } = await supabase
        .from(table)
        .insert(options.data)
        .select()
        .single();
      return { data: data as T, error: error?.message || null };
    }

    if (operation === "update" && options?.id && options?.data) {
      const { data, error } = await supabase
        .from(table)
        .update(options.data)
        .eq("id", options.id)
        .select()
        .single();
      return { data: data as T, error: error?.message || null };
    }

    if (operation === "delete" && options?.id) {
      const { error } = await supabase.from(table).delete().eq("id", options.id);
      return { data: null, error: error?.message || null };
    }

    if (operation === "upsert" && options?.data) {
      const { data, error } = await supabase
        .from(table)
        .upsert(options.data)
        .select()
        .single();
      return { data: data as T, error: error?.message || null };
    }

    return { data: null, error: "Invalid operation or missing data" };
  } catch (err) {
    return { data: null, error: err instanceof Error ? err.message : "Unknown error" };
  }
}
