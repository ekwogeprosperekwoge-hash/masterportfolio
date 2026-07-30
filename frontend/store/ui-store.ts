import { create } from "zustand";

interface UIState {
  isMobileMenuOpen: boolean;
  isAdminSidebarOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  setAdminSidebarOpen: (open: boolean) => void;
  toggleAdminSidebar: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isMobileMenuOpen: false,
  isAdminSidebarOpen: true,
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  toggleMobileMenu: () =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  setAdminSidebarOpen: (open) => set({ isAdminSidebarOpen: open }),
  toggleAdminSidebar: () =>
    set((state) => ({ isAdminSidebarOpen: !state.isAdminSidebarOpen })),
}));
