import { create } from "zustand";

export const useCafeStore = create((set) => ({
  cafes: [],
  selectedCafe: null,
  setCafes: (cafes) => set({ cafes }),
  selectCafe: (cafe) => set({ selectedCafe: cafe }),
}));
