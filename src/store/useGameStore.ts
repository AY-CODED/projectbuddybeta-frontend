import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { toast } from 'sonner'

interface GameState {
  points: number
  streak: number
  lastActive: string | null
  level: number
  addXP: (amount: number) => void
  incrementStreak: () => void
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      points: 0,
      streak: 0,
      lastActive: null,
      level: 1,
      addXP: (amount) => {
        const currentPoints = get().points
        const newPoints = currentPoints + amount
        const currentLevel = get().level
        const nextLevelThreshold = currentLevel * 100

        if (newPoints >= nextLevelThreshold) {
          set({
            points: newPoints - nextLevelThreshold,
            level: currentLevel + 1
          })
          toast.success("Level Up! 🚀", {
            description: `You've reached level ${currentLevel + 1}!`,
          })
        } else {
          set({ points: newPoints })
        }
      },
      incrementStreak: () => {
        const today = new Date().toDateString()
        const lastActive = get().lastActive

        if (lastActive !== today) {
          set((state) => ({
            streak: state.streak + 1,
            lastActive: today
          }))
        }
      },
    }),
    {
      name: 'project-buddy-game-state',
    }
  )
)
