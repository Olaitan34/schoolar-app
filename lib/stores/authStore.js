import { create } from 'zustand'

const useAuthStore = create((set) => ({
  user: null,
  impactScore: 0,
  level: 1,
  isLoading: false,
  setUser: (user) =>
    set({
      user,
      impactScore: user?.impactScore || user?.impact_score || 0,
      level: user?.level || 1,
    }),
  clearUser: () =>
    set({
      user: null,
      impactScore: 0,
      level: 1,
    }),
  setLoading: (isLoading) => set({ isLoading }),
}))

export default useAuthStore

