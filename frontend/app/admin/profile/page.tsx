"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { User, Save, Upload, X, Loader2 } from "lucide-react";
import type { Profile } from "@/lib/supabase/types";

const defaultForm = {
  full_name: "",
  headline: "",
  summary: "",
  avatar_url: "",
  email: "",
  phone: "",
  location: "",
  github_url: "",
  linkedin_url: "",
  twitter_url: "",
  website_url: "",
  available_for_hire: true,
};

export default function AdminProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [profileId, setProfileId] = useState<string | null>(null);
  const [form, setForm] = useState(defaultForm);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/profile").then(async (res) => {
      if (res.ok) {
        const p = await res.json() as Profile;
        setProfileId(p.id);
        setForm({
          full_name: p.full_name,
          headline: p.headline,
          summary: p.summary || "",
          avatar_url: p.avatar_url || "",
          email: p.email || "",
          phone: p.phone || "",
          location: p.location || "",
          github_url: p.github_url || "",
          linkedin_url: p.linkedin_url || "",
          twitter_url: p.twitter_url || "",
          website_url: p.website_url || "",
          available_for_hire: p.available_for_hire,
        });
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const update = (key: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("bucket", "images");

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || "Upload failed"); setUploading(false); return; }
      update("avatar_url", data.url);
      toast.success("Avatar uploaded");
    } catch {
      toast.error("Upload failed");
    }
    setUploading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const method = profileId ? "PUT" : "POST";
      const res = await fetch("/api/profile", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileId ? { ...form, id: profileId } : form),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || "Save failed"); setSaving(false); return; }
      if (!profileId) setProfileId(data.id);
      toast.success("Profile saved");
    } catch {
      toast.error("Save failed");
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="space-y-6 max-w-2xl">
        <Skeleton className="h-8 w-48 rounded-lg" />
        <div className="space-y-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-white mb-1">Profile</h1>
        <p className="text-sm text-gray-500">Manage your personal information and online presence.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-6 space-y-4">
          <h3 className="font-display text-base font-semibold text-white flex items-center gap-2">
            <User className="h-4 w-4 text-purple-400" />
            Basic Information
          </h3>
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="flex-shrink-0">
              <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-purple-500/20 bg-purple-500/5">
                {form.avatar_url ? (
                  <img
                    src={form.avatar_url}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                    <User className="h-10 w-10" />
                  </div>
                )}
              </div>
            </div>
            <div className="flex-1 space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium transition-all disabled:opacity-50"
                >
                  {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                  {uploading ? "Uploading..." : "Upload Image"}
                </button>
                {form.avatar_url && (
                  <button
                    onClick={() => update("avatar_url", "")}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm font-medium transition-all"
                  >
                    <X className="h-4 w-4" />
                    Remove
                  </button>
                )}
              </div>
              <p className="text-xs text-gray-500">PNG, JPG or WebP. Max 5MB.</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleAvatarUpload}
                className="hidden"
              />
              <div className="space-y-1">
                <label className="text-xs text-gray-500">Or paste an image URL</label>
                <input
                  value={form.avatar_url}
                  onChange={(e) => update("avatar_url", e.target.value)}
                  placeholder="https://example.com/avatar.jpg"
                  className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all"
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-gray-300">Full Name</label>
              <input
                value={form.full_name}
                onChange={(e) => update("full_name", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-300">Headline</label>
              <input
                value={form.headline}
                onChange={(e) => update("headline", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-gray-300">Summary</label>
            <textarea
              value={form.summary}
              onChange={(e) => update("summary", e.target.value)}
              rows={4}
              className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all resize-none"
            />
          </div>
        </div>

        <div className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-6 space-y-4">
          <h3 className="font-display text-base font-semibold text-white">Contact Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-gray-300">Email</label>
              <input
                type="email" value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-300">Phone</label>
              <input
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-300">Location</label>
              <input
                value={form.location}
                onChange={(e) => update("location", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all"
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-6 space-y-4">
          <h3 className="font-display text-base font-semibold text-white">Social Links</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-gray-300">GitHub URL</label>
              <input
                value={form.github_url}
                onChange={(e) => update("github_url", e.target.value)}
                placeholder="https://github.com/username"
                className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-300">LinkedIn URL</label>
              <input
                value={form.linkedin_url}
                onChange={(e) => update("linkedin_url", e.target.value)}
                placeholder="https://linkedin.com/in/username"
                className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-300">Twitter URL</label>
              <input
                value={form.twitter_url}
                onChange={(e) => update("twitter_url", e.target.value)}
                placeholder="https://twitter.com/username"
                className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-300">Website URL</label>
              <input
                value={form.website_url}
                onChange={(e) => update("website_url", e.target.value)}
                placeholder="https://yourwebsite.com"
                className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all"
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-6 space-y-4">
          <h3 className="font-display text-base font-semibold text-white">Preferences</h3>
          <div className="flex items-center gap-3">
            <Switch
              checked={form.available_for_hire}
              onCheckedChange={(v) => update("available_for_hire", v)}
            />
            <label className="text-sm text-gray-300">Available for hire</label>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-medium text-sm transition-all disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </motion.div>
    </div>
  );
}
