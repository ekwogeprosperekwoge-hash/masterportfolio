"use client";

import { create } from "zustand";

interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
}

interface AdminStore {
  sidebarOpen: boolean;
  mobileSidebarOpen: boolean;
  commandPaletteOpen: boolean;
  notificationCenterOpen: boolean;
  quickCreateOpen: boolean;
  searchQuery: string;
  notifications: Notification[];
  toggleSidebar: () => void;
  setMobileSidebarOpen: (open: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setNotificationCenterOpen: (open: boolean) => void;
  setQuickCreateOpen: (open: boolean) => void;
  setSearchQuery: (query: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
}

export const useAdminStore = create<AdminStore>((set) => ({
  sidebarOpen: true,
  mobileSidebarOpen: false,
  commandPaletteOpen: false,
  notificationCenterOpen: false,
  quickCreateOpen: false,
  searchQuery: "",
  notifications: [
    { id: "1", title: "New message received", description: "Sarah Johnson sent you a message about a project inquiry.", time: "2m ago", read: false },
    { id: "2", title: "Project published", description: "E-Commerce Platform project has been published successfully.", time: "1h ago", read: false },
    { id: "3", title: "New testimonial", description: "David Chen left a new testimonial on your profile.", time: "3h ago", read: false },
    { id: "4", title: "Blog post scheduled", description: "Your draft \"Building Scalable APIs\" is scheduled for tomorrow.", time: "5h ago", read: true },
    { id: "5", title: "Storage limit warning", description: "Media library is at 75% capacity. Consider cleaning up.", time: "1d ago", read: true },
  ],
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setMobileSidebarOpen: (open) => set({ mobileSidebarOpen: open }),
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
  setNotificationCenterOpen: (open) => set({ notificationCenterOpen: open }),
  setQuickCreateOpen: (open) => set({ quickCreateOpen: open }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  markNotificationRead: (id) => set((s) => ({ notifications: s.notifications.map((n) => n.id === id ? { ...n, read: true } : n) })),
  markAllNotificationsRead: () => set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
}));
