"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Experience } from "@/lib/supabase/types";

export function useExperiences() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("experiences")
      .select("*")
      .order("sort_order", { ascending: true })
      .then((res: any) => {
        setExperiences(res?.data || []);
        setLoading(false);
      });
  }, []);

  return { experiences, loading };
}
