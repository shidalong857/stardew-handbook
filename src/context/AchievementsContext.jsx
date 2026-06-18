import { createContext, useContext, useEffect, useState } from 'react'

const AchievementsContext = createContext()

export function AchievementsProvider({ children }) {
  const [completed, setCompleted] = useState(() => {
    const saved = localStorage.getItem('sv-achievements')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('sv-achievements', JSON.stringify(completed))
  }, [completed])

  const toggleAchievement = (id) => {
    setCompleted(prev => {
      if (prev.includes(id)) {
        return prev.filter(x => x !== id)
      } else {
        return [...prev, id]
      }
    })
  }

  const isCompleted = (id) => completed.includes(id)

  return (
    <AchievementsContext.Provider value={{ completed, toggleAchievement, isCompleted }}>
      {children}
    </AchievementsContext.Provider>
  )
}

export function useAchievements() {
  const ctx = useContext(AchievementsContext)
  if (!ctx) throw new Error('useAchievements must be used within AchievementsProvider')
  return ctx
}
