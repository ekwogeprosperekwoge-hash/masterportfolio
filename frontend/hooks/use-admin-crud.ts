"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "react-hot-toast";

export function useAdminCrud<T extends { id: string }>(table: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<T | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchData = useCallback(async () => {
    const supabase = createClient();
    const { data: result } = await supabase
      .from(table)
      .select("*")
      .order("sort_order", { ascending: true });
    setData((result || []) as T[]);
    setLoading(false);
  }, [table]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const openAdd = () => {
    setEditingItem(null);
    setDialogOpen(true);
  };

  const openEdit = (item: T) => {
    setEditingItem(item);
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setEditingItem(null);
  };

  const deleteItem = async (item: T) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    const supabase = createClient();
    const { error } = await supabase.from(table).delete().eq("id", item.id);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Deleted successfully");
      fetchData();
    }
  };

  const saveItem = async (values: Record<string, unknown>) => {
    setSubmitting(true);
    const supabase = createClient();

    try {
      if (editingItem) {
        const { error } = await supabase
          .from(table)
          .update(values)
          .eq("id", editingItem.id);
        if (error) throw error;
        toast.success("Updated successfully");
      } else {
        const { error } = await supabase.from(table).insert(values);
        if (error) throw error;
        toast.success("Created successfully");
      }
      closeDialog();
      fetchData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSubmitting(false);
    }
  };

  return {
    data,
    loading,
    dialogOpen,
    editingItem,
    submitting,
    openAdd,
    openEdit,
    closeDialog,
    deleteItem,
    saveItem,
    fetchData,
  };
}
