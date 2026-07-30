"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import MDEditor from "@uiw/react-md-editor";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, slugify, truncate } from "@/lib/utils";
import {
  Plus, Search, Grid3X3, List, Pencil, Trash2, Eye,
  EyeOff, BookOpen, X, CheckCircle2,
} from "lucide-react";

type ViewMode = "grid" | "table";
type BlogPost = {
  id: string; title: string; slug: string; excerpt: string | null;
  content: string | null; cover_image: string | null; tags: string[];
  status: "draft" | "published"; created_at: string; updated_at: string;
};

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "draft" | "published">("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [formData, setFormData] = useState({
    title: "", slug: "", excerpt: "", content: "", coverImage: "",
    tags: "", status: "draft" as "draft" | "published",
  });
  const [submitting, setSubmitting] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const fetchPosts = useCallback(async () => {
    const res = await fetch("/api/blog");
    const data = await res.json();
    setPosts(Array.isArray(data) ? data : []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()) &&
    (statusFilter === "all" || p.status === statusFilter)
  );

  const openEditor = (post?: BlogPost) => {
    if (post) {
      setEditingPost(post);
      setFormData({
        title: post.title, slug: post.slug, excerpt: post.excerpt || "",
        content: post.content || "", coverImage: post.cover_image || "",
        tags: (post.tags || []).join(", "), status: post.status,
      });
    } else {
      setEditingPost(null);
      setFormData({ title: "", slug: "", excerpt: "", content: "", coverImage: "", tags: "", status: "draft" });
    }
    setEditorOpen(true);
  };

  const savePost = async () => {
    if (!formData.title.trim()) { toast.error("Title is required"); return; }
    setSubmitting(true);
    const payload: Record<string, unknown> = {
      title: formData.title,
      slug: formData.slug || slugify(formData.title),
      excerpt: formData.excerpt,
      content: formData.content,
      cover_image: formData.coverImage,
      tags: formData.tags.split(",").map((s) => s.trim()).filter(Boolean),
      status: formData.status,
    };
    if (editingPost) {
      const res = await fetch("/api/blog", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: editingPost.id, ...payload }) });
      const result = await res.json();
      if (result.error) toast.error(result.error); else { toast.success("Post updated"); setEditorOpen(false); fetchPosts(); }
    } else {
      const res = await fetch("/api/blog", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await res.json();
      if (result.error) toast.error(result.error); else { toast.success("Post created"); setEditorOpen(false); fetchPosts(); }
    }
    setSubmitting(false);
  };

  const deletePost = async (id: string) => {
    const res = await fetch(`/api/blog?id=${id}`, { method: "DELETE" });
    const result = await res.json();
    if (result.error) toast.error(result.error); else { toast.success("Post deleted"); setDeleteConfirm(null); fetchPosts(); }
  };

  const toggleStatus = async (post: BlogPost) => {
    const newStatus = post.status === "published" ? "draft" : "published";
    const res = await fetch("/api/blog", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: post.id, status: newStatus }) });
    const result = await res.json();
    if (result.error) toast.error(result.error); else { toast.success(newStatus === "published" ? "Post published" : "Post drafted"); fetchPosts(); }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-white">Blog Posts</h1>
          <p className="text-xs text-gray-500 mt-0.5">Manage your blog content.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => openEditor()}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium transition-all"
          >
            <Plus className="h-3.5 w-3.5" /> New Post
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500" />
          <input
            type="text" placeholder="Search posts..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-xs placeholder:text-gray-600 outline-none focus:border-purple-500/50 transition-all"
          />
        </div>
        <select
          value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as never)}
          className="px-2.5 py-1.5 rounded-lg bg-purple-500/5 border border-purple-500/20 text-gray-300 text-xs outline-none focus:border-purple-500/50"
        >
          <option value="all">All</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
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
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 overflow-hidden">
                <Skeleton className="h-36 w-full rounded-none" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                  <Skeleton className="h-3 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-xl" />)}
          </div>
        )
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 rounded-xl bg-[#0a0a0f] border border-purple-500/10">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mx-auto mb-3">
            <BookOpen className="h-5 w-5 text-purple-400" />
          </div>
          <p className="text-gray-400 text-sm mb-1">No blog posts found</p>
          <p className="text-gray-600 text-xs mb-4">Get started by writing your first post.</p>
          <button onClick={() => openEditor()} className="px-3 py-1.5 rounded-lg bg-purple-600 text-white text-xs font-medium">Create Post</button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.02 }}
              className="group rounded-xl bg-[#0a0a0f] border border-purple-500/10 hover:border-purple-500/30 transition-all overflow-hidden"
            >
              {post.cover_image && (
                <div className="h-32 overflow-hidden">
                  <img src={post.cover_image} alt="" className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${
                    post.status === "published" ? "bg-green-500/10 text-green-400" : "bg-yellow-500/10 text-yellow-400"
                  }`}>{post.status}</span>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openEditor(post)} className="p-1 rounded text-gray-400 hover:text-purple-400 hover:bg-purple-500/10"><Pencil className="h-3 w-3" /></button>
                    <button onClick={() => toggleStatus(post)} className="p-1 rounded text-gray-400 hover:text-blue-400 hover:bg-blue-500/10">{post.status === "published" ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}</button>
                    <button onClick={() => setDeleteConfirm(post.id)} className="p-1 rounded text-gray-400 hover:text-red-400 hover:bg-red-500/10"><Trash2 className="h-3 w-3" /></button>
                  </div>
                </div>
                <h3 className="text-white text-sm font-medium mb-1 line-clamp-1">{post.title}</h3>
                <p className="text-gray-500 text-xs line-clamp-2 mb-2">{post.excerpt || "No excerpt"}</p>
                <div className="flex flex-wrap gap-1 mb-2">
                  {(post.tags || []).slice(0, 3).map((tag) => (
                    <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300">{tag}</span>
                  ))}
                </div>
                <p className="text-[10px] text-gray-600">{formatDate(post.created_at)}</p>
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
                <th className="text-left text-[10px] text-gray-500 font-medium px-4 py-3">Tags</th>
                <th className="text-left text-[10px] text-gray-500 font-medium px-4 py-3">Date</th>
                <th className="text-right text-[10px] text-gray-500 font-medium px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((post) => (
                <tr key={post.id} className="border-b border-purple-500/5 hover:bg-purple-500/5 transition-all">
                  <td className="px-4 py-3 text-white text-xs">{post.title}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${
                      post.status === "published" ? "bg-green-500/10 text-green-400" : "bg-yellow-500/10 text-yellow-400"
                    }`}>{post.status}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-[10px]">{(post.tags || []).slice(0, 3).join(", ")}</td>
                  <td className="px-4 py-3 text-gray-500 text-[10px]">{formatDate(post.created_at)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openEditor(post)} className="p-1 rounded text-gray-400 hover:text-purple-400"><Pencil className="h-3 w-3" /></button>
                      <button onClick={() => toggleStatus(post)} className="p-1 rounded text-gray-400 hover:text-blue-400">{post.status === "published" ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}</button>
                      <button onClick={() => setDeleteConfirm(post.id)} className="p-1 rounded text-gray-400 hover:text-red-400"><Trash2 className="h-3 w-3" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-sm rounded-xl bg-[#0a0a0f] border border-purple-500/20 p-6 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                  <Trash2 className="h-5 w-5 text-red-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm">Delete Post</h3>
                  <p className="text-gray-400 text-xs">This action cannot be undone.</p>
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <button onClick={() => setDeleteConfirm(null)} className="px-4 py-2 rounded-lg text-xs text-gray-400 hover:text-white transition-all">Cancel</button>
                <button onClick={() => deletePost(deleteConfirm)} className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-medium transition-all">Delete</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Editor Modal */}
      <AnimatePresence>
        {editorOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setEditorOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#0a0a0f] border border-purple-500/20 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white font-display font-semibold">{editingPost ? "Edit Post" : "New Post"}</h2>
                <button onClick={() => setEditorOpen(false)} className="p-1 rounded text-gray-400 hover:text-white"><X className="h-4 w-4" /></button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-gray-400 font-medium">Title</label>
                    <input value={formData.title} onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value, slug: editingPost ? p.slug : slugify(e.target.value) }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-gray-400 font-medium">Slug</label>
                    <input value={formData.slug} onChange={(e) => setFormData((p) => ({ ...p, slug: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-gray-400 font-medium">Cover Image URL</label>
                  <input value={formData.coverImage} onChange={(e) => setFormData((p) => ({ ...p, coverImage: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" placeholder="https://..." />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-gray-400 font-medium">Excerpt</label>
                  <textarea value={formData.excerpt} onChange={(e) => setFormData((p) => ({ ...p, excerpt: e.target.value }))} rows={2} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 resize-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-gray-400 font-medium">Content (Markdown)</label>
                  <div data-color-mode="dark">
                    <MDEditor
                      value={formData.content}
                      onChange={(val) => setFormData((p) => ({ ...p, content: val || "" }))}
                      height={400}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-gray-400 font-medium">Tags (comma separated)</label>
                  <input value={formData.tags} onChange={(e) => setFormData((p) => ({ ...p, tags: e.target.value }))} className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50" placeholder="React, TypeScript, Next.js" />
                </div>
                <div className="flex items-center gap-2">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={formData.status === "published"} onChange={(e) => setFormData((p) => ({ ...p, status: e.target.checked ? "published" : "draft" }))} className="sr-only peer" />
                    <div className="w-9 h-5 rounded-full bg-purple-500/20 peer-checked:bg-purple-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full"></div>
                  </label>
                  <span className="text-xs text-gray-300">Published</span>
                </div>
                <div className="flex justify-end gap-3 pt-4 border-t border-purple-500/10">
                  <button onClick={() => setEditorOpen(false)} className="px-4 py-2 rounded-lg text-xs text-gray-400 hover:text-white transition-all">Cancel</button>
                  <button onClick={savePost} disabled={submitting} className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium disabled:opacity-50 transition-all">
                    {submitting ? "Saving..." : editingPost ? "Update Post" : "Create Post"}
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
