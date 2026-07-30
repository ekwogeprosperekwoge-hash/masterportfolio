"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/lib/utils";
import {
  Plus, Search, Grid3X3, List, Pencil, Trash2, Code2, X,
} from "lucide-react";

type ViewMode = "grid" | "table";
type Skill = {
  id: string; name: string; category: string; icon: string;
  proficiency: number; sort_order: number; created_at: string;
};

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [formData, setFormData] = useState({ name: "", category: "", proficiency: 50 });
  const [submitting, setSubmitting] = useState(false);

  const fetchSkills = useCallback(async () => {
    const res = await fetch("/api/skills");
    if (res.ok) setSkills(await res.json());
    setLoading(false);
  }, []);

  useEffect(() => { fetchSkills(); }, [fetchSkills]);

  const categories = [...new Set(skills.map((s) => s.category))];

  const filtered = skills.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "all" || s.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const openEditor = (skill?: Skill) => {
    if (skill) {
      setEditingSkill(skill);
      setFormData({ name: skill.name, category: skill.category, proficiency: skill.proficiency });
    } else {
      setEditingSkill(null);
      setFormData({ name: "", category: "", proficiency: 50 });
    }
    setEditorOpen(true);
  };

  const saveSkill = async () => {
    if (!formData.name.trim() || !formData.category.trim()) { toast.error("Name and category are required"); return; }
    setSubmitting(true);
    const payload = { name: formData.name, category: formData.category, proficiency: formData.proficiency };
    try {
      const res = await fetch("/api/skills", {
        method: editingSkill ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingSkill ? { id: editingSkill.id, ...payload } : payload),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || "Save failed"); setSubmitting(false); return; }
      toast.success(editingSkill ? "Skill updated" : "Skill created");
      setEditorOpen(false);
      fetchSkills();
    } catch { toast.error("Save failed"); }
    setSubmitting(false);
  };

  const deleteSkill = async (id: string) => {
    try {
      const res = await fetch(`/api/skills?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || "Delete failed"); return; }
      toast.success("Skill deleted");
      fetchSkills();
    } catch { toast.error("Delete failed"); }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-white">Skills</h1>
          <p className="text-xs text-gray-500 mt-0.5">Manage your technical skills.</p>
        </div>
        <button onClick={() => openEditor()} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium transition-all">
          <Plus className="h-3.5 w-3.5" /> Add Skill
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500" />
          <input
            type="text" placeholder="Search skills..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-xs placeholder:text-gray-600 outline-none focus:border-purple-500/50 transition-all"
          />
        </div>
        <select
          value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg bg-purple-500/5 border border-purple-500/20 text-gray-300 text-xs outline-none focus:border-purple-500/50"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
        </select>
        <div className="flex items-center border border-purple-500/20 rounded-lg overflow-hidden">
          <button onClick={() => setViewMode("grid")} className={`p-1.5 ${viewMode === "grid" ? "bg-purple-500/20 text-purple-400" : "text-gray-500 hover:text-gray-300"}`}>
            <Grid3X3 className="h-3.5 w-3.5" />
          </button>
          <button onClick={() => setViewMode("table")} className={`p-1.5 ${viewMode === "table" ? "bg-purple-500/20 text-purple-400" : "text-gray-500 hover:text-gray-300"}`}>
            <List className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-xl" />)}
          </div>
        ) : (
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-xl" />)}
          </div>
        )
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 rounded-xl bg-[#0a0a0f] border border-purple-500/10">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mx-auto mb-3">
            <Code2 className="h-5 w-5 text-purple-400" />
          </div>
          <p className="text-gray-400 text-sm mb-1">No skills found</p>
          <p className="text-gray-600 text-xs mb-4">Add your technical skills to get started.</p>
          <button onClick={() => openEditor()} className="px-3 py-1.5 rounded-lg bg-purple-600 text-white text-xs font-medium">Add Skill</button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill, idx) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.02 }}
              className="group rounded-xl bg-[#0a0a0f] border border-purple-500/10 hover:border-purple-500/30 transition-all p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="min-w-0">
                  <h3 className="text-white text-sm font-medium">{skill.name}</h3>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 inline-block mt-1">{skill.category}</span>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEditor(skill)} className="p-1 rounded text-gray-400 hover:text-purple-400 hover:bg-purple-500/10"><Pencil className="h-3 w-3" /></button>
                  <button onClick={() => { if (confirm("Delete this skill?")) deleteSkill(skill.id); }} className="p-1 rounded text-gray-400 hover:text-red-400 hover:bg-red-500/10"><Trash2 className="h-3 w-3" /></button>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 rounded-full bg-purple-500/10 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-purple-600 to-purple-400 transition-all duration-500" style={{ width: `${skill.proficiency}%` }} />
                </div>
                <span className="text-[10px] text-purple-400 font-mono w-8 text-right">{skill.proficiency}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-purple-500/10">
                <th className="text-left text-[10px] text-gray-500 font-medium px-4 py-3">Name</th>
                <th className="text-left text-[10px] text-gray-500 font-medium px-4 py-3">Category</th>
                <th className="text-left text-[10px] text-gray-500 font-medium px-4 py-3">Proficiency</th>
                <th className="text-right text-[10px] text-gray-500 font-medium px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((skill) => (
                <tr key={skill.id} className="border-b border-purple-500/5 hover:bg-purple-500/5 transition-all">
                  <td className="px-4 py-3 text-white text-xs">{skill.name}</td>
                  <td className="px-4 py-3">
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300">{skill.category}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 max-w-[160px]">
                      <div className="flex-1 h-1.5 rounded-full bg-purple-500/10 overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-purple-600 to-purple-400 transition-all duration-500" style={{ width: `${skill.proficiency}%` }} />
                      </div>
                      <span className="text-[10px] text-purple-400 font-mono">{skill.proficiency}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openEditor(skill)} className="p-1 rounded text-gray-400 hover:text-purple-400"><Pencil className="h-3 w-3" /></button>
                      <button onClick={() => { if (confirm("Delete?")) deleteSkill(skill.id); }} className="p-1 rounded text-gray-400 hover:text-red-400"><Trash2 className="h-3 w-3" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
              className="relative w-full max-w-md rounded-xl bg-[#0a0a0f] border border-purple-500/20 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white font-display font-semibold">{editingSkill ? "Edit Skill" : "Add Skill"}</h2>
                <button onClick={() => setEditorOpen(false)} className="p-1 rounded text-gray-400 hover:text-white"><X className="h-4 w-4" /></button>
              </div>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] text-gray-400 font-medium">Name</label>
                  <input value={formData.name} onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" placeholder="e.g. React" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-gray-400 font-medium">Category</label>
                  <input value={formData.category} onChange={(e) => setFormData((p) => ({ ...p, category: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" placeholder="e.g. Frontend" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] text-gray-400 font-medium">Proficiency</label>
                    <span className="text-xs text-purple-400 font-mono">{formData.proficiency}%</span>
                  </div>
                  <input type="range" min={0} max={100} value={formData.proficiency} onChange={(e) => setFormData((p) => ({ ...p, proficiency: Number(e.target.value) }))} className="w-full accent-purple-500" />
                  <div className="flex justify-between text-[9px] text-gray-600">
                    <span>0</span>
                    <span>50</span>
                    <span>100</span>
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-4 border-t border-purple-500/10">
                  <button onClick={() => setEditorOpen(false)} className="px-4 py-2 rounded-lg text-xs text-gray-400 hover:text-white transition-all">Cancel</button>
                  <button onClick={saveSkill} disabled={submitting} className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium disabled:opacity-50 transition-all">
                    {submitting ? "Saving..." : editingSkill ? "Update Skill" : "Create Skill"}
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
