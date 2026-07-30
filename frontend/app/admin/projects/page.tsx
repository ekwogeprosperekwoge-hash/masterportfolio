"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, slugify } from "@/lib/utils";
import {
  Plus, Search, Grid3X3, List, Pencil, Trash2, Copy, Eye,
  EyeOff, Archive, ExternalLink, Github, CheckCircle2, X, Briefcase,
} from "lucide-react";

type ViewMode = "grid" | "table";
type Project = {
  id: string; title: string; slug: string; description: string;
  content: string; tech_stack: string[]; live_url: string; github_url: string;
  featured: boolean; status: "draft" | "published"; sort_order: number;
  created_at: string; updated_at: string;
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "draft" | "published">("all");
  const [featuredFilter, setFeaturedFilter] = useState<"all" | "featured" | "not-featured">("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({
    title: "", slug: "", description: "", content: "", techStack: "",
    liveUrl: "", githubUrl: "", featured: false, status: "draft" as "draft" | "published",
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchProjects = useCallback(async () => {
    const res = await fetch("/api/projects");
    const data = await res.json();
    setProjects(Array.isArray(data) ? data : []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchProjects(); }, [fetchProjects]);

  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()) &&
    (statusFilter === "all" || p.status === statusFilter) &&
    (featuredFilter === "all" || (featuredFilter === "featured" ? p.featured : !p.featured))
  );

  const openEditor = (project?: Project) => {
    if (project) {
      setEditingProject(project);
      setFormData({
        title: project.title, slug: project.slug, description: project.description || "",
        content: project.content || "", techStack: (project.tech_stack || []).join(", "),
        liveUrl: project.live_url || "", githubUrl: project.github_url || "",
        featured: project.featured, status: project.status,
      });
    } else {
      setEditingProject(null);
      setFormData({ title: "", slug: "", description: "", content: "", techStack: "", liveUrl: "", githubUrl: "", featured: false, status: "draft" });
    }
    setEditorOpen(true);
  };

  const saveProject = async () => {
    if (!formData.title.trim()) { toast.error("Title is required"); return; }
    setSubmitting(true);
    const payload = {
      title: formData.title,
      slug: formData.slug || slugify(formData.title),
      description: formData.description,
      content: formData.content,
      tech_stack: formData.techStack.split(",").map((s) => s.trim()).filter(Boolean),
      live_url: formData.liveUrl,
      github_url: formData.githubUrl,
      featured: formData.featured,
      status: formData.status,
    };
    if (editingProject) {
      const res = await fetch("/api/projects", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: editingProject.id, ...payload }) });
      if (!res.ok) { const err = await res.json(); toast.error(err.error || "Failed to update"); } else { toast.success("Project updated"); setEditorOpen(false); fetchProjects(); }
    } else {
      const res = await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) { const err = await res.json(); toast.error(err.error || "Failed to create"); } else { toast.success("Project created"); setEditorOpen(false); fetchProjects(); }
    }
    setSubmitting(false);
  };

  const deleteProject = async (id: string) => {
    const res = await fetch(`/api/projects?id=${id}`, { method: "DELETE" });
    if (!res.ok) { const err = await res.json(); toast.error(err.error || "Failed to delete"); } else { toast.success("Project deleted"); fetchProjects(); }
  };

  const toggleStatus = async (project: Project) => {
    const newStatus = project.status === "published" ? "draft" : "published";
    const res = await fetch("/api/projects", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: project.id, status: newStatus }) });
    if (!res.ok) { const err = await res.json(); toast.error(err.error || "Failed to toggle status"); } else { toast.success(newStatus === "published" ? "Project published" : "Project drafted"); fetchProjects(); }
  };

  const toggleFeatured = async (project: Project) => {
    const res = await fetch("/api/projects", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: project.id, featured: !project.featured }) });
    if (!res.ok) { const err = await res.json(); toast.error(err.error || "Failed to toggle featured"); } else { toast.success(project.featured ? "Removed from featured" : "Added to featured"); fetchProjects(); }
  };

  const duplicateProject = async (project: Project) => {
    const res = await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
      title: `${project.title} (Copy)`, slug: `${project.slug}-copy`,
      description: project.description, content: project.content, tech_stack: project.tech_stack,
      live_url: project.live_url, github_url: project.github_url,
      featured: false, status: "draft",
    }) });
    if (!res.ok) { const err = await res.json(); toast.error(err.error || "Failed to duplicate"); } else { toast.success("Project duplicated"); fetchProjects(); }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-white">Projects</h1>
          <p className="text-xs text-gray-500 mt-0.5">Manage your portfolio projects.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => openEditor()}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium transition-all"
          >
            <Plus className="h-3.5 w-3.5" /> New Project
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500" />
          <input
            type="text" placeholder="Search projects..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-xs placeholder:text-gray-600 outline-none focus:border-purple-500/50 transition-all"
          />
        </div>
        <select
          value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as never)}
          className="px-2.5 py-1.5 rounded-lg bg-purple-500/5 border border-purple-500/20 text-gray-300 text-xs outline-none focus:border-purple-500/50"
        >
          <option value="all">All Status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
        <select
          value={featuredFilter} onChange={(e) => setFeaturedFilter(e.target.value as never)}
          className="px-2.5 py-1.5 rounded-lg bg-purple-500/5 border border-purple-500/20 text-gray-300 text-xs outline-none focus:border-purple-500/50"
        >
          <option value="all">All</option>
          <option value="featured">Featured</option>
          <option value="not-featured">Not Featured</option>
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
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-48 w-full rounded-xl" />)}
          </div>
        ) : (
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-xl" />)}
          </div>
        )
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 rounded-xl bg-[#0a0a0f] border border-purple-500/10">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mx-auto mb-3">
            <Briefcase className="h-5 w-5 text-purple-400" />
          </div>
          <p className="text-gray-400 text-sm mb-1">No projects found</p>
          <p className="text-gray-600 text-xs mb-4">Get started by creating your first project.</p>
          <button onClick={() => openEditor()} className="px-3 py-1.5 rounded-lg bg-purple-600 text-white text-xs font-medium">Create Project</button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.02 }}
              className="group rounded-xl bg-[#0a0a0f] border border-purple-500/10 hover:border-purple-500/30 transition-all overflow-hidden"
            >
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${
                    project.status === "published" ? "bg-green-500/10 text-green-400" : "bg-yellow-500/10 text-yellow-400"
                  }`}>{project.status}</span>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openEditor(project)} className="p-1 rounded text-gray-400 hover:text-purple-400 hover:bg-purple-500/10"><Pencil className="h-3 w-3" /></button>
                    <button onClick={() => toggleStatus(project)} className="p-1 rounded text-gray-400 hover:text-blue-400 hover:bg-blue-500/10">{project.status === "published" ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}</button>
                    <button onClick={() => toggleFeatured(project)} className={`p-1 rounded ${project.featured ? "text-yellow-400" : "text-gray-400 hover:text-yellow-400 hover:bg-yellow-500/10"}`}><CheckCircle2 className="h-3 w-3" /></button>
                    <button onClick={() => duplicateProject(project)} className="p-1 rounded text-gray-400 hover:text-green-400 hover:bg-green-500/10"><Copy className="h-3 w-3" /></button>
                    <button onClick={() => { if (confirm("Delete this project?")) deleteProject(project.id); }} className="p-1 rounded text-gray-400 hover:text-red-400 hover:bg-red-500/10"><Trash2 className="h-3 w-3" /></button>
                  </div>
                </div>
                <h3 className="text-white text-sm font-medium mb-1">{project.title}</h3>
                <p className="text-gray-500 text-xs line-clamp-2 mb-2">{project.description || "No description"}</p>
                <div className="flex flex-wrap gap-1 mb-2">
                  {(project.tech_stack || []).slice(0, 4).map((tech) => (
                    <span key={tech} className="text-[9px] px-1.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300">{tech}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  {project.live_url && <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="text-[10px] text-purple-400 hover:text-purple-300 flex items-center gap-0.5"><ExternalLink className="h-2.5 w-2.5" /> Live</a>}
                  {project.github_url && <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="text-[10px] text-gray-400 hover:text-gray-300 flex items-center gap-0.5"><Github className="h-2.5 w-2.5" /> Code</a>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-purple-500/10">
                <th className="text-left text-[10px] text-gray-500 font-medium px-4 py-3">Title</th>
                <th className="text-left text-[10px] text-gray-500 font-medium px-4 py-3">Status</th>
                <th className="text-left text-[10px] text-gray-500 font-medium px-4 py-3">Featured</th>
                <th className="text-left text-[10px] text-gray-500 font-medium px-4 py-3">Tech Stack</th>
                <th className="text-left text-[10px] text-gray-500 font-medium px-4 py-3">Date</th>
                <th className="text-right text-[10px] text-gray-500 font-medium px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((project) => (
                <tr key={project.id} className="border-b border-purple-500/5 hover:bg-purple-500/5 transition-all">
                  <td className="px-4 py-3 text-white text-xs">{project.title}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${
                      project.status === "published" ? "bg-green-500/10 text-green-400" : "bg-yellow-500/10 text-yellow-400"
                    }`}>{project.status}</span>
                  </td>
                  <td className="px-4 py-3">{project.featured ? <CheckCircle2 className="h-3 w-3 text-yellow-400" /> : <span className="text-gray-600">—</span>}</td>
                  <td className="px-4 py-3 text-gray-500 text-[10px]">{(project.tech_stack || []).slice(0, 3).join(", ")}</td>
                  <td className="px-4 py-3 text-gray-500 text-[10px]">{formatDate(project.created_at)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openEditor(project)} className="p-1 rounded text-gray-400 hover:text-purple-400"><Pencil className="h-3 w-3" /></button>
                      <button onClick={() => toggleStatus(project)} className="p-1 rounded text-gray-400 hover:text-blue-400">{project.status === "published" ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}</button>
                      <button onClick={() => { if (confirm("Delete?")) deleteProject(project.id); }} className="p-1 rounded text-gray-400 hover:text-red-400"><Trash2 className="h-3 w-3" /></button>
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
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#0a0a0f] border border-purple-500/20 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white font-display font-semibold">{editingProject ? "Edit Project" : "New Project"}</h2>
                <button onClick={() => setEditorOpen(false)} className="p-1 rounded text-gray-400 hover:text-white"><X className="h-4 w-4" /></button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-gray-400 font-medium">Title</label>
                    <input value={formData.title} onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value, slug: editingProject ? p.slug : slugify(e.target.value) }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-gray-400 font-medium">Slug</label>
                    <input value={formData.slug} onChange={(e) => setFormData((p) => ({ ...p, slug: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-gray-400 font-medium">Description</label>
                  <textarea value={formData.description} onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))} rows={2} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 resize-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-gray-400 font-medium">Content (Markdown)</label>
                  <textarea value={formData.content} onChange={(e) => setFormData((p) => ({ ...p, content: e.target.value }))} rows={6} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 font-mono resize-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-gray-400 font-medium">Technologies (comma separated)</label>
                  <input value={formData.techStack} onChange={(e) => setFormData((p) => ({ ...p, techStack: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" placeholder="React, Node.js, TypeScript" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-gray-400 font-medium">Live URL</label>
                    <input value={formData.liveUrl} onChange={(e) => setFormData((p) => ({ ...p, liveUrl: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" placeholder="https://..." />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-gray-400 font-medium">GitHub URL</label>
                    <input value={formData.githubUrl} onChange={(e) => setFormData((p) => ({ ...p, githubUrl: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" placeholder="https://..." />
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={formData.featured} onChange={(e) => setFormData((p) => ({ ...p, featured: e.target.checked }))} className="accent-purple-500" />
                    <span className="text-xs text-gray-300">Featured</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={formData.status === "published"} onChange={(e) => setFormData((p) => ({ ...p, status: e.target.checked ? "published" : "draft" }))} className="accent-purple-500" />
                    <span className="text-xs text-gray-300">Published</span>
                  </label>
                </div>
                <div className="flex justify-end gap-3 pt-4 border-t border-purple-500/10">
                  <button onClick={() => setEditorOpen(false)} className="px-4 py-2 rounded-lg text-xs text-gray-400 hover:text-white transition-all">Cancel</button>
                  <button onClick={saveProject} disabled={submitting} className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium disabled:opacity-50 transition-all">
                    {submitting ? "Saving..." : editingProject ? "Update Project" : "Create Project"}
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


