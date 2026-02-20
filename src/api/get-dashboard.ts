import { api } from "./client"

export interface DashboardResponse {
  totalXp: number
  currentLevel: number
  xpToNextLevel: number
  currentStreak: number
  longestStreak: number
  recentActivities: Activity[]
  achievements: Achievement[]
}

export interface Activity {
  id: string
  type: string
  xpEarned: number
  completedAt: string
}

export interface Achievement {
  code: string
  title: string
  unlockedAt: string
}


export async function getDashboard() {
  const response = await api.get<DashboardResponse>("/dashboard")
  return response.data
}
