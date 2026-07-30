"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { toast } from "react-hot-toast";
import { Upload, X, Image as ImageIcon, Trash2, Search, FileImage } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface MediaFile {
  name: string;
  url: string;
  updated_at: string;
}

export default function AdminMediaPage() {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  const fetchFiles = useCallback(async () => {
    const { data } = await supabase.storage.from("images").list();
    if (data) {
      const filesWithUrls = data.map((file: any) => {
        const { data: urlData } = supabase.storage.from("images").getPublicUrl(file.name);
        return { name: file.name, url: urlData.publicUrl, updated_at: file.updated_at || "" };
      });
      setFiles(filesWithUrls);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => { fetchFiles(); }, [fetchFiles]);

  const handleUpload = async (file: File) => {
    if (!file) return;
    setUploading(true);
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("bucket", "images");
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const result = await res.json();
    if (!res.ok) toast.error(result.error);
    else { toast.success("Uploaded successfully"); fetchFiles(); }
    setUploading(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleUpload(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) handleUpload(file);
    else toast.error("Please drop an image file");
  };

  const handleDelete = async (name: string) => {
    if (!confirm("Delete this file?")) return;
    const res = await fetch("/api/upload", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path: name, bucket: "images" }) });
    const result = await res.json();
    if (!res.ok) toast.error(result.error);
    else { toast.success("Deleted"); fetchFiles(); }
  };

  const filtered = search ? files.filter((f) => f.name.toLowerCase().includes(search.toLowerCase())) : files;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-white mb-1">Media Library</h1>
          <p className="text-sm text-gray-500">{files.length} file{files.length !== 1 ? "s" : ""} in storage</p>
        </div>
        <label className="cursor-pointer">
          <input
            ref={inputRef}
            type="file" accept="image/*" onChange={handleInputChange}
            className="hidden" disabled={uploading}
          />
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium transition-all pointer-events-none">
            <Upload className="h-4 w-4" />
            {uploading ? "Uploading..." : "Upload"}
          </span>
        </label>
      </div>

      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
        <input
          type="text" placeholder="Search files..." value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-3 py-2 rounded-lg bg-purple-500/5 border border-purple-500/20 text-white text-sm outline-none focus:border-purple-500/50 transition-all placeholder:text-gray-600"
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square rounded-xl" />
          ))}
        </div>
      ) : (
        <>
          {/* Drop zone */}
          {!uploading && files.length === 0 && (
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
              className={`rounded-xl border-2 border-dashed p-12 text-center cursor-pointer transition-all mb-6 ${
                dragOver ? "border-purple-500 bg-purple-500/10" : "border-purple-500/20 bg-[#0a0a0f] hover:border-purple-500/40"
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
                <Upload className="h-6 w-6 text-purple-400" />
              </div>
              <p className="text-gray-400 text-sm mb-1">Drop an image here or click to upload</p>
              <p className="text-gray-600 text-xs">PNG, JPG, WebP up to 10MB</p>
            </div>
          )}

          {filtered.length === 0 && files.length > 0 ? (
            <div className="text-center py-20 rounded-xl bg-[#0a0a0f] border border-purple-500/10">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
                <ImageIcon className="h-6 w-6 text-purple-400" />
              </div>
              <p className="text-gray-400 text-sm">No files match your search</p>
            </div>
          ) : files.length === 0 && !loading ? (
            <div className="text-center py-20 rounded-xl bg-[#0a0a0f] border border-purple-500/10">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
                <ImageIcon className="h-6 w-6 text-purple-400" />
              </div>
              <p className="text-gray-400 text-sm mb-1">No media files</p>
              <p className="text-gray-600 text-xs">Upload images to use in your portfolio</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filtered.map((file, idx) => (
                <motion.div
                  key={file.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.03 }}
                  className="group relative aspect-square rounded-xl overflow-hidden bg-[#0a0a0f] border border-purple-500/10 hover:border-purple-500/30 transition-all"
                >
                  <img
                    src={file.url} alt={file.name}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-xs text-white truncate">{file.name}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">
                      {new Date(file.updated_at).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(file.name)}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-500/20 text-red-400 opacity-0 group-hover:opacity-100 hover:bg-red-500/30 transition-all"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
