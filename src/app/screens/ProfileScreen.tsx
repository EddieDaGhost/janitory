import { motion } from "motion/react";
import {
  Flame,
  Dumbbell,
  TrendingUp,
  Star,
  Settings,
  Trophy,
} from "lucide-react";
import JCard from "../components/JCard";
import XPBar from "../components/XPBar";
import BottomNav from "../components/BottomNav";
import { userProfile, badges } from "../data/mockData";
import { useUserSettings, type WorkoutDuration } from "../context/UserSettingsContext";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const recentPRs = [
  { lift: "Bench Press", weight: 245, date: "Mar 18" },
  { lift: "Back Squat", weight: 365, date: "Mar 10" },
  { lift: "Deadlift", weight: 425, date: "Feb 28" },
];

export default function ProfileScreen() {
  const { settings, updateSettings } = useUserSettings();
  const humorMode = settings.humorMode;
  const units = settings.unit;
  const duration = settings.workoutDuration;

  return (
    <div className="min-h-dvh bg-[var(--color-bg)] px-6 pt-6 pb-24">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        {/* Header / Avatar */}
        <motion.div variants={fadeUp} className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary-500/20 border-2 border-primary-500 flex items-center justify-center text-xl font-extrabold text-primary-500">
            {userProfile.name
              .split(" ")
              .map((w) => w[0])
              .join("")}
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">
              {userProfile.name}
            </h1>
            <p className="text-xs text-text-muted">
              Member since {userProfile.memberSince}
            </p>
          </div>
        </motion.div>

        {/* XP Bar */}
        <motion.div variants={fadeUp}>
          <XPBar
            current={userProfile.xp}
            max={userProfile.xpToNext}
            level={userProfile.level}
          />
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3">
          <JCard className="p-3 text-center">
            <Flame size={20} className="mx-auto text-warning-500 mb-1" />
            <p className="text-2xl font-bold">{userProfile.streakDays}</p>
            <p className="text-xs text-text-muted">Day Streak</p>
          </JCard>
          <JCard className="p-3 text-center">
            <Dumbbell size={20} className="mx-auto text-primary-500 mb-1" />
            <p className="text-2xl font-bold">{userProfile.totalWorkouts}</p>
            <p className="text-xs text-text-muted">Workouts</p>
          </JCard>
          <JCard className="p-3 text-center">
            <TrendingUp size={20} className="mx-auto text-success-500 mb-1" />
            <p className="text-2xl font-bold">
              {(userProfile.totalVolume / 1000).toFixed(0)}K
            </p>
            <p className="text-xs text-text-muted">Total Volume</p>
          </JCard>
          <JCard className="p-3 text-center">
            <Star size={20} className="mx-auto text-primary-500 mb-1" />
            <p className="text-2xl font-bold">{userProfile.level}</p>
            <p className="text-xs text-text-muted">Level</p>
          </JCard>
        </motion.div>

        {/* Training Profile */}
        <motion.div variants={fadeUp}>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">
            Training Profile
          </h2>
          <JCard className="p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-text-secondary">Goal</span>
              <span className="text-sm font-semibold">{userProfile.goal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-text-secondary">Schedule</span>
              <span className="text-sm font-semibold">
                {userProfile.daysPerWeek} days/week
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-text-secondary">Session Length</span>
              <span className="text-sm font-semibold">{duration} min</span>
            </div>
            <div>
              <span className="text-sm text-text-secondary">Equipment</span>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {userProfile.equipment.map((eq) => (
                  <span
                    key={eq}
                    className="text-xs bg-muted text-text-secondary px-2 py-0.5 rounded"
                  >
                    {eq}
                  </span>
                ))}
              </div>
            </div>
          </JCard>
        </motion.div>

        {/* Recent PRs */}
        <motion.div variants={fadeUp}>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">
            Recent PRs
          </h2>
          <div className="space-y-2">
            {recentPRs.map((pr) => (
              <JCard key={pr.lift} className="p-3 flex items-center gap-3">
                <Trophy size={18} className="text-warning-500" />
                <div className="flex-1">
                  <p className="text-sm font-semibold">{pr.lift}</p>
                  <p className="text-xs text-text-muted">{pr.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-success-500">
                    {pr.weight} lbs
                  </p>
                  <span className="text-[10px] font-bold text-success-500 bg-success-500/15 px-1.5 py-0.5 rounded">
                    NEW PR
                  </span>
                </div>
              </JCard>
            ))}
          </div>
        </motion.div>

        {/* Badges */}
        <motion.div variants={fadeUp}>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">
            Janitor Badges
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {badges.map((badge) => (
              <JCard
                key={badge.id}
                className={`p-3 text-center ${!badge.unlocked ? "opacity-50" : ""}`}
              >
                <span className="text-2xl">{badge.icon}</span>
                <p className="text-xs font-semibold mt-1">{badge.name}</p>
                <p className="text-[10px] text-text-muted">
                  {badge.description}
                </p>
                {!badge.unlocked && (
                  <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-500 rounded-full"
                      style={{ width: `${badge.progress}%` }}
                    />
                  </div>
                )}
              </JCard>
            ))}
          </div>
        </motion.div>

        {/* Settings */}
        <motion.div variants={fadeUp}>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3 flex items-center gap-1.5">
            <Settings size={14} /> Settings
          </h2>
          <div className="space-y-2">
            <JCard className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Janitor Humor Mode</p>
                <p className="text-xs text-text-muted">
                  Motivational Eastern European flair
                </p>
              </div>
              <button
                onClick={() => updateSettings({ humorMode: !humorMode })}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  humorMode ? "bg-primary-500" : "bg-steel"
                }`}
                role="switch"
                aria-checked={humorMode}
                aria-label="Toggle humor mode"
              >
                <motion.div
                  className="w-5 h-5 bg-white rounded-full absolute top-0.5"
                  animate={{ left: humorMode ? 22 : 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </button>
            </JCard>
            <JCard className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Workout Length</p>
                <p className="text-xs text-text-muted">Duration of each session</p>
              </div>
              <div className="flex rounded-lg overflow-hidden border border-border">
                {([30, 45, 60] as WorkoutDuration[]).map((d) => (
                  <button
                    key={d}
                    onClick={() => updateSettings({ workoutDuration: d })}
                    className={`px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      duration === d
                        ? "bg-primary-500 text-white"
                        : "bg-surface text-text-secondary"
                    }`}
                  >
                    {d}m
                  </button>
                ))}
              </div>
            </JCard>
            <JCard className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Units</p>
                <p className="text-xs text-text-muted">Weight display format</p>
              </div>
              <div className="flex rounded-lg overflow-hidden border border-border">
                {(["lb", "kg"] as const).map((u) => (
                  <button
                    key={u}
                    onClick={() => updateSettings({ unit: u })}
                    className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                      units === u
                        ? "bg-primary-500 text-white"
                        : "bg-surface text-text-secondary"
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </JCard>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.p
          variants={fadeUp}
          className="text-center text-xs text-text-muted pt-4 pb-2"
        >
          Janitory v1.0 &middot; "Lift like strong janitor today"
        </motion.p>
      </motion.div>
      <BottomNav />
    </div>
  );
}
