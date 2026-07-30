"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useAdminStore } from "@/store/admin-store";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Menu,
  Search,
  Bell,
  LogOut,
  Command,
} from "lucide-react";
import { useState } from "react";

const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/profile": "Profile",
  "/admin/projects": "Projects",
  "/admin/skills": "Skills",
  "/admin/experiences": "Experience",
  "/admin/education": "Education",
  "/admin/certifications": "Certifications",
  "/admin/blog": "Blog Posts",
  "/admin/testimonials": "Testimonials",
  "/admin/messages": "Messages",
  "/admin/media": "Media Library",
  "/admin/settings": "Site Settings",
};

export function AdminHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { setMobileSidebarOpen, setCommandPaletteOpen, setNotificationCenterOpen } = useAdminStore();
  const [searchFocused, setSearchFocused] = useState(false);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  const title = pageTitles[pathname] || "Dashboard";

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#050505]/80 backdrop-blur-xl border-b border-purple-500/10">
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        {/* Left */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-purple-500/10 transition-all"
          >
            <Menu className="h-4 w-4" />
          </button>
          <motion.h1
            key={pathname}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-lg font-semibold text-white"
          >
            {title}
          </motion.h1>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          {/* Search / Command */}
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-500/5 border border-purple-500/10 text-gray-400 hover:text-purple-400 hover:border-purple-500/30 transition-all text-xs"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search...</span>
            <kbd className="hidden lg:inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-purple-500/10 text-[10px] text-purple-400 font-mono">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>

          {/* Notifications */}
          <button
            onClick={() => setNotificationCenterOpen(true)}
            className="relative p-2 rounded-lg text-gray-400 hover:text-purple-400 hover:bg-purple-500/10 transition-all"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-purple-500 shadow-lg shadow-purple-500/50" />
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
            title="Logout"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
