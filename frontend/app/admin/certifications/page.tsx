"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { certificationSchema, type CertificationFormData } from "@/lib/validations";
import { useAdminCrud } from "@/hooks/use-admin-crud";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { Plus, Search, Pencil, Trash2, Award, ExternalLink } from "lucide-react";
import type { Certification } from "@/lib/supabase/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminCertificationsPage() {
  const crud = useAdminCrud<Certification>("certifications");
  const [search, setSearch] = useState("");

  const form = useForm<CertificationFormData>({
    resolver: zodResolver(certificationSchema),
    defaultValues: { title: "", issuer: "", issue_date: "", credential_url: "", credential_id: "" },
  });

  const openEditForm = (item: Certification) => {
    form.reset({
      title: item.title, issuer: item.issuer, issue_date: item.issue_date,
      credential_url: item.credential_url || "", credential_id: item.credential_id || "",
    });
    crud.openEdit(item);
  };

  const filtered = crud.data?.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase()) || c.issuer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-white mb-1">Certifications</h1>
          <p className="text-sm text-gray-500">Manage your credentials and certificates.</p>
        </div>
        <button
          onClick={() => { form.reset({ title: "", issuer: "", issue_date: "", credential_url: "", credential_id: "" }); crud.openAdd(); }}
          className="btn-primary px-4 py-2 rounded-lg text-white text-sm font-medium flex items-center gap-2"
        >
          <Plus className="h-4 w-4" /> Add Certification
        </button>
      </div>

      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
        <Input placeholder="Search certifications..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-purple-500/5 border-purple-500/20" />
      </div>

      {crud.loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      ) : !filtered || filtered.length === 0 ? (
        <div className="text-center py-20 rounded-xl bg-[#0a0a0f] border border-purple-500/10">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
            <Award className="h-6 w-6 text-purple-400" />
          </div>
          <p className="text-gray-400 text-sm mb-1">No certifications yet</p>
          <p className="text-gray-600 text-xs">Add your credentials.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filtered.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-4 hover:border-purple-500/30 transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Award className="h-5 w-5 text-purple-400" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-white font-medium text-sm">{cert.title}</h3>
                    <p className="text-gray-400 text-xs">{cert.issuer}</p>
                    <p className="text-gray-600 text-xs mt-1">{cert.issue_date}{cert.credential_id ? ` · ID: ${cert.credential_id}` : ""}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {cert.credential_url && (
                    <a href={cert.credential_url} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-gray-400 hover:text-purple-400 hover:bg-purple-500/10 transition-all">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  <button onClick={() => openEditForm(cert)} className="p-2 rounded-lg text-gray-400 hover:text-purple-400 hover:bg-purple-500/10 transition-all">
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button onClick={() => crud.deleteItem(cert)} className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {crud.dialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={crud.closeDialog} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 0.95 }}
            className="relative w-full max-w-md rounded-xl bg-[#0a0a0f] border border-purple-500/20 p-6 shadow-2xl"
          >
            <h2 className="font-display text-lg font-semibold text-white mb-6">
              {crud.editingItem ? "Edit Certification" : "Add Certification"}
            </h2>
            <form onSubmit={form.handleSubmit((values) => crud.saveItem(values as unknown as Record<string, unknown>))} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Title</Label>
                  <Input {...form.register("title")} className="bg-purple-500/5 border-purple-500/20" />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Issuer</Label>
                  <Input {...form.register("issuer")} className="bg-purple-500/5 border-purple-500/20" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Date</Label>
                <Input type="date" {...form.register("issue_date")} className="bg-purple-500/5 border-purple-500/20" />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Credential URL</Label>
                <Input {...form.register("credential_url")} className="bg-purple-500/5 border-purple-500/20" placeholder="https://..." />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Credential ID</Label>
                <Input {...form.register("credential_id")} className="bg-purple-500/5 border-purple-500/20" />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-purple-500/10">
                <button type="button" onClick={crud.closeDialog} className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-white transition-all">Cancel</button>
                <button type="submit" disabled={crud.submitting} className="btn-primary px-4 py-2 rounded-lg text-white text-sm font-medium disabled:opacity-50">
                  {crud.submitting ? "Saving..." : crud.editingItem ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
