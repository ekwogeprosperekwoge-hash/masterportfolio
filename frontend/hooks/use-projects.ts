"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Project } from "@/lib/supabase/types";

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("projects")
      .select("*, project_images(*)")
      .eq("status", "published")
      .order("sort_order", { ascending: true })
      .then((res: any) => {
        setProjects(res?.data || []);
        setLoading(false);
      });
  }, []);

  return { projects, loading };
}
