import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UIState {
  sidebarOpen: boolean;
  searchOpen: boolean;
  locale: "en" | "zh";
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setSearchOpen: (open: boolean) => void;
  toggleSearch: () => void;
  setLocale: (locale: "en" | "zh") => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarOpen: false,
      searchOpen: false,
      locale: "en",
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      setSearchOpen: (open) => set({ searchOpen: open }),
      toggleSearch: () => set((s) => ({ searchOpen: !s.searchOpen })),
      setLocale: (locale) => set({ locale }),
    }),
    { name: "wc2026-ui" }
  )
);
