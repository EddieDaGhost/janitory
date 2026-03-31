import { useState } from "react";
import { motion } from "motion/react";
import { TrendingUp, Trophy, Zap, Target } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import JCard from "../components/JCard";
import BottomNav from "../components/BottomNav";
import { analyticsData, volumeData, balanceData } from "../data/mockData";

const CHART_BG = "#1a1a1a";
const GRID_COLOR = "#303030";
const AXIS_COLOR = "#707070";
const PRIMARY = "#00a8ff";
const SUCCESS = "#00ff88";

const recentPRs = [
  { exercise: "Bench Press", weight: 245, date: "Mar 22", icon: Zap },
  { exercise: "Back Squat", weight: 365, date: "Mar 18", icon: Trophy },
  { exercise: "Deadlift", weight: 425, date: "Mar 12", icon: TrendingUp },
  { exercise: "Overhead Press", weight: 155, date: "Mar 8", icon: Target },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

interface ChartTooltipProps {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-surface px-3 py-2 shadow-lg">
      <p className="text-xs text-text-muted mb-0.5">{label}</p>
      <p className="text-sm font-semibold text-text">{payload[0].value} lbs</p>
    </div>
  );
}

function VolumeTooltip({ active, payload, label }: ChartTooltipProps & { label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-surface px-3 py-2 shadow-lg">
      <p className="text-xs text-text-muted mb-0.5">{label}</p>
      <p className="text-sm font-semibold text-text">{payload[0].value} sets/wk</p>
    </div>
  );
}

export default function AnalyticsScreen() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = analyticsData[selectedIndex];
  const progressPct = Math.round((selected.current1RM / selected.goal1RM) * 100);

  return (
    <div className="min-h-dvh bg-bg">
      <motion.div
        className="max-w-lg mx-auto px-4 pt-8 pb-24 flex flex-col gap-6"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* Header */}
        <motion.div variants={fadeUp}>
          <h1 className="text-3xl font-extrabold tracking-tight text-text">
            Analytics
          </h1>
          <p className="text-text-secondary mt-1">Strength Progress</p>
        </motion.div>

        {/* Lift Selector */}
        <motion.div variants={fadeUp} className="flex gap-2 overflow-x-auto no-scrollbar">
          {analyticsData.map((lift, i) => (
            <button
              key={lift.lift}
              onClick={() => setSelectedIndex(i)}
              className={`
                shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150
                ${
                  i === selectedIndex
                    ? "bg-primary-500 text-white"
                    : "bg-surface border border-border text-text-secondary hover:text-text"
                }
              `}
            >
              {lift.lift}
            </button>
          ))}
        </motion.div>

        {/* Current 1RM Card */}
        <motion.div variants={fadeUp}>
          <JCard className="p-5">
            <div className="flex items-end justify-between mb-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-text-muted mb-1">
                  Estimated 1RM
                </p>
                <p className="text-4xl font-extrabold text-text leading-none">
                  {selected.current1RM}
                  <span className="text-lg font-medium text-text-muted ml-1">
                    lbs
                  </span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-text-muted mb-0.5">Goal</p>
                <p className="text-lg font-bold text-text-secondary">
                  {selected.goal1RM} lbs
                </p>
              </div>
            </div>
            <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: PRIMARY }}
                initial={{ width: 0 }}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            </div>
            <p className="text-xs text-text-muted mt-1.5">
              {progressPct}% of goal
            </p>
          </JCard>
        </motion.div>

        {/* Strength Chart */}
        <motion.div variants={fadeUp}>
          <JCard className="p-4">
            <h2 className="text-sm font-semibold text-text mb-3">
              Strength Trend
            </h2>
            <div style={{ backgroundColor: CHART_BG }} className="rounded-lg p-2">
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={selected.history}>
                  <CartesianGrid
                    stroke={GRID_COLOR}
                    strokeDasharray="4 4"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: AXIS_COLOR, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: AXIS_COLOR, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    domain={["dataMin - 20", "dataMax + 10"]}
                    width={40}
                  />
                  <Tooltip content={<ChartTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke={PRIMARY}
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: PRIMARY, stroke: CHART_BG, strokeWidth: 2 }}
                    activeDot={{ r: 6, fill: PRIMARY, stroke: "#fff", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </JCard>
        </motion.div>

        {/* Volume Chart */}
        <motion.div variants={fadeUp}>
          <JCard className="p-4">
            <h2 className="text-sm font-semibold text-text mb-3">
              Weekly Volume by Muscle
            </h2>
            <div style={{ backgroundColor: CHART_BG }} className="rounded-lg p-2">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={volumeData}>
                  <CartesianGrid
                    stroke={GRID_COLOR}
                    strokeDasharray="4 4"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="muscle"
                    tick={{ fill: AXIS_COLOR, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: AXIS_COLOR, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    width={30}
                  />
                  <Tooltip content={<VolumeTooltip />} />
                  <Bar
                    dataKey="sets"
                    fill={PRIMARY}
                    radius={[4, 4, 0, 0]}
                    maxBarSize={36}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </JCard>
        </motion.div>

        {/* Balance Radar */}
        <motion.div variants={fadeUp}>
          <JCard className="p-4">
            <h2 className="text-sm font-semibold text-text mb-3">
              Movement Balance
            </h2>
            <div style={{ backgroundColor: CHART_BG }} className="rounded-lg p-2">
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart data={balanceData} cx="50%" cy="50%" outerRadius="70%">
                  <PolarGrid stroke={GRID_COLOR} />
                  <PolarAngleAxis
                    dataKey="axis"
                    tick={{ fill: AXIS_COLOR, fontSize: 12 }}
                  />
                  <PolarRadiusAxis
                    tick={{ fill: AXIS_COLOR, fontSize: 10 }}
                    axisLine={false}
                    domain={[0, 100]}
                  />
                  <Radar
                    dataKey="value"
                    stroke={PRIMARY}
                    fill={PRIMARY}
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </JCard>
        </motion.div>

        {/* Recent PRs */}
        <motion.div variants={fadeUp}>
          <h2 className="text-sm font-semibold text-text mb-3">Recent PRs</h2>
          <div className="flex flex-col gap-2">
            {recentPRs.map((pr) => (
              <JCard key={pr.exercise} className="p-4 flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${SUCCESS}15` }}
                >
                  <pr.icon size={20} style={{ color: SUCCESS }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-text truncate">
                    {pr.exercise}
                  </p>
                  <p className="text-xs text-text-muted">{pr.date}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-lg font-bold text-text">{pr.weight} lbs</p>
                  <span
                    className="inline-block text-[10px] font-bold uppercase tracking-wider rounded-full px-2 py-0.5"
                    style={{
                      color: SUCCESS,
                      backgroundColor: `${SUCCESS}15`,
                    }}
                  >
                    New PR
                  </span>
                </div>
              </JCard>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <BottomNav />
    </div>
  );
}
