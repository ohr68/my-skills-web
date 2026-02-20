import { useNavigate } from "react-router-dom";
import { removeToken } from "../auth/token";
import toast from "react-hot-toast";
import { useEffect, useRef, useState } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { StreakCard } from "../components/dashboard/streak-card";
import { useDashboard } from "../hooks/dashboard/use-dashboard";
import { LevelCard } from "../components/dashboard/level-card";
import { ProgressBar } from "../components/dashboard/progress-bar";
import { AddActivitySection } from "../components/dashboard/add-activity-section";
import { AchievementsSection } from "../components/dashboard/achievements-section";
import { RecentActivities } from "../components/dashboard/recent-activities";
import { XpProgressChart } from "../components/dashboard/xp-progress-chart";

export default function DashboardPage() {
  const navigate = useNavigate()
  const previousLevel = useRef<number | null>(null)
  const previousStreak = useRef<number | null>(null)
  const [streakBoost, setStreakBoost] = useState(false)

  const { data, isLoading, isError } = useDashboard()

  const handleLogout = () => {
    removeToken();
    navigate("/");
  };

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

        <AddActivitySection />

        <div className="bg-slate-800 p-6 rounded-xl shadow-md">
          <LevelCard
            currentLevel={data.currentLevel}
            totalXp={data.totalXp}
          />

          <StreakCard
            currentStreak={data.currentStreak}
            longestStreak={data.longestStreak}
            boosted={streakBoost}
          />

          <ProgressBar
            xpToNextLevel={data.xpToNextLevel}
          />

          <AchievementsSection
            achievements={data.achievements}
          />
        </div>

        <XpProgressChart recentActivities={data.recentActivities} />

        <RecentActivities
          recentActivities={data.recentActivities}
        />
      </div>
    </div>
  );
}
