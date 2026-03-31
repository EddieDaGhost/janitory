import { motion } from "motion/react";

interface XPBarProps {
  current: number;
  max: number;
  level: number;
}

export default function XPBar({ current, max, level }: XPBarProps) {
  const pct = Math.min((current / max) * 100, 100);

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-bold text-primary-500 bg-primary-500/15 px-2 py-0.5 rounded-md">
        LVL {level}
      </span>
      <div className="flex-1">
        <div
          className="h-2 rounded-full bg-muted overflow-hidden"
          role="progressbar"
          aria-valuenow={current}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-label={`Level ${level}: ${current} of ${max} XP`}
        >
          <motion.div
            className="h-full rounded-full bg-primary-500"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
      </div>
      <span className="text-xs text-text-muted tabular-nums">
        {current}/{max} XP
      </span>
    </div>
  );
}
