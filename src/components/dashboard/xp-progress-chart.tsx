import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Activity } from "../../api/get-dashboard";

export interface XpProgressChartProps {
  recentActivities: Activity[]
}

export function XpProgressChart({ recentActivities }: XpProgressChartProps) {

  const chartData = recentActivities
    .slice()
    .reverse()
    .reduce<{ date: string; xp: number }[]>((acc, activity) => {
      const previousXp = acc.length > 0 ? acc[acc.length - 1].xp : 0;
      acc.push({
        date: new Date(activity.completedAt).toLocaleDateString(),
        xp: previousXp + activity.xpEarned,
      });
      return acc;
    }, []);

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">
        XP Progress
      </h2>

      {chartData.length === 0 ? (
        <p className="text-slate-400">No data yet.</p>
      ) : (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "none",
                  color: "white",
                }}
              />
              <Line
                type="monotone"
                dataKey="xp"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}