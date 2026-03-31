import { useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Dumbbell,
  BookOpen,
  BarChart3,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { type ReactNode } from "react";

interface NavItem {
  icon: ReactNode;
  label: string;
  path: string;
}

const items: NavItem[] = [
  { icon: <Home size={22} />, label: "Home", path: "/dashboard" },
  { icon: <Dumbbell size={22} />, label: "Workout", path: "/workout" },
  { icon: <BookOpen size={22} />, label: "Exercises", path: "/exercises" },
  { icon: <BarChart3 size={22} />, label: "Analytics", path: "/analytics" },
  { icon: <User size={22} />, label: "Profile", path: "/profile" },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-50 bg-surface/90 backdrop-blur-lg border-t border-border"
      style={{ paddingBottom: "var(--safe-bottom)" }}
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {items.map((item) => {
          const active = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`
                relative flex flex-col items-center justify-center gap-0.5 w-16 h-full
                transition-colors duration-150
                ${active ? "text-primary-500" : "text-text-muted hover:text-text-secondary"}
              `}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
            >
              {active && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -top-px left-3 right-3 h-0.5 bg-primary-500 rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              {item.icon}
              <span className="text-[10px] font-medium leading-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
