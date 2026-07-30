"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { Mail, Trash2, CheckCheck, Inbox, Search, ArrowLeft } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import type { ContactMessage } from "@/lib/supabase/types";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [search, setSearch] = useState("");

  const fetchMessages = async () => {
    const res = await fetch("/api/contact");
    const data = await res.json();
    setMessages(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  useEffect(() => { fetchMessages(); }, []);

  const toggleRead = async (msg: ContactMessage) => {
    const res = await fetch("/api/contact", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: msg.id, read: !msg.read }) });
    if (!res.ok) toast.error("Failed to update");
    else { setSelected((prev) => (prev?.id === msg.id ? { ...prev, read: !msg.read } : prev)); fetchMessages(); }
  };

  const deleteMessage = async (id: string) => {
    const res = await fetch(`/api/contact?id=${id}`, { method: "DELETE" });
    if (!res.ok) toast.error("Failed to delete");
    else { toast.success("Deleted"); if (selected?.id === id) setSelected(null); fetchMessages(); }
  };

  const filtered = messages.filter((m) =>
    !search || m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.subject?.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-white mb-1">Messages</h1>
        <p className="text-sm text-gray-500">View and manage contact messages.</p>
      </div>

      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
        <input
          type="text" placeholder="Search messages..." value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all placeholder:text-gray-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`${selected ? "hidden lg:block" : "block"} lg:col-span-1`}>
          {loading ? (
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full rounded-xl" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12 rounded-xl bg-[#0a0a0f] border border-purple-500/10">
              <Inbox className="h-6 w-6 text-purple-400 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">{search ? "No matches" : "No messages yet"}</p>
            </div>
          ) : (
            <div className="space-y-2">
              {filtered.map((msg, idx) => (
                <motion.button
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.02 }}
                  onClick={() => setSelected(msg)}
                  className={`w-full text-left rounded-xl p-4 transition-all border ${
                    selected?.id === msg.id
                      ? "bg-purple-500/10 border-purple-500/30"
                      : "bg-[#0a0a0f] border-purple-500/10 hover:border-purple-500/30"
                  } ${!msg.read ? "border-l-[3px] border-l-purple-500" : ""}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-white text-sm font-medium truncate">{msg.name}</p>
                      <p className="text-gray-500 text-xs truncate mt-0.5">{msg.subject || "No subject"}</p>
                    </div>
                    <span className="text-[10px] text-gray-600 shrink-0">{formatDate(msg.created_at)}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          )}
        </div>

        <div className={`${!selected ? "hidden lg:block" : "block"} lg:col-span-2`}>
          {selected ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-6"
            >
              <button
                onClick={() => setSelected(null)}
                className="lg:hidden flex items-center gap-1 text-sm text-purple-400 mb-4 hover:text-purple-300 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" /> Back to list
              </button>

              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-white font-medium text-lg">{selected.name}</h3>
                  <a href={`mailto:${selected.email}`} className="text-purple-400 text-sm hover:underline">{selected.email}</a>
                  <p className="text-gray-500 text-xs mt-1">{formatDate(selected.created_at)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleRead(selected)}
                    className={`p-2 rounded-lg transition-all ${
                      selected.read ? "text-gray-400 hover:text-purple-400 hover:bg-purple-500/10" : "text-purple-400 bg-purple-500/10"
                    }`}
                    title={selected.read ? "Mark as unread" : "Mark as read"}
                  >
                    <CheckCheck className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => { if (confirm("Delete this message?")) deleteMessage(selected.id); }}
                    className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {selected.subject && (
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-1">Subject</p>
                  <p className="text-white text-sm">{selected.subject}</p>
                </div>
              )}

              <div>
                <p className="text-xs text-gray-500 mb-2">Message</p>
                <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">{selected.message}</p>
              </div>
            </motion.div>
          ) : (
            <div className="hidden lg:flex h-full min-h-[300px] items-center justify-center rounded-xl bg-[#0a0a0f] border border-purple-500/10">
              <div className="text-center">
                <Mail className="h-8 w-8 text-purple-400/30 mx-auto mb-3" />
                <p className="text-gray-500 text-sm">Select a message to read</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
