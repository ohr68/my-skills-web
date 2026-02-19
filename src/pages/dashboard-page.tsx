import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/client";
import { useNavigate } from "react-router-dom";
import { removeToken } from "../auth/token";
import toast from "react-hot-toast";
import { useEffect, useRef, useState } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { StreakCard } from "../components/streak-card";

type Activity = {
  id: string;
  type: string;
  xpEarned: number;
  completedAt: string;
};

type Achievement = {
  code: string
  title: string
  unlockedAt: string
}

type DashboardResponse = {
  totalXp: number;
  currentLevel: number;
  xpToNextLevel: number;
  currentStreak: number;
  longestStreak: number;
  recentActivities: Activity[];
  achievements: Achievement[];
};

export default function DashboardPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const previousLevel = useRef<number | null>(null)
  const previousStreak = useRef<number | null>(null)
  const [streakBoost, setStreakBoost] = useState(false)

  const { data, isLoading, isError } = useQuery<DashboardResponse>({
    queryKey: ["dashboard"],
    queryFn: async () => {
      const response = await api.get("/dashboard")
      return response.data;
    },
  });

  const handleLogout = () => {
    removeToken();
    navigate("/");
  };

  const addActivityMutation = useMutation({
    mutationFn: async (type: string) => {
      const response = await api.post("/activities", { type })
      return response.data
    },
    onSuccess: (data) => {
      toast.success(`+${data.xpEarned} XP gained! 🚀`);
      queryClient.invalidateQueries({ queryKey: ["dashboard"] })
    }
  })

  useEffect(() => {
    if (previousLevel.current !== null && previousLevel.current < data?.currentLevel!) {
      toast.success(`LEVEL UP! 🎉 You are now Level ${data?.currentLevel}`);
    }
    previousLevel.current = data?.currentLevel ?? null
  }, [data?.currentLevel])

  useEffect(() => {
    if (
      previousStreak.current !== null &&
      data &&
      data.currentStreak > previousStreak.current
    ) {
      toast.success(`🔥 Streak increased! ${data.currentStreak} days!`);

      setStreakBoost(true);

      setTimeout(() => {
        setStreakBoost(false);
      }, 1500);
    }

    previousStreak.current = data?.currentStreak ?? null;
  }, [data?.currentStreak]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        Loading dashboard...
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-red-400">
        Failed to load dashboard
      </div>
    );
  }

  const xpProgress = 100 - data.xpToNextLevel;

  const chartData = data.recentActivities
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
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 px-4 py-2 rounded hover:bg-red-500"
          >
            Logout
          </button>
        </div>

        {/* Add Activity */}
        <div className="bg-slate-800 p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold mb-4">
            Add Activity
          </h2>

          <div className="flex flex-wrap gap-3">
            {[
              "LeetCodeEasy",
              "LeetCodeMedium",
              "LeetCodeHard",
              "SystemDesign",
              "ProjectRefactor"
            ].map((type) => (
              <button
                key={type}
                onClick={() => addActivityMutation.mutate(type)}
                className="bg-indigo-600 px-4 py-2 rounded hover:bg-indigo-500"
                disabled={addActivityMutation.isPending}
              >
                {type}
              </button>
            ))}
          </div>

          {addActivityMutation.isPending && (
            <p className="text-slate-400 mt-3">Adding activity...</p>
          )}
        </div>

        {/* Level Card */}
        <div className="bg-slate-800 p-6 rounded-xl shadow-md">
          <div className="flex items-center gap-4 py-4">
            <div className="bg-indigo-600 px-6 py-3 rounded-full text-2xl font-bold shadow-lg">
              LVL {data.currentLevel}
            </div>
            <div>
              <p className="text-slate-400">Total XP</p>
              <p className="text-xl font-semibold">{data.totalXp}</p>
            </div>
          </div>

          <StreakCard
            currentStreak={data.currentStreak}
            longestStreak={data.longestStreak}
            boosted={streakBoost}
          />

          {/* XP Progress Bar */}
          <div className="w-full bg-slate-700 h-4 rounded">
            <div
              className="bg-indigo-500 h-4 rounded transition-all duration-500 ease-out"
              style={{ width: `${xpProgress}%` }}
            />
          </div>

          <p className="text-sm text-slate-400 mt-2">
            {data.xpToNextLevel} XP to next level
          </p>

          <div className="bg-slate-800 p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">
              Achievements
            </h2>

            {data.achievements.length === 0 ? (
              <p className="text-slate-400">No achievements yet.</p>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {data.achievements.map((a) => (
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
        </div>


        {/* XP Progress Chart */}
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


        {/* Recent Activities */}
        <div className="bg-slate-800 p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold mb-4">
            Recent Activities
          </h2>

          {data.recentActivities.length === 0 ? (
            <p className="text-slate-400">No activities yet.</p>
          ) : (
            <ul className="space-y-3">
              {data.recentActivities.map((activity) => (
                <li
                  key={activity.id}
                  className="flex justify-between bg-slate-700 p-3 rounded"
                >
                  <span>{activity.type}</span>
                  <span className="text-indigo-400">
                    +{activity.xpEarned} XP
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
}
