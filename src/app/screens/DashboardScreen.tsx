import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  Flame,
  Dumbbell,
  Clock,
  Heart,
  BarChart3,
  Scale,
  TrendingUp,
  ChevronRight,
} from "lucide-react";

import JButton from "../components/JButton";
import JCard from "../components/JCard";
import ProgressRing from "../components/ProgressRing";
import XPBar from "../components/XPBar";
import BottomNav from "../components/BottomNav";

import {
  todaysWorkout as fallbackWorkout,
  missions,
  userProfile,
  janitorQuotes,
  analyticsData,
} from "../data/mockData";
import { useUserSettings } from "../context/UserSettingsContext";
import { generateWorkout } from "../utils/generateWorkout";

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
};

export default function DashboardScreen() {
  const navigate = useNavigate();
  const { settings } = useUserSettings();

  const dayIndex = Math.floor(Date.now() / 86400000);
  const todaysWorkout = useMemo(() => {
    if (!settings.goal || !settings.level || settings.equipment.size === 0) {
      return fallbackWorkout;
    }
    return generateWorkout({
      dayIndex,
      goal: settings.goal,
      equipment: settings.equipment,
      level: settings.level,
      duration: settings.workoutDuration,
    });
  }, [dayIndex, settings.goal, settings.level, settings.equipment, settings.workoutDuration]);

  const randomQuote = useMemo(
    () => janitorQuotes[Math.floor(Math.random() * janitorQuotes.length)],
    [],
  );

  const dailyMission = missions[0];
  const missionProgress = Math.round(
    (dailyMission.progress / dailyMission.total) * 100,
  );

  return (
    <div className="min-h-screen bg-bg">
      <motion.div
        className="max-w-lg mx-auto px-4 pt-6 pb-24 space-y-5"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* ── Header ──────────────────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-xl font-bold text-text">
              Ready to clean, {userProfile.name}?
            </h1>
            <p className="text-sm text-text-muted mt-0.5">
              Let's get to work today.
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-warning-500/15 text-warning-500 px-2.5 py-1 rounded-lg text-sm font-semibold">
            <Flame size={16} />
            {userProfile.streakDays}
          </div>
        </motion.div>

        {/* ── XP Bar ──────────────────────────────────────────────── */}
        <motion.div variants={fadeUp}>
          <XPBar
            current={userProfile.xp}
            max={userProfile.xpToNext}
            level={userProfile.level}
          />
        </motion.div>

        {/* ── Readiness Score ─────────────────────────────────────── */}
        <motion.div variants={fadeUp}>
          <JCard className="p-5">
            <div className="flex items-center gap-5">
              <ProgressRing progress={82} size={96} color="var(--color-success)">
                <div className="text-center">
                  <span className="text-2xl font-bold text-text">82</span>
                  <span className="text-xs text-text-muted block -mt-0.5">
                    %
                  </span>
                </div>
              </ProgressRing>
              <div className="flex-1">
                <p className="text-sm font-semibold text-text">
                  Readiness Score
                </p>
                <p className="text-xs text-text-muted mt-1">
                  Sleep, recovery, and training load all look good. You're ready
                  to push it today.
                </p>
                <span className="inline-block mt-2 text-xs font-semibold text-success-500 bg-success-500/15 px-2 py-0.5 rounded-md">
                  Ready
                </span>
              </div>
            </div>
          </JCard>
        </motion.div>

        {/* ── Today's Workout ─────────────────────────────────────── */}
        <motion.div variants={fadeUp}>
          <JCard highlight className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs font-medium text-primary-500 uppercase tracking-wider">
                  Today's Workout
                </p>
                <h2 className="text-lg font-bold text-text mt-0.5">
                  {todaysWorkout.name}
                </h2>
              </div>
              <span className="text-xs text-text-muted bg-muted px-2 py-0.5 rounded-md">
                {todaysWorkout.day}
              </span>
            </div>

            <div className="flex items-center gap-4 text-sm text-text-secondary mb-4">
              <span className="flex items-center gap-1.5">
                <Dumbbell size={14} className="text-text-muted" />
                {todaysWorkout.focus}
              </span>
              <span className="flex items-center gap-1.5">
                <BarChart3 size={14} className="text-text-muted" />
                {todaysWorkout.exercises.length} exercises
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} className="text-text-muted" />
                {todaysWorkout.estimatedMinutes} min
              </span>
            </div>

            <JButton
              fullWidth
              size="lg"
              onClick={() => navigate("/workout")}
            >
              Start Workout
              <ChevronRight size={18} />
            </JButton>
          </JCard>
        </motion.div>

        {/* ── Quick Actions ───────────────────────────────────────── */}
        <motion.div variants={fadeUp}>
          <div className="grid grid-cols-3 gap-3">
            <JCard
              className="p-3 flex flex-col items-center gap-2"
              onClick={() => navigate("/recovery")}
            >
              <div className="w-10 h-10 rounded-lg bg-success-500/15 flex items-center justify-center">
                <Heart size={20} className="text-success-500" />
              </div>
              <span className="text-xs font-medium text-text">Recovery</span>
            </JCard>

            <JCard
              className="p-3 flex flex-col items-center gap-2"
              onClick={() => navigate("/analytics")}
            >
              <div className="w-10 h-10 rounded-lg bg-primary-500/15 flex items-center justify-center">
                <BarChart3 size={20} className="text-primary-500" />
              </div>
              <span className="text-xs font-medium text-text">Analytics</span>
            </JCard>

            <JCard className="p-3 flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-warning-500/15 flex items-center justify-center">
                <Scale size={20} className="text-warning-500" />
              </div>
              <span className="text-xs font-medium text-text">Log Weight</span>
            </JCard>
          </div>
        </motion.div>

        {/* ── Strength Trends ─────────────────────────────────────── */}
        <motion.div variants={fadeUp}>
          <p className="text-sm font-semibold text-text mb-2">
            Strength Trends
          </p>
          <div className="flex gap-3 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide">
            {analyticsData.map((item) => (
              <JCard
                key={item.lift}
                className="p-3 min-w-[140px] shrink-0"
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <TrendingUp size={14} className="text-success-500" />
                  <span className="text-xs text-text-muted truncate">
                    {item.lift}
                  </span>
                </div>
                <p className="text-lg font-bold text-text tabular-nums">
                  {item.current1RM}
                  <span className="text-xs font-normal text-text-muted ml-0.5">
                    lbs
                  </span>
                </p>
              </JCard>
            ))}
          </div>
        </motion.div>

        {/* ── Daily Mission ───────────────────────────────────────── */}
        <motion.div variants={fadeUp}>
          <p className="text-sm font-semibold text-text mb-2">Daily Mission</p>
          <JCard className="p-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl" role="img" aria-label="mission icon">
                {dailyMission.icon}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <p className="text-sm font-semibold text-text truncate">
                    {dailyMission.title}
                  </p>
                  <span className="text-xs font-semibold text-primary-500 ml-2 shrink-0">
                    +{dailyMission.xp} XP
                  </span>
                </div>
                <p className="text-xs text-text-muted mb-2">
                  {dailyMission.description}
                </p>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-primary-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${missionProgress}%` }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                  />
                </div>
                <p className="text-[11px] text-text-muted mt-1 tabular-nums">
                  {dailyMission.progress} / {dailyMission.total}
                </p>
              </div>
            </div>
          </JCard>
        </motion.div>

        {/* ── Janitor Quote ───────────────────────────────────────── */}
        <motion.div variants={fadeUp} className="pt-2 pb-2 text-center">
          <p className="text-sm italic text-text-muted">"{randomQuote}"</p>
        </motion.div>
      </motion.div>

      <BottomNav />
    </div>
  );
}
