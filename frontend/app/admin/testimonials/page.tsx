"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { testimonialSchema, type TestimonialFormData } from "@/lib/validations";
import { useAdminCrud } from "@/hooks/use-admin-crud";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Plus, Search, Pencil, Trash2, MessageSquareQuote } from "lucide-react";
import type { Testimonial } from "@/lib/supabase/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminTestimonialsPage() {
  const crud = useAdminCrud<Testimonial>("testimonials");
  const [search, setSearch] = useState("");

  const form = useForm<TestimonialFormData>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: { name: "", role: "", company: "", content: "", avatar_url: "" },
  });

  const openEditForm = (item: Testimonial) => {
    form.reset({
      name: item.name, role: item.role || "", company: item.company || "",
      content: item.content, avatar_url: item.avatar_url || "",
    });
    crud.openEdit(item);
  };

  const filtered = crud.data?.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase()) || t.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-white mb-1">Testimonials</h1>
          <p className="text-sm text-gray-500">Manage client and colleague testimonials.</p>
        </div>
        <button
          onClick={() => { form.reset({ name: "", role: "", company: "", content: "", avatar_url: "" }); crud.openAdd(); }}
          className="btn-primary px-4 py-2 rounded-lg text-white text-sm font-medium flex items-center gap-2"
        >
          <Plus className="h-4 w-4" /> Add Testimonial
        </button>
      </div>

      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
        <Input placeholder="Search testimonials..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-purple-500/5 border-purple-500/20" />
      </div>

      {crud.loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl" />
          ))}
        </div>
      ) : !filtered || filtered.length === 0 ? (
        <div className="text-center py-20 rounded-xl bg-[#0a0a0f] border border-purple-500/10">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
            <MessageSquareQuote className="h-6 w-6 text-purple-400" />
          </div>
          <p className="text-gray-400 text-sm mb-1">No testimonials yet</p>
          <p className="text-gray-600 text-xs">Add testimonials from clients and colleagues.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filtered.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="rounded-xl bg-[#0a0a0f] border border-purple-500/10 p-4 hover:border-purple-500/30 transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center shrink-0 mt-0.5 overflow-hidden">
                    {testimonial.avatar_url ? (
                      <img src={testimonial.avatar_url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <MessageSquareQuote className="h-5 w-5 text-purple-400" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-white font-medium text-sm">{testimonial.name}</h3>
                    <p className="text-gray-500 text-xs">{testimonial.role}{testimonial.company ? ` at ${testimonial.company}` : ""}</p>
                    <p className="text-gray-400 text-xs mt-2 line-clamp-2">{testimonial.content}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => openEditForm(testimonial)} className="p-2 rounded-lg text-gray-400 hover:text-purple-400 hover:bg-purple-500/10 transition-all">
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button onClick={() => crud.deleteItem(testimonial)} className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all">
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
              {crud.editingItem ? "Edit Testimonial" : "Add Testimonial"}
            </h2>
            <form onSubmit={form.handleSubmit((values) => crud.saveItem(values as unknown as Record<string, unknown>))} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Name</Label>
                  <Input {...form.register("name")} className="bg-purple-500/5 border-purple-500/20" />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Role</Label>
                  <Input {...form.register("role")} className="bg-purple-500/5 border-purple-500/20" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Company</Label>
                <Input {...form.register("company")} className="bg-purple-500/5 border-purple-500/20" />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Content</Label>
                <Textarea {...form.register("content")} rows={4} className="bg-purple-500/5 border-purple-500/20" />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Avatar URL</Label>
                <Input {...form.register("avatar_url")} className="bg-purple-500/5 border-purple-500/20" placeholder="https://..." />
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
