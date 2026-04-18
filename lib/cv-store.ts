import { create } from 'zustand'
import type { CV } from './types'

interface CVStore {
  currentCV: CV['content'] | null
  setCurrentCV: (cv: CV['content'] | null) => void
  updateField: (field: string, value: any) => void
  resetCV: () => void
}

export const useCVStore = create<CVStore>((set) => ({
  currentCV: null,
  setCurrentCV: (cv) => set({ currentCV: cv }),
  updateField: (field, value) => set((state) => {
    if (!state.currentCV) return state
    return {
      currentCV: {
        ...state.currentCV,
        [field]: value,
      },
    }
  }),
  resetCV: () => set({ currentCV: null }),
}))
