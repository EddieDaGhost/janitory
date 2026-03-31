import { useState, useMemo } from "react";
import { motion } from "motion/react";
import {
  Moon,
  Brain,
  Activity,
  Sparkles,
  BedDouble,
  AlertTriangle,
  ThumbsUp,
} from "lucide-react";

import JButton from "../components/JButton";
import JCard from "../components/JCard";
import ProgressRing from "../components/ProgressRing";
import BottomNav from "../components/BottomNav";

import { janitorQuotes } from "../data/mockData";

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

type StressLevel = "low" | "medium" | "high";

interface SorenessArea {
  label: string;
  key: string;
}

const sorenessAreas: SorenessArea[] = [
  { label: "Upper Body", key: "upperBody" },
  { label: "Lower Body", key: "lowerBody" },
  { label: "Back", key: "back" },
  { label: "Shoulders", key: "shoulders" },
  { label: "Core", key: "core" },
];

function getRecoveryColor(score: number): string {
  if (score > 70) return "var(--color-success)";
  if (score >= 40) return "var(--color-warning)";
  return "var(--color-destructive)";
}

function getRecoveryLabel(score: number): { text: string; className: string } {
  if (score > 70)
    return {
      text: "Ready to Push",
      className: "text-success-500 bg-success-500/15",
    };
  if (score >= 40)
    return {
      text: "Moderate — Train Smart",
      className: "text-warning-500 bg-warning-500/15",
    };
  return {
    text: "Recovery Day Recommended",
    className: "text-destructive-500 bg-destructive-500/15",
  };
}

function getTips(
  sleepHours: number,
  stress: StressLevel,
  avgSoreness: number,
  score: number,
): string[] {
  const tips: string[] = [];

  if (sleepHours < 7) {
    tips.push(
      "Your sleep was below 7 hours. Aim for 7-9 hours tonight to maximize recovery.",
    );
  } else if (sleepHours >= 9) {
    tips.push(
      "Great sleep duration. Keep this consistent for optimal performance.",
    );
  }

  if (stress === "high") {
    tips.push(
      "High stress detected. Consider light yoga or a walk instead of heavy lifting.",
    );
  } else if (stress === "medium") {
    tips.push(
      "Moderate stress — keep intensity moderate and focus on technique today.",
    );
  }

  if (avgSoreness > 3) {
    tips.push(
      "Significant soreness reported. Prioritize mobility work and foam rolling before training.",
    );
  } else if (avgSoreness > 1.5) {
    tips.push(
      "Some soreness present. A proper warm-up will help — add extra dynamic stretches.",
    );
  }

  if (score < 40 && tips.length < 3) {
    tips.push(
      "Consider an active recovery day: light cardio, stretching, or a deload session.",
    );
  }

  if (score > 70 && tips.length < 2) {
    tips.push(
      "You're in great shape to train hard. Time to clean the gym, comrade.",
    );
  }

  return tips.slice(0, 3);
}

export default function RecoveryScreen() {
  const [sleepHours, setSleepHours] = useState(8);
  const [stress, setStress] = useState<StressLevel | null>(null);
  const [soreness, setSoreness] = useState<Record<string, number>>({
    upperBody: 0,
    lowerBody: 0,
    back: 0,
    shoulders: 0,
    core: 0,
  });
  const [readinessScore, setReadinessScore] = useState<number | null>(null);

  const randomQuote = useMemo(
    () => janitorQuotes[Math.floor(Math.random() * janitorQuotes.length)],
    [],
  );

  function calculateScore() {
    if (!stress) return;

    // Sleep: 8hrs = 30pts, -5pts per hour deviation
    const sleepScore = Math.max(0, 30 - Math.abs(sleepHours - 8) * 5);

    // Stress: Low=25, Med=15, High=5
    const stressScore =
      stress === "low" ? 25 : stress === "medium" ? 15 : 5;

    // Soreness: (25 - average_soreness * 5) pts
    const values = Object.values(soreness);
    const avgSoreness = values.reduce((a, b) => a + b, 0) / values.length;
    const sorenessScore = Math.max(0, 25 - avgSoreness * 5);

    const total = Math.round(
      Math.min(100, Math.max(0, sleepScore + stressScore + sorenessScore)),
    );
    setReadinessScore(total);
  }

  const avgSoreness =
    Object.values(soreness).reduce((a, b) => a + b, 0) /
    Object.values(soreness).length;

  const tips =
    readinessScore !== null && stress
      ? getTips(sleepHours, stress, avgSoreness, readinessScore)
      : [];

  return (
    <div className="min-h-screen bg-bg">
      <motion.div
        className="max-w-lg mx-auto px-4 pt-6 pb-24 space-y-5"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* ── Header ──────────────────────────────────────────────── */}
        <motion.div variants={fadeUp}>
          <h1 className="text-xl font-bold text-text">Recovery Check-In</h1>
          <p className="text-sm text-text-muted mt-0.5">
            How's the body feeling today?
          </p>
        </motion.div>

        {/* ── Sleep Input ─────────────────────────────────────────── */}
        <motion.div variants={fadeUp}>
          <JCard className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Moon size={18} className="text-primary-500" />
              <p className="text-sm font-semibold text-text">Sleep Duration</p>
            </div>

            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-text-muted">3 hrs</span>
              <span className="text-2xl font-bold text-text tabular-nums">
                {sleepHours}
                <span className="text-sm font-normal text-text-muted ml-1">
                  hrs
                </span>
              </span>
              <span className="text-xs text-text-muted">12 hrs</span>
            </div>

            <input
              type="range"
              min={3}
              max={12}
              step={0.5}
              value={sleepHours}
              onChange={(e) => {
                setSleepHours(parseFloat(e.target.value));
                setReadinessScore(null);
              }}
              className="w-full h-2 rounded-full bg-muted appearance-none cursor-pointer accent-primary-500"
            />
          </JCard>
        </motion.div>

        {/* ── Stress Level ────────────────────────────────────────── */}
        <motion.div variants={fadeUp}>
          <JCard className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Brain size={18} className="text-primary-500" />
              <p className="text-sm font-semibold text-text">Stress Level</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => {
                  setStress("low");
                  setReadinessScore(null);
                }}
                className={`
                  flex flex-col items-center gap-1.5 py-3 rounded-lg border transition-all duration-150
                  ${
                    stress === "low"
                      ? "border-success-500 bg-success-500/15 text-success-500"
                      : "border-border bg-surface text-text-muted hover:border-border-hover"
                  }
                `}
              >
                <ThumbsUp size={20} />
                <span className="text-xs font-semibold">Low</span>
              </button>

              <button
                onClick={() => {
                  setStress("medium");
                  setReadinessScore(null);
                }}
                className={`
                  flex flex-col items-center gap-1.5 py-3 rounded-lg border transition-all duration-150
                  ${
                    stress === "medium"
                      ? "border-warning-500 bg-warning-500/15 text-warning-500"
                      : "border-border bg-surface text-text-muted hover:border-border-hover"
                  }
                `}
              >
                <AlertTriangle size={20} />
                <span className="text-xs font-semibold">Medium</span>
              </button>

              <button
                onClick={() => {
                  setStress("high");
                  setReadinessScore(null);
                }}
                className={`
                  flex flex-col items-center gap-1.5 py-3 rounded-lg border transition-all duration-150
                  ${
                    stress === "high"
                      ? "border-destructive-500 bg-destructive-500/15 text-destructive-500"
                      : "border-border bg-surface text-text-muted hover:border-border-hover"
                  }
                `}
              >
                <Activity size={20} />
                <span className="text-xs font-semibold">High</span>
              </button>
            </div>
          </JCard>
        </motion.div>

        {/* ── Soreness Map ────────────────────────────────────────── */}
        <motion.div variants={fadeUp}>
          <JCard className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <BedDouble size={18} className="text-primary-500" />
              <p className="text-sm font-semibold text-text">Soreness Map</p>
              <span className="text-xs text-text-muted ml-auto">0 = none, 5 = severe</span>
            </div>

            <div className="space-y-4">
              {sorenessAreas.map((area) => (
                <div key={area.key}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-medium text-text-secondary">
                      {area.label}
                    </span>
                    <span className="text-xs font-bold text-text tabular-nums w-4 text-right">
                      {soreness[area.key]}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={5}
                    step={1}
                    value={soreness[area.key]}
                    onChange={(e) => {
                      setSoreness((prev) => ({
                        ...prev,
                        [area.key]: parseInt(e.target.value),
                      }));
                      setReadinessScore(null);
                    }}
                    className="w-full h-1.5 rounded-full bg-muted appearance-none cursor-pointer accent-primary-500"
                  />
                </div>
              ))}
            </div>
          </JCard>
        </motion.div>

        {/* ── Calculate Button ────────────────────────────────────── */}
        <motion.div variants={fadeUp}>
          <JButton
            fullWidth
            size="lg"
            disabled={!stress}
            onClick={calculateScore}
          >
            <Sparkles size={18} />
            Calculate Readiness
          </JButton>
        </motion.div>

        {/* ── Result ──────────────────────────────────────────────── */}
        {readinessScore !== null && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <JCard className="p-5">
              <div className="flex items-center gap-5">
                <ProgressRing
                  progress={readinessScore}
                  size={96}
                  color={getRecoveryColor(readinessScore)}
                >
                  <div className="text-center">
                    <span className="text-2xl font-bold text-text">
                      {readinessScore}
                    </span>
                    <span className="text-xs text-text-muted block -mt-0.5">
                      %
                    </span>
                  </div>
                </ProgressRing>

                <div className="flex-1">
                  <p className="text-sm font-semibold text-text">
                    Readiness Score
                  </p>
                  <span
                    className={`inline-block mt-1.5 text-xs font-semibold px-2 py-0.5 rounded-md ${getRecoveryLabel(readinessScore).className}`}
                  >
                    {getRecoveryLabel(readinessScore).text}
                  </span>
                </div>
              </div>
            </JCard>
          </motion.div>
        )}

        {/* ── Recovery Tips ───────────────────────────────────────── */}
        {readinessScore !== null && tips.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut", delay: 0.15 }}
          >
            <JCard className="p-5">
              <p className="text-sm font-semibold text-text mb-3">
                Recovery Tips
              </p>
              <ul className="space-y-2.5">
                {tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-primary-500/15 flex items-center justify-center text-[10px] font-bold text-primary-500">
                      {i + 1}
                    </span>
                    <span className="text-xs text-text-secondary leading-relaxed">
                      {tip}
                    </span>
                  </li>
                ))}
              </ul>
            </JCard>
          </motion.div>
        )}

        {/* ── Janitor Quote ───────────────────────────────────────── */}
        <motion.div variants={fadeUp} className="pt-2 pb-2 text-center">
          <p className="text-sm italic text-text-muted">"{randomQuote}"</p>
        </motion.div>
      </motion.div>

      <BottomNav />
    </div>
  );
}
