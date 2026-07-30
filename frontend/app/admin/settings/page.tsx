"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Settings, Save } from "lucide-react";

const defaultSettings = {
  site_name: "",
  site_description: "",
  site_keywords: "",
  ga_id: "",
};

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState(defaultSettings);

  useEffect(() => {
    fetch("/api/settings").then((r) => r.json()).then((data: any) => {
      if (Array.isArray(data)) {
        const mapped: Record<string, string> = {};
        data.forEach((s: any) => {
          const val = s.value;
          mapped[s.key] = typeof val === "string" ? val : JSON.stringify(val);
        });
        setSettings((prev) => ({ ...prev, ...mapped }));
      }
      setLoading(false);
    });
  }, []);

  const update = (key: string, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await Promise.all(
        Object.entries(settings).map(([key, value]) => {
          let jsonValue: unknown = value;
          try { jsonValue = JSON.parse(value); } catch { /* keep string */ }
          return fetch("/api/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, value: jsonValue }) });
        })
      );
      toast.success("Settings saved");
    } catch {
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4 max-w-2xl">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-white mb-1">Site Settings</h1>
        <p className="text-sm text-gray-500">Manage your portfolio configuration.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-6 space-y-6"
      >
        <div className="flex items-center gap-2 pb-4 border-b border-purple-500/10">
          <Settings className="h-4 w-4 text-purple-400" />
          <h3 className="font-display text-base font-semibold text-white">General</h3>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-gray-300">Site Name</label>
          <input
            value={settings.site_name}
            onChange={(e) => update("site_name", e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-gray-300">Site Description</label>
          <textarea
            value={settings.site_description}
            onChange={(e) => update("site_description", e.target.value)}
            rows={3}
            className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all resize-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-gray-300">Keywords (comma-separated)</label>
          <input
            value={settings.site_keywords}
            onChange={(e) => update("site_keywords", e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-gray-300">Google Analytics ID</label>
          <input
            value={settings.ga_id}
            onChange={(e) => update("ga_id", e.target.value)}
            placeholder="G-XXXXXXXXXX"
            className="w-full px-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all"
          />
        </div>

        <div className="pt-4 border-t border-purple-500/10">
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium transition-all disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
