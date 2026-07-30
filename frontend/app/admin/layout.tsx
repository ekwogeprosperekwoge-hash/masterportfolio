"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { AdminSidebar } from "@/components/admin/sidebar";
import { TopBar } from "@/components/admin/top-bar";
import { CommandPalette } from "@/components/admin/command-palette";
import { NotificationCenter } from "@/components/admin/notification-center";
import { useAdminStore } from "@/store/admin-store";
import { motion } from "framer-motion";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { sidebarOpen } = useAdminStore();

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then((res: any) => {
      if (!res?.data?.user) router.push("/admin/login");
    });
  }, [router]);

  return (
    <div className="min-h-screen bg-[#050505]">
      <AdminSidebar />
      <CommandPalette />
      <NotificationCenter />

      <div className={`transition-all duration-300 ease-in-out ${sidebarOpen ? "lg:ml-[240px]" : "lg:ml-[68px]"}`}>
        <TopBar />
        <main className="p-6">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
