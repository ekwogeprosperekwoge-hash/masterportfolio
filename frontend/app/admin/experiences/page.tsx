"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/lib/utils";
import {
  Plus, Search, Pencil, Trash2, Briefcase, X, MapPin,
} from "lucide-react";

type Experience = {
  id: string; company: string; role: string; description: string | null;
  start_date: string; end_date: string | null; current: boolean;
  location: string | null; company_url: string; sort_order: number; created_at: string;
};

export default function AdminExperiencesPage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingExp, setEditingExp] = useState<Experience | null>(null);
  const [formData, setFormData] = useState({
    company: "", position: "", start_date: "", end_date: "",
    current: false, location: "", description: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchExperiences = useCallback(async () => {
    const res = await fetch("/api/experiences");
    const data = await res.json();
    setExperiences(Array.isArray(data) ? data : []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchExperiences(); }, [fetchExperiences]);

  const filtered = experiences.filter((e) =>
    e.company.toLowerCase().includes(search.toLowerCase()) ||
    e.role.toLowerCase().includes(search.toLowerCase())
  );

  const openEditor = (exp?: Experience) => {
    if (exp) {
      setEditingExp(exp);
      setFormData({
        company: exp.company, position: exp.role, start_date: exp.start_date,
        end_date: exp.end_date || "", current: exp.current,
        location: exp.location || "", description: exp.description || "",
      });
    } else {
      setEditingExp(null);
      setFormData({ company: "", position: "", start_date: "", end_date: "", current: false, location: "", description: "" });
    }
    setEditorOpen(true);
  };

  const saveExperience = async () => {
    if (!formData.company.trim() || !formData.position.trim() || !formData.start_date.trim()) {
      toast.error("Company, position, and start date are required"); return;
    }
    setSubmitting(true);
    const payload = {
      company: formData.company, role: formData.position,
      start_date: formData.start_date, end_date: formData.current ? null : formData.end_date || null,
      current: formData.current, location: formData.location || null,
      description: formData.description || null,
    };
    if (editingExp) {
      const res = await fetch("/api/experiences", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: editingExp.id, ...payload }) });
      const result = await res.json();
      if (result.error) toast.error(result.error); else { toast.success("Experience updated"); setEditorOpen(false); fetchExperiences(); }
    } else {
      const res = await fetch("/api/experiences", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await res.json();
      if (result.error) toast.error(result.error); else { toast.success("Experience created"); setEditorOpen(false); fetchExperiences(); }
    }
    setSubmitting(false);
  };

  const deleteExperience = async (id: string) => {
    const res = await fetch(`/api/experiences?id=${id}`, { method: "DELETE" });
    const result = await res.json();
    if (result.error) toast.error(result.error); else { toast.success("Experience deleted"); fetchExperiences(); }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-white">Experience</h1>
          <p className="text-xs text-gray-500 mt-0.5">Manage your work history.</p>
        </div>
        <button onClick={() => openEditor()} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium transition-all">
          <Plus className="h-3.5 w-3.5" /> Add Experience
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-xs">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500" />
        <input
          type="text" placeholder="Search experiences..."
          value={search} onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-xs placeholder:text-gray-600 outline-none focus:border-purple-500/50 transition-all"
        />
      </div>

      {/* Content */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 rounded-xl bg-[#0a0a0f] border border-purple-500/10">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mx-auto mb-3">
            <Briefcase className="h-5 w-5 text-purple-400" />
          </div>
          <p className="text-gray-400 text-sm mb-1">No experience entries found</p>
          <p className="text-gray-600 text-xs mb-4">Add your work history to get started.</p>
          <button onClick={() => openEditor()} className="px-3 py-1.5 rounded-lg bg-purple-600 text-white text-xs font-medium">Add Experience</button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="group rounded-xl bg-[#0a0a0f] border border-purple-500/10 hover:border-purple-500/30 transition-all p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Briefcase className="h-5 w-5 text-purple-400" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-white font-medium text-sm">{exp.role}</h3>
                      {exp.current && <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-green-500/10 text-green-400 font-medium">Current</span>}
                    </div>
                    <p className="text-gray-400 text-xs">{exp.company}</p>
                    <div className="flex items-center gap-2 mt-1 text-gray-600 text-[10px]">
                      <span>{exp.start_date} – {exp.current ? "Present" : exp.end_date}</span>
                      {exp.location && <span className="flex items-center gap-0.5"><MapPin className="h-2.5 w-2.5" /> {exp.location}</span>}
                    </div>
                    {exp.description && (
                      <p className="text-gray-500 text-xs mt-2 line-clamp-2">{exp.description}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEditor(exp)} className="p-1.5 rounded text-gray-400 hover:text-purple-400 hover:bg-purple-500/10"><Pencil className="h-3.5 w-3.5" /></button>
                  <button onClick={() => { if (confirm("Delete this experience?")) deleteExperience(exp.id); }} className="p-1.5 rounded text-gray-400 hover:text-red-400 hover:bg-red-500/10"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Editor Modal */}
      <AnimatePresence>
        {editorOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setEditorOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl bg-[#0a0a0f] border border-purple-500/20 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white font-display font-semibold">{editingExp ? "Edit Experience" : "Add Experience"}</h2>
                <button onClick={() => setEditorOpen(false)} className="p-1 rounded text-gray-400 hover:text-white"><X className="h-4 w-4" /></button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-gray-400 font-medium">Company</label>
                    <input value={formData.company} onChange={(e) => setFormData((p) => ({ ...p, company: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-gray-400 font-medium">Position</label>
                    <input value={formData.position} onChange={(e) => setFormData((p) => ({ ...p, position: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-gray-400 font-medium">Start Date</label>
                    <input type="date" value={formData.start_date} onChange={(e) => setFormData((p) => ({ ...p, start_date: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-gray-400 font-medium">End Date</label>
                    <input type="date" value={formData.end_date} onChange={(e) => setFormData((p) => ({ ...p, end_date: e.target.value }))} disabled={formData.current} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 disabled:opacity-30" />
                  </div>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={formData.current} onChange={(e) => setFormData((p) => ({ ...p, current: e.target.checked }))} className="accent-purple-500" />
                  <span className="text-xs text-gray-300">I currently work here</span>
                </label>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-gray-400 font-medium">Location</label>
                  <input value={formData.location} onChange={(e) => setFormData((p) => ({ ...p, location: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" placeholder="e.g. San Francisco, CA" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-gray-400 font-medium">Description</label>
                  <textarea value={formData.description} onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))} rows={3} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 resize-none" />
                </div>
                <div className="flex justify-end gap-3 pt-4 border-t border-purple-500/10">
                  <button onClick={() => setEditorOpen(false)} className="px-4 py-2 rounded-lg text-xs text-gray-400 hover:text-white transition-all">Cancel</button>
                  <button onClick={saveExperience} disabled={submitting} className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium disabled:opacity-50 transition-all">
                    {submitting ? "Saving..." : editingExp ? "Update Experience" : "Create Experience"}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
