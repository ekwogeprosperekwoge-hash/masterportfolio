"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAdminStore } from "@/store/admin-store";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  User,
  Briefcase,
  BookOpen,
  Code2,
  FileText,
  GraduationCap,
  Award,
  Star,
  MessageSquare,
  Mail,
  Phone,
  Image,
  Settings,
  BarChart3,
  ExternalLink,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

const navSections = [
  {
    label: "MAIN",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/profile", label: "Profile", icon: User },
      { href: "/admin/projects", label: "Projects", icon: Briefcase },
      { href: "/admin/blog", label: "Blog", icon: BookOpen },
    ],
  },
  {
    label: "CONTENT",
    items: [
      { href: "/admin/skills", label: "Skills", icon: Code2 },
      { href: "/admin/experiences", label: "Experience", icon: FileText },
      { href: "/admin/education", label: "Education", icon: GraduationCap },
      { href: "/admin/certifications", label: "Certifications", icon: Award },
      { href: "/admin/testimonials", label: "Testimonials", icon: Star },
    ],
  },
  {
    label: "COMMUNICATION",
    items: [
      { href: "/admin/messages", label: "Messages", icon: MessageSquare },
      { href: "/admin/newsletter", label: "Newsletter", icon: Mail },
      { href: "/admin/contacts", label: "Contacts", icon: Phone },
    ],
  },
  {
    label: "SYSTEM",
    items: [
      { href: "/admin/media", label: "Media Library", icon: Image },
      { href: "/admin/settings", label: "Settings", icon: Settings },
      { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
    ],
  },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar, mobileSidebarOpen, setMobileSidebarOpen } = useAdminStore();

  const sidebarContent = (
    <div className={cn(
      "h-full flex flex-col bg-[#0a0a0f]/95 backdrop-blur-xl border-r border-purple-500/10 transition-all duration-300 ease-in-out",
      sidebarOpen ? "w-[240px]" : "w-[68px]"
    )}>
      {/* Logo */}
      <div className={cn(
        "flex items-center h-14 px-4 border-b border-purple-500/10",
        !sidebarOpen && "justify-center px-0"
      )}>
        <Link href="/admin" className={cn("flex items-center gap-3", !sidebarOpen && "justify-center")}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-500/20 shrink-0">
            <LayoutDashboard className="h-4 w-4 text-white" />
          </div>
          {sidebarOpen && (
            <div>
              <p className="text-white font-display text-sm font-semibold tracking-wide">Admin</p>
              <p className="text-[9px] text-purple-400/70 font-mono -mt-0.5">Dashboard</p>
            </div>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4 scrollbar-thin">
        {navSections.map((section) => (
          <div key={section.label}>
            {sidebarOpen && (
              <p className="text-[10px] font-semibold text-gray-600 tracking-widest px-2 mb-1.5">{section.label}</p>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative group",
                      isActive ? "text-white" : "text-gray-500 hover:text-gray-300",
                      !sidebarOpen && "justify-center px-2"
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-lg bg-purple-500/10 border border-purple-500/20"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <item.icon className={cn(
                      "h-4 w-4 shrink-0 relative z-10",
                      isActive && "text-purple-400"
                    )} />
                    {sidebarOpen && <span className="relative z-10">{item.label}</span>}
                    {isActive && sidebarOpen && (
                      <span className="ml-auto relative z-10 w-1.5 h-1.5 rounded-full bg-purple-500 shadow-lg shadow-purple-500/50" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="border-t border-purple-500/10 py-2 px-2 space-y-0.5">
        <Link
          href="/"
          target="_blank"
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-500 hover:text-purple-400 hover:bg-purple-500/10 transition-all",
            !sidebarOpen && "justify-center px-2"
          )}
        >
          <ExternalLink className="h-4 w-4 shrink-0" />
          {sidebarOpen && <span>View Portfolio</span>}
        </Link>
        <button
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all w-full",
            !sidebarOpen && "justify-center px-2"
          )}
          onClick={() => {
            const supabase = createClient();
            supabase.auth.signOut().then(() => window.location.href = "/admin/login");
          }}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>

      {/* Collapse toggle */}
      <div className="border-t border-purple-500/10 py-2 px-2">
        <button
          onClick={toggleSidebar}
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-500 hover:text-purple-400 hover:bg-purple-500/10 transition-all w-full",
            !sidebarOpen && "justify-center px-2"
          )}
        >
          {sidebarOpen ? <ChevronLeft className="h-4 w-4 shrink-0" /> : <ChevronRight className="h-4 w-4 shrink-0" />}
          {sidebarOpen && <span>Collapse</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className={cn(
        "hidden lg:block fixed left-0 top-0 z-40 h-screen transition-all duration-300 ease-in-out",
        sidebarOpen ? "w-[240px]" : "w-[68px]"
      )}>
        {sidebarContent}
      </aside>

      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <motion.div
              initial={{ x: -240 }}
              animate={{ x: 0 }}
              exit={{ x: -240 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 z-50 h-screen w-[240px] lg:hidden"
            >
              <div className="relative h-full">
                <button
                  onClick={() => setMobileSidebarOpen(false)}
                  className="absolute top-3 right-3 p-1 rounded-lg bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 transition-all z-10"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
                {sidebarContent}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function createClient() {
  const { createBrowserClient } = require("@supabase/ssr");
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
