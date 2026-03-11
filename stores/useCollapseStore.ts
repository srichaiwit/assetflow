import { create } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';

type UIState = {
    sidebarOpen: boolean;
    sidebarCollapsed: boolean;
    toggleSidebar: () => void;
    setSidebarOpen: (open: boolean) => void;
    toggleSidebarCollapse: () => void;
}



const useCollapseStore = create<UIState>()(
  devtools(
    persist(
      (set) => ({
        sidebarOpen: false,
        sidebarCollapsed: false,
        toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
        setSidebarOpen: (open) => set({ sidebarOpen: open }),
        toggleSidebarCollapse: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      }),
      {
        name: 'ui-storage',
        storage: createJSONStorage(() => localStorage),
      },
    ),
    { name: "UIStore", enabled: true }
  )
);

export default useCollapseStore;