"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";

interface Column<T> {
  key: string;
  label: string;
  render?: (item: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[] | null;
  loading: boolean;
  onAdd: () => void;
  onEdit: (item: T) => void;
  onDelete: (item: T) => void;
  searchKey?: string;
  title?: string;
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  loading,
  onAdd,
  onEdit,
  onDelete,
  searchKey,
  title,
}: DataTableProps<T>) {
  const [search, setSearch] = useState("");

  const filtered = data?.filter((item) => {
    if (!searchKey || !search) return true;
    const val = item[searchKey];
    return String(val || "").toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          {title && <h1 className="font-display text-2xl font-bold">{title}</h1>}
        </div>
        <Button onClick={onAdd} variant="gradient" size="sm" className="gap-2">
          <Plus className="h-4 w-4" /> Add New
        </Button>
      </div>

      {searchKey && (
        <div className="relative mb-4 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-lg" />
          ))}
        </div>
      ) : !filtered || filtered.length === 0 ? (
        <div className="text-center py-12 glass rounded-xl">
          <p className="text-muted-foreground">No items found.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((item, idx) => (
            <motion.div
              key={String(item.id || idx)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.02 }}
              className="glass rounded-xl p-4 flex items-center justify-between gap-4"
            >
              <div className="flex-1 grid gap-4" style={{ gridTemplateColumns: `repeat(${columns.length}, 1fr)` }}>
                {columns.map((col) => (
                  <div key={col.key} className="text-sm">
                    {col.render ? col.render(item) : String(item[col.key] ?? "")}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button variant="ghost" size="icon" onClick={() => onEdit(item)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => onDelete(item)} className="text-destructive hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
