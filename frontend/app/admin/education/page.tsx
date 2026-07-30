"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/lib/utils";
import {
  Plus, Search, Pencil, Trash2, GraduationCap, X,
} from "lucide-react";

type Education = {
  id: string; institution: string; degree: string; field: string;
  description: string | null; start_date: string; end_date: string | null;
  gpa: string | null; sort_order: number; created_at: string;
};

export default function AdminEducationPage() {
  const [education, setEducation] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingEdu, setEditingEdu] = useState<Education | null>(null);
  const [formData, setFormData] = useState({
    institution: "", degree: "", field: "", start_date: "",
    end_date: "", gpa: "", description: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchEducation = useCallback(async () => {
    const res = await fetch("/api/education");
    const data = await res.json();
    setEducation(Array.isArray(data) ? data : []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchEducation(); }, [fetchEducation]);

  const filtered = education.filter((e) =>
    e.institution.toLowerCase().includes(search.toLowerCase()) ||
    e.degree.toLowerCase().includes(search.toLowerCase())
  );

  const openEditor = (edu?: Education) => {
    if (edu) {
      setEditingEdu(edu);
      setFormData({
        institution: edu.institution, degree: edu.degree, field: edu.field || "",
        start_date: edu.start_date, end_date: edu.end_date || "",
        gpa: edu.gpa || "", description: edu.description || "",
      });
    } else {
      setEditingEdu(null);
      setFormData({ institution: "", degree: "", field: "", start_date: "", end_date: "", gpa: "", description: "" });
    }
    setEditorOpen(true);
  };

  const saveEducation = async () => {
    if (!formData.institution.trim() || !formData.degree.trim() || !formData.start_date.trim()) {
      toast.error("Institution, degree, and start date are required"); return;
    }
    setSubmitting(true);
    const payload = {
      institution: formData.institution, degree: formData.degree, field: formData.field || null,
      start_date: formData.start_date, end_date: formData.end_date || null,
      gpa: formData.gpa || null, description: formData.description || null,
    };
    if (editingEdu) {
      const res = await fetch("/api/education", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: editingEdu.id, ...payload }) });
      const result = await res.json();
      if (result.error) toast.error(result.error); else { toast.success("Education updated"); setEditorOpen(false); fetchEducation(); }
    } else {
      const res = await fetch("/api/education", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await res.json();
      if (result.error) toast.error(result.error); else { toast.success("Education created"); setEditorOpen(false); fetchEducation(); }
    }
    setSubmitting(false);
  };

  const deleteEducation = async (id: string) => {
    const res = await fetch(`/api/education?id=${id}`, { method: "DELETE" });
    const result = await res.json();
    if (result.error) toast.error(result.error); else { toast.success("Education deleted"); fetchEducation(); }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-white">Education</h1>
          <p className="text-xs text-gray-500 mt-0.5">Manage your academic background.</p>
        </div>
        <button onClick={() => openEditor()} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium transition-all">
          <Plus className="h-3.5 w-3.5" /> Add Education
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-xs">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500" />
        <input
          type="text" placeholder="Search education..."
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
            <GraduationCap className="h-5 w-5 text-purple-400" />
          </div>
          <p className="text-gray-400 text-sm mb-1">No education entries found</p>
          <p className="text-gray-600 text-xs mb-4">Add your academic background to get started.</p>
          <button onClick={() => openEditor()} className="px-3 py-1.5 rounded-lg bg-purple-600 text-white text-xs font-medium">Add Education</button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="group rounded-xl bg-[#0a0a0f] border border-purple-500/10 hover:border-purple-500/30 transition-all p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0 mt-0.5">
                    <GraduationCap className="h-5 w-5 text-purple-400" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-white font-medium text-sm">{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</h3>
                    <p className="text-gray-400 text-xs">{edu.institution}</p>
                    <div className="flex items-center gap-2 mt-1 text-gray-600 text-[10px]">
                      <span>{edu.start_date} – {edu.end_date || "Present"}</span>
                      {edu.gpa && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 font-medium">GPA: {edu.gpa}</span>
                      )}
                    </div>
                    {edu.description && (
                      <p className="text-gray-500 text-xs mt-2 line-clamp-2">{edu.description}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEditor(edu)} className="p-1.5 rounded text-gray-400 hover:text-purple-400 hover:bg-purple-500/10"><Pencil className="h-3.5 w-3.5" /></button>
                  <button onClick={() => { if (confirm("Delete this education?")) deleteEducation(edu.id); }} className="p-1.5 rounded text-gray-400 hover:text-red-400 hover:bg-red-500/10"><Trash2 className="h-3.5 w-3.5" /></button>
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
                <h2 className="text-white font-display font-semibold">{editingEdu ? "Edit Education" : "Add Education"}</h2>
                <button onClick={() => setEditorOpen(false)} className="p-1 rounded text-gray-400 hover:text-white"><X className="h-4 w-4" /></button>
              </div>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] text-gray-400 font-medium">Institution</label>
                  <input value={formData.institution} onChange={(e) => setFormData((p) => ({ ...p, institution: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-gray-400 font-medium">Degree</label>
                    <input value={formData.degree} onChange={(e) => setFormData((p) => ({ ...p, degree: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" placeholder="e.g. B.S." />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-gray-400 font-medium">Field of Study</label>
                    <input value={formData.field} onChange={(e) => setFormData((p) => ({ ...p, field: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" placeholder="e.g. Computer Science" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-gray-400 font-medium">Start Date</label>
                    <input type="date" value={formData.start_date} onChange={(e) => setFormData((p) => ({ ...p, start_date: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-gray-400 font-medium">End Date</label>
                    <input type="date" value={formData.end_date} onChange={(e) => setFormData((p) => ({ ...p, end_date: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-gray-400 font-medium">GPA (optional)</label>
                  <input value={formData.gpa} onChange={(e) => setFormData((p) => ({ ...p, gpa: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" placeholder="e.g. 3.8" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-gray-400 font-medium">Description</label>
                  <textarea value={formData.description} onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))} rows={3} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 resize-none" />
                </div>
                <div className="flex justify-end gap-3 pt-4 border-t border-purple-500/10">
                  <button onClick={() => setEditorOpen(false)} className="px-4 py-2 rounded-lg text-xs text-gray-400 hover:text-white transition-all">Cancel</button>
                  <button onClick={saveEducation} disabled={submitting} className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium disabled:opacity-50 transition-all">
                    {submitting ? "Saving..." : editingEdu ? "Update Education" : "Create Education"}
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
