interface StreakCardProps {
  currentStreak: number
  longestStreak: number
  boosted?: boolean
}

export function StreakCard({
  currentStreak,
  longestStreak,
  boosted
}: StreakCardProps) {
  const getStreakLevel = () => {
    if (currentStreak >= 30) return "legend"
    if (currentStreak >= 14) return "epic"
    if (currentStreak >= 7) return "pro"
    if (currentStreak >= 3) return "warm"
    return "start"
  }

  const level = getStreakLevel()

  {
    currentStreak === 0 && (
      <p>No streak yet. Start today 💪</p>
    )
  }

  return (
    <div className="py-8">
      <div className={`streak-card ${level} ${boosted ? "boost" : ""}`}>
        <div className="streak-header">
          🔥 Current Streak
        </div>

        <div className="streak-value">
          {currentStreak} days
        </div>

        <div className="streak-footer">
          🏆 Longest: {longestStreak}
        </div>
      </div>
    </div>
  )
}
