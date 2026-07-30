"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useAdminStore } from "@/store/admin-store";
import { Search, Bell, Plus, Menu, Command, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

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
  "/admin/settings": "Settings",
  "/admin/analytics": "Analytics",
  "/admin/newsletter": "Newsletter",
  "/admin/contacts": "Contacts",
};

export function TopBar() {
  const pathname = usePathname();
  const { setMobileSidebarOpen, setCommandPaletteOpen, setNotificationCenterOpen, setQuickCreateOpen, notifications } = useAdminStore();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const title = pageTitles[pathname] || "Dashboard";
  const unread = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setProfileMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-14 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-purple-500/10">
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-purple-500/10 transition-all"
          >
            <Menu className="h-4 w-4" />
          </button>
          <motion.h1
            key={pathname}
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-display text-base font-semibold text-white"
          >
            {title}
          </motion.h1>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-500/5 border border-purple-500/10 text-gray-400 hover:text-purple-400 hover:border-purple-500/30 transition-all text-xs"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="text-gray-500">Search</span>
            <kbd className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-purple-500/10 text-[10px] text-purple-400 font-mono">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>

          <button
            onClick={() => setQuickCreateOpen(true)}
            className="p-2 rounded-lg text-gray-400 hover:text-purple-400 hover:bg-purple-500/10 transition-all"
            title="Quick Create"
          >
            <Plus className="h-4 w-4" />
          </button>

          <button
            onClick={() => setNotificationCenterOpen(true)}
            className="relative p-2 rounded-lg text-gray-400 hover:text-purple-400 hover:bg-purple-500/10 transition-all"
          >
            <Bell className="h-4 w-4" />
            {unread > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-purple-500 shadow-lg shadow-purple-500/50" />
            )}
          </button>

          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              className="flex items-center gap-2 ml-2 p-1 rounded-lg hover:bg-purple-500/10 transition-all"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center">
                <span className="text-white font-semibold text-[10px]">EP</span>
              </div>
              <ChevronDown className="h-3 w-3 text-gray-500 hidden sm:block" />
            </button>

            {profileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 top-full mt-2 w-48 rounded-xl bg-[#0a0a0f] border border-purple-500/20 shadow-2xl py-1.5"
              >
                <div className="px-3 py-2 border-b border-purple-500/10 mb-1">
                  <p className="text-white text-sm font-medium">Ekwoge Prosper</p>
                  <p className="text-[10px] text-gray-500">Administrator</p>
                </div>
                <a href="/admin/profile" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-purple-500/10 transition-all">Profile Settings</a>
                <button
                  onClick={() => {
                    const { createBrowserClient } = require("@supabase/ssr");
                    const supabase = createBrowserClient(
                      process.env.NEXT_PUBLIC_SUPABASE_URL!,
                      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
                    );
                    supabase.auth.signOut().then(() => window.location.href = "/admin/login");
                  }}
                  className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-all"
                >
                  Sign Out
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
