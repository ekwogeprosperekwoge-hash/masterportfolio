"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Skill } from "@/lib/supabase/types";

export function useSkills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("skills")
      .select("*")
      .order("sort_order", { ascending: true })
      .then((res: any) => {
        setSkills(res?.data || []);
        setLoading(false);
      });
  }, []);

  return { skills, loading };
}
