import { motion } from "motion/react";
import { Dumbbell, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import JButton from "../components/JButton";

export default function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-dvh bg-bg flex flex-col items-center justify-center px-6 py-12 overflow-hidden">
      {/* Hero icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-8"
      >
        <div className="w-24 h-24 rounded-2xl bg-primary-500/15 border border-primary-500/30 flex items-center justify-center">
          <Dumbbell className="w-12 h-12 text-primary-500" strokeWidth={2.5} />
        </div>
      </motion.div>

      {/* App name */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-5xl font-extrabold tracking-tight text-text mb-3 text-center"
      >
        JANITORY
      </motion.h1>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="text-text-secondary text-lg text-center max-w-xs mb-12"
      >
        Lift like strong janitor today
      </motion.p>

      {/* CTA buttons */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="w-full max-w-xs flex flex-col gap-3"
      >
        <JButton
          size="lg"
          fullWidth
          onClick={() => navigate("/onboarding")}
        >
          Start Your Journey
          <ArrowRight className="w-5 h-5" />
        </JButton>

        <JButton
          variant="ghost"
          size="lg"
          fullWidth
          onClick={() => navigate("/dashboard")}
        >
          I Already Clean Gym
        </JButton>
      </motion.div>

      {/* Decorative industrial element */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute bottom-8 flex gap-1.5"
      >
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-text-muted"
          />
        ))}
      </motion.div>
    </div>
  );
}
