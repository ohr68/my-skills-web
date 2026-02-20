export interface ProgressBarProps {
  xpToNextLevel: number
}

export function ProgressBar({ xpToNextLevel } : ProgressBarProps) {
  const xpProgress = 100 - xpToNextLevel;

  return (
    <>
      <div className="w-full bg-slate-700 h-4 rounded">
        <div
          className="bg-indigo-500 h-4 rounded transition-all duration-500 ease-out"
          style={{ width: `${xpProgress}%` }}
        />
      </div>

      <p className="text-sm text-slate-400 mt-2">
        {xpToNextLevel} XP to next level
      </p>
    </>
  )
}