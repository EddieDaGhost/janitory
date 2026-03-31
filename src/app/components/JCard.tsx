import { type ReactNode, type MouseEventHandler } from "react";
import { motion } from "motion/react";

interface JCardProps {
  highlight?: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLDivElement>;
  children: ReactNode;
}

export default function JCard({
  highlight = false,
  children,
  className = "",
  onClick,
}: JCardProps) {
  const base = `
    rounded-xl border bg-surface
    ${highlight ? "border-primary-500/40 glow-primary" : "border-border"}
    ${onClick ? "cursor-pointer hover:border-border-hover transition-colors" : ""}
    ${className}
  `;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={base}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick(e as never);
              }
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
