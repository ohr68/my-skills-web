export interface RecentActivityItemProps {
  activityId: string
  activityType: string
  activityXpEarned: number
}

export function RecentActivityItem({
  activityId,
  activityType,
  activityXpEarned }: RecentActivityItemProps) {
  return (
    <>
      <li
        key={activityId}
        className="flex justify-between bg-slate-700 p-3 rounded"
      >
        <span>{activityType}</span>
        <span className="text-indigo-400">
          +{activityXpEarned} XP
        </span>
      </li>
    </>
  )
}