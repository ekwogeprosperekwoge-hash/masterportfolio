"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAdminStore } from "@/store/admin-store";
import { Search, Command } from "lucide-react";

const commands = [
  { label: "Go to Dashboard", action: "/admin" },
  { label: "Go to Profile", action: "/admin/profile" },
  { label: "Go to Projects", action: "/admin/projects" },
  { label: "Go to Blog", action: "/admin/blog" },
  { label: "Go to Skills", action: "/admin/skills" },
  { label: "Go to Experience", action: "/admin/experiences" },
  { label: "Go to Education", action: "/admin/education" },
  { label: "Go to Certifications", action: "/admin/certifications" },
  { label: "Go to Testimonials", action: "/admin/testimonials" },
  { label: "Go to Messages", action: "/admin/messages" },
  { label: "Go to Media Library", action: "/admin/media" },
  { label: "Go to Settings", action: "/admin/settings" },
  { label: "Go to Analytics", action: "/admin/analytics" },
  { label: "Go to Newsletter", action: "/admin/newsletter" },
  { label: "Go to Contacts", action: "/admin/contacts" },
  { label: "Create New Project", action: "/admin/projects?create=true" },
  { label: "Create New Blog Post", action: "/admin/blog?create=true" },
  { label: "View Portfolio", action: "/" },
];

export function CommandPalette() {
  const { commandPaletteOpen, setCommandPaletteOpen } = useAdminStore();
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const results = commands.filter(
    (c) => c.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
        setQuery("");
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  useEffect(() => {
    if (commandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
    setSelectedIdx(0);
  }, [commandPaletteOpen]);

  const execute = (action: string) => {
    setCommandPaletteOpen(false);
    setQuery("");
    router.push(action);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSelectedIdx((i) => Math.min(i + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setSelectedIdx((i) => Math.max(i - 1, 0)); }
    if (e.key === "Enter" && results[selectedIdx]) { execute(results[selectedIdx].action); }
    if (e.key === "Escape") { setCommandPaletteOpen(false); setQuery(""); }
  };

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center pt-[15vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => { setCommandPaletteOpen(false); setQuery(""); }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="relative w-full max-w-lg rounded-xl bg-[#0a0a0f] border border-purple-500/20 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-purple-500/10">
              <Search className="h-4 w-4 text-gray-500 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search pages and actions..."
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSelectedIdx(0); }}
                onKeyDown={handleKey}
                className="flex-1 bg-transparent text-sm text-white placeholder:text-gray-600 outline-none"
              />
              <kbd className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-purple-500/10 text-[10px] text-purple-400 font-mono">
                <Command className="h-2.5 w-2.5" />K
              </kbd>
            </div>
            <div className="max-h-72 overflow-y-auto py-2">
              {results.length === 0 ? (
                <p className="px-4 py-6 text-center text-sm text-gray-500">No results for &quot;{query}&quot;</p>
              ) : (
                results.map((cmd, idx) => (
                  <button
                    key={cmd.action}
                    onClick={() => execute(cmd.action)}
                    onMouseEnter={() => setSelectedIdx(idx)}
                    className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-3 transition-all ${
                      idx === selectedIdx ? "bg-purple-500/10 text-white" : "text-gray-400 hover:text-gray-200"
                    }`}
                  >
                    <span>{cmd.label}</span>
                  </button>
                ))
              )}
            </div>
            <div className="px-4 py-2 border-t border-purple-500/10 flex items-center gap-4 text-[10px] text-gray-600">
              <span><kbd className="px-1 py-0.5 rounded bg-purple-500/10 text-purple-400">↑↓</kbd> Navigate</span>
              <span><kbd className="px-1 py-0.5 rounded bg-purple-500/10 text-purple-400">↵</kbd> Open</span>
              <span><kbd className="px-1 py-0.5 rounded bg-purple-500/10 text-purple-400">Esc</kbd> Close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
