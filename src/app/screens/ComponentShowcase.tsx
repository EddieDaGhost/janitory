import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, PlayCircle, Trash2, Settings } from "lucide-react";
import JButton from "../components/JButton";
import JCard from "../components/JCard";
import ProgressRing from "../components/ProgressRing";
import XPBar from "../components/XPBar";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const colors = [
  { name: "Primary", hex: "#00a8ff", var: "bg-primary-500" },
  { name: "Success", hex: "#00ff88", var: "bg-success-500" },
  { name: "Warning", hex: "#ffaa00", var: "bg-warning-500" },
  { name: "Destructive", hex: "#ff4444", var: "bg-destructive-500" },
  { name: "Surface", hex: "#1a1a1a", var: "bg-surface" },
  { name: "Border", hex: "#2a2a2a", var: "bg-border" },
  { name: "Muted", hex: "#262626", var: "bg-muted" },
  { name: "Steel", hex: "#404040", var: "bg-steel" },
];

const textSizes = [
  { label: "text-xs", class: "text-xs" },
  { label: "text-sm", class: "text-sm" },
  { label: "text-base", class: "text-base" },
  { label: "text-lg", class: "text-lg" },
  { label: "text-xl", class: "text-xl" },
  { label: "text-2xl", class: "text-2xl" },
];

const spacingScale = [1, 2, 3, 4, 6, 8];

export default function ComponentShowcase() {
  const navigate = useNavigate();

  return (
    <div className="min-h-dvh bg-[var(--color-bg)] px-6 pt-6 pb-12">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="space-y-8 max-w-2xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={fadeUp}>
          <button
            onClick={() => navigate("/dashboard")}
            className="text-text-muted mb-4 flex items-center gap-1 text-sm"
          >
            <ArrowLeft size={16} /> Dashboard
          </button>
          <h1 className="text-2xl font-extrabold tracking-tight">
            Component Showcase
          </h1>
          <p className="text-text-secondary text-sm mt-1">
            Design System Reference
          </p>
        </motion.div>

        {/* Colors */}
        <motion.section variants={fadeUp}>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">
            Color Palette
          </h2>
          <div className="grid grid-cols-4 gap-3">
            {colors.map((c) => (
              <div key={c.name} className="text-center">
                <div
                  className={`w-full aspect-square rounded-lg ${c.var} border border-border`}
                />
                <p className="text-xs font-semibold mt-1.5">{c.name}</p>
                <p className="text-[10px] text-text-muted">{c.hex}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Typography */}
        <motion.section variants={fadeUp}>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">
            Typography
          </h2>
          <JCard className="p-4 space-y-3">
            {textSizes.map((t) => (
              <div key={t.label} className="flex items-baseline gap-3">
                <span className="text-[10px] text-text-muted w-16 shrink-0">
                  {t.label}
                </span>
                <span className={t.class}>
                  Lift like strong janitor today
                </span>
              </div>
            ))}
            <hr className="border-border" />
            <div className="space-y-1">
              <p className="font-normal text-sm">
                font-normal — Regular text weight
              </p>
              <p className="font-semibold text-sm">
                font-semibold — Labels and emphasis
              </p>
              <p className="font-bold text-sm">
                font-bold — Strong emphasis
              </p>
              <p className="font-extrabold text-sm">
                font-extrabold — Headlines
              </p>
            </div>
          </JCard>
        </motion.section>

        {/* Buttons */}
        <motion.section variants={fadeUp}>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">
            Buttons
          </h2>
          <JCard className="p-4 space-y-4">
            {/* Variants */}
            <div>
              <p className="text-xs text-text-muted mb-2">Variants</p>
              <div className="flex flex-wrap gap-2">
                <JButton variant="primary">Primary</JButton>
                <JButton variant="secondary">Secondary</JButton>
                <JButton variant="ghost">Ghost</JButton>
                <JButton variant="destructive">Destructive</JButton>
              </div>
            </div>
            {/* Sizes */}
            <div>
              <p className="text-xs text-text-muted mb-2">Sizes</p>
              <div className="flex items-center gap-2">
                <JButton variant="primary" size="sm">
                  Small
                </JButton>
                <JButton variant="primary" size="md">
                  Medium
                </JButton>
                <JButton variant="primary" size="lg">
                  Large
                </JButton>
              </div>
            </div>
            {/* With icons */}
            <div>
              <p className="text-xs text-text-muted mb-2">With Icons</p>
              <div className="flex flex-wrap gap-2">
                <JButton variant="primary">
                  <PlayCircle size={16} /> Start
                </JButton>
                <JButton variant="destructive">
                  <Trash2 size={16} /> Delete
                </JButton>
                <JButton variant="secondary">
                  <Settings size={16} /> Settings
                </JButton>
              </div>
            </div>
            {/* States */}
            <div>
              <p className="text-xs text-text-muted mb-2">States</p>
              <div className="flex gap-2">
                <JButton variant="primary" disabled>
                  Disabled
                </JButton>
                <JButton variant="primary" loading>
                  Loading
                </JButton>
              </div>
            </div>
            {/* Full width */}
            <div>
              <p className="text-xs text-text-muted mb-2">Full Width</p>
              <JButton variant="primary" fullWidth>
                Full Width Button
              </JButton>
            </div>
          </JCard>
        </motion.section>

        {/* Cards */}
        <motion.section variants={fadeUp}>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">
            Cards
          </h2>
          <div className="space-y-3">
            <JCard className="p-4">
              <p className="font-semibold text-sm">Default Card</p>
              <p className="text-xs text-text-secondary mt-1">
                Standard container with border
              </p>
            </JCard>
            <JCard highlight className="p-4">
              <p className="font-semibold text-sm">Highlighted Card</p>
              <p className="text-xs text-text-secondary mt-1">
                Blue glow border for emphasis
              </p>
            </JCard>
            <JCard
              className="p-4"
              onClick={() => alert("Card clicked!")}
            >
              <p className="font-semibold text-sm">Clickable Card</p>
              <p className="text-xs text-text-secondary mt-1">
                Interactive with hover states
              </p>
            </JCard>
          </div>
        </motion.section>

        {/* Progress Rings */}
        <motion.section variants={fadeUp}>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">
            Progress Rings
          </h2>
          <JCard className="p-4">
            <div className="flex items-center justify-around">
              <div className="text-center">
                <ProgressRing progress={25} size={80} strokeWidth={6}>
                  <span className="text-sm font-bold">25%</span>
                </ProgressRing>
                <p className="text-xs text-text-muted mt-2">Small</p>
              </div>
              <div className="text-center">
                <ProgressRing progress={65} size={100}>
                  <span className="text-lg font-bold">65%</span>
                </ProgressRing>
                <p className="text-xs text-text-muted mt-2">Medium</p>
              </div>
              <div className="text-center">
                <ProgressRing
                  progress={100}
                  size={80}
                  strokeWidth={6}
                  color="var(--color-success)"
                >
                  <span className="text-sm font-bold text-success-500">
                    100%
                  </span>
                </ProgressRing>
                <p className="text-xs text-text-muted mt-2">Complete</p>
              </div>
            </div>
          </JCard>
        </motion.section>

        {/* XP Bar */}
        <motion.section variants={fadeUp}>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">
            XP Bar
          </h2>
          <JCard className="p-4 space-y-4">
            <XPBar current={120} max={500} level={3} />
            <XPBar current={320} max={500} level={7} />
            <XPBar current={480} max={500} level={12} />
          </JCard>
        </motion.section>

        {/* Spacing */}
        <motion.section variants={fadeUp}>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">
            Spacing Scale
          </h2>
          <JCard className="p-4 space-y-3">
            {spacingScale.map((s) => (
              <div key={s} className="flex items-center gap-3">
                <span className="text-[10px] text-text-muted w-10 shrink-0">
                  p-{s}
                </span>
                <div
                  className="bg-primary-500/20 border border-primary-500/40 rounded"
                  style={{ padding: `${s * 4}px` }}
                >
                  <div className="bg-primary-500 rounded h-3 w-16" />
                </div>
              </div>
            ))}
          </JCard>
        </motion.section>

        {/* Footer */}
        <motion.p
          variants={fadeUp}
          className="text-center text-xs text-text-muted pt-2"
        >
          Janitory Design System v1.0
        </motion.p>
      </motion.div>
    </div>
  );
}
