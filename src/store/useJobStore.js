import { create } from "zustand";

export const useJobStore = create((set) => ({
  filters: {
    jobType: "",
    skills: [],
    salaryRange: [0, 200000],
    search: ""
  },
  bookmarks: JSON.parse(localStorage.getItem("bookmarkedJobs")) || [],

  setFilters: (filters) => set({ filters }),

  toggleBookmark: (id) =>
    set((state) => {
      let updated;
      if (state.bookmarks.includes(id)) {
        updated = state.bookmarks.filter((x) => x !== id);
      } else {
        updated = [...state.bookmarks, id];
      }
      localStorage.setItem("bookmarkedJobs", JSON.stringify(updated));
      return { bookmarks: updated };
    })
}));
