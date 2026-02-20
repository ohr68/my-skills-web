export interface LevelCardProps {
  currentLevel: number
  totalXp: number
}

export function LevelCard({ currentLevel, totalXp} : LevelCardProps) {
  return (
    <>
      <div className="flex items-center gap-4 py-4">
        <div className="bg-indigo-600 px-6 py-3 rounded-full text-2xl font-bold shadow-lg">
          LVL {currentLevel}
        </div>
        <div>
          <p className="text-slate-400">Total XP</p>
          <p className="text-xl font-semibold">{totalXp}</p>
        </div>
      </div>
    </>
  )
}