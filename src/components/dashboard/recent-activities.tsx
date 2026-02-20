import type { Activity } from "../../api/get-dashboard";
import { RecentActivityItem } from "./recent-activity-item";

export interface RecentActivitiesProps {
  recentActivities: Activity[]
}

export function RecentActivities({ recentActivities }: RecentActivitiesProps) {
  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">
        Recent Activities
      </h2>

      {recentActivities.length === 0 ? (
        <p className="text-slate-400">No activities yet.</p>
      ) : (
        <ul className="space-y-3">
          {recentActivities.map((activity) => (
            <RecentActivityItem
              activityId={activity.id}
              activityType={activity.type}
              activityXpEarned={activity.xpEarned} />
          ))}
        </ul>
      )}
    </div>
  )
}