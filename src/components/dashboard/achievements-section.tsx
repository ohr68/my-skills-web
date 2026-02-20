export interface AchievementsSectionProps {
  achievements: AchievementItem[]
}

interface AchievementItem {
  code: string
  title: string
  unlockedAt: string
}

export function AchievementsSection({achievements} : AchievementsSectionProps) {
  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">
        Achievements
      </h2>

      {achievements.length === 0 ? (
        <p className="text-slate-400">No achievements yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {achievements.map((a) => (
            <div
              key={a.code}
              className="bg-slate-700 p-4 rounded-lg border border-indigo-500"
            >
              <div className="font-bold">{a.title}</div>
              <div className="text-xs text-slate-400">
                {new Date(a.unlockedAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}