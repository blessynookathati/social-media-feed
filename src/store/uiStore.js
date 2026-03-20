import { create } from "zustand";

const useUIStore = create((set) => ({
  isCreateModalOpen: false,
  openCreateModal: () => set({ isCreateModalOpen: true }),
  closeCreateModal: () => set({ isCreateModalOpen: false })
}));

export default useUIStore;