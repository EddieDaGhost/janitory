import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Dumbbell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import JButton from "../components/JButton";
import JCard from "../components/JCard";
import {
  useUserSettings,
  type Goal,
  type ExperienceLevel,
  type WorkoutDuration,
  type WeightUnit,
} from "../context/UserSettingsContext";

const TOTAL_STEPS = 4;

const GOALS: { id: Goal; label: string; desc: string }[] = [
  { id: "powerbuilding", label: "PowerBuilding", desc: "Strength meets size" },
  { id: "strength", label: "Pure Strength", desc: "Max out the big lifts" },
  { id: "muscle", label: "Dense Muscle", desc: "Hypertrophy focused" },
  { id: "athletic", label: "Athletic Performance", desc: "Power, speed & agility" },
  { id: "general", label: "General Fitness", desc: "Well-rounded conditioning" },
];

const EQUIPMENT = [
  { id: "barbell", label: "Barbell" },
  { id: "dumbbells", label: "Dumbbells" },
  { id: "cable", label: "Cable Machine" },
  { id: "pullup", label: "Pull-Up Bar" },
  { id: "kettlebell", label: "Kettlebell" },
  { id: "bands", label: "Bands" },
];

const LEVELS: { id: ExperienceLevel; label: string; desc: string }[] = [
  { id: "beginner", label: "Beginner", desc: "Less than 6 months training" },
  { id: "intermediate", label: "Intermediate", desc: "1-3 years consistent lifting" },
  { id: "advanced", label: "Advanced", desc: "3+ years, solid programming knowledge" },
  { id: "janitor", label: "Very Strong Janitor", desc: "You mop floors AND deadlift 500" },
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
};

export default function OnboardingScreen() {
  const navigate = useNavigate();
  const { settings, updateSettings } = useUserSettings();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  // Local state synced to context on proceed
  const [goal, setGoal] = useState<Goal | null>(settings.goal);
  const [equipment, setEquipment] = useState<Set<string>>(new Set(settings.equipment));
  const [level, setLevel] = useState<ExperienceLevel | null>(settings.level);
  const [humorMode, setHumorMode] = useState(settings.humorMode);
  const [unit, setUnit] = useState<WeightUnit>(settings.unit);
  const [duration, setDuration] = useState<WorkoutDuration>(settings.workoutDuration);

  const toggleEquipment = (id: string) => {
    setEquipment((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const canProceed =
    (step === 0 && goal !== null) ||
    (step === 1 && equipment.size > 0) ||
    (step === 2 && level !== null) ||
    step === 3;

  const goNext = () => {
    if (step === TOTAL_STEPS - 1) {
      // Save all settings to context
      updateSettings({
        goal,
        equipment,
        level,
        humorMode,
        unit,
        workoutDuration: duration,
      });
      navigate("/dashboard");
      return;
    }
    setDirection(1);
    setStep((s) => s + 1);
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => s - 1);
  };

  return (
    <div className="min-h-dvh bg-[var(--color-bg)] flex flex-col px-5 py-6 overflow-hidden">
      {/* Step indicator dots */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
          <motion.div
            key={i}
            className={`h-2 rounded-full transition-colors duration-200 ${
              i === step
                ? "bg-primary-500 w-6"
                : i < step
                  ? "bg-primary-500/50 w-2"
                  : "bg-border w-2"
            }`}
            layout
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        ))}
      </div>

      {/* Step content */}
      <div className="flex-1 relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeInOut" as const }}
            className="absolute inset-0 overflow-y-auto pb-4"
          >
            {step === 0 && (
              <StepGoal selected={goal} onSelect={setGoal} />
            )}
            {step === 1 && (
              <StepEquipment
                selected={equipment}
                onToggle={toggleEquipment}
              />
            )}
            {step === 2 && (
              <StepLevel selected={level} onSelect={setLevel} />
            )}
            {step === 3 && (
              <StepPreferences
                humorMode={humorMode}
                onHumorToggle={setHumorMode}
                unit={unit}
                onUnitChange={setUnit}
                duration={duration}
                onDurationChange={setDuration}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation buttons */}
      <div className="flex gap-3 pt-4 shrink-0">
        {step > 0 && (
          <JButton variant="secondary" size="lg" onClick={goBack}>
            <ArrowLeft className="w-5 h-5" />
            Back
          </JButton>
        )}

        <JButton
          size="lg"
          fullWidth
          disabled={!canProceed}
          onClick={goNext}
        >
          {step === TOTAL_STEPS - 1 ? (
            <>
              Enter the Gym
              <Dumbbell className="w-5 h-5" />
            </>
          ) : (
            <>
              Next
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </JButton>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Step sub-components                                                 */
/* ------------------------------------------------------------------ */

function StepGoal({
  selected,
  onSelect,
}: {
  selected: Goal | null;
  onSelect: (id: Goal) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-text mb-1">Training Goal</h2>
      <p className="text-text-secondary text-sm mb-5">
        What does the janitor train for?
      </p>
      <div className="grid grid-cols-2 gap-3">
        {GOALS.map((g) => (
          <JCard
            key={g.id}
            highlight={selected === g.id}
            onClick={() => onSelect(g.id)}
            className="p-4 flex flex-col gap-1"
          >
            <span className="text-sm font-semibold text-text">{g.label}</span>
            <span className="text-xs text-text-muted">{g.desc}</span>
            {selected === g.id && (
              <Check className="w-4 h-4 text-primary-500 mt-1" />
            )}
          </JCard>
        ))}
      </div>
    </div>
  );
}

function StepEquipment({
  selected,
  onToggle,
}: {
  selected: Set<string>;
  onToggle: (id: string) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-text mb-1">Equipment</h2>
      <p className="text-text-secondary text-sm mb-5">
        Select everything in your janitor closet gym
      </p>
      <div className="grid grid-cols-2 gap-3">
        {EQUIPMENT.map((e) => {
          const active = selected.has(e.id);
          return (
            <JCard
              key={e.id}
              highlight={active}
              onClick={() => onToggle(e.id)}
              className="p-4 flex items-center justify-between"
            >
              <span className="text-sm font-medium text-text">{e.label}</span>
              <div
                className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${
                  active
                    ? "bg-primary-500 border-primary-500"
                    : "border-border bg-transparent"
                }`}
              >
                {active && <Check className="w-3.5 h-3.5 text-white" />}
              </div>
            </JCard>
          );
        })}
      </div>
    </div>
  );
}

function StepLevel({
  selected,
  onSelect,
}: {
  selected: ExperienceLevel | null;
  onSelect: (id: ExperienceLevel) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-text mb-1">Experience Level</h2>
      <p className="text-text-secondary text-sm mb-5">
        How long you been mopping iron?
      </p>
      <div className="flex flex-col gap-3">
        {LEVELS.map((l) => (
          <JCard
            key={l.id}
            highlight={selected === l.id}
            onClick={() => onSelect(l.id)}
            className="p-4 flex items-center gap-4"
          >
            <div className="flex-1">
              <span className="text-sm font-semibold text-text block">
                {l.label}
              </span>
              <span className="text-xs text-text-muted">{l.desc}</span>
            </div>
            {selected === l.id && (
              <Check className="w-5 h-5 text-primary-500 shrink-0" />
            )}
          </JCard>
        ))}
      </div>
    </div>
  );
}

function StepPreferences({
  humorMode,
  onHumorToggle,
  unit,
  onUnitChange,
  duration,
  onDurationChange,
}: {
  humorMode: boolean;
  onHumorToggle: (v: boolean) => void;
  unit: "lb" | "kg";
  onUnitChange: (u: "lb" | "kg") => void;
  duration: WorkoutDuration;
  onDurationChange: (d: WorkoutDuration) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-text mb-1">Preferences</h2>
      <p className="text-text-secondary text-sm mb-5">
        Fine-tune the janitor experience
      </p>
      <div className="flex flex-col gap-4">
        {/* Humor toggle */}
        <JCard className="p-4 flex items-center justify-between">
          <div>
            <span className="text-sm font-semibold text-text block">
              Janitor Humor Mode
            </span>
            <span className="text-xs text-text-muted">
              Motivational mop-based encouragement
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={humorMode}
            onClick={() => onHumorToggle(!humorMode)}
            className={`relative w-12 h-7 rounded-full transition-colors duration-200 ${
              humorMode ? "bg-primary-500" : "bg-muted"
            }`}
          >
            <motion.div
              className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white"
              animate={{ x: humorMode ? 20 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
        </JCard>

        {/* Workout duration */}
        <JCard className="p-4">
          <span className="text-sm font-semibold text-text block mb-1">
            Workout Length
          </span>
          <span className="text-xs text-text-muted block mb-3">
            How long is your cleaning shift?
          </span>
          <div className="flex gap-2">
            {([30, 45, 60] as WorkoutDuration[]).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => onDurationChange(d)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-150 ${
                  duration === d
                    ? "bg-primary-500 text-white"
                    : "bg-muted text-text-secondary hover:text-text"
                }`}
              >
                {d} min
              </button>
            ))}
          </div>
        </JCard>

        {/* Unit selector */}
        <JCard className="p-4">
          <span className="text-sm font-semibold text-text block mb-3">
            Weight Unit
          </span>
          <div className="flex gap-2">
            {(["lb", "kg"] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => onUnitChange(u)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-150 ${
                  unit === u
                    ? "bg-primary-500 text-white"
                    : "bg-muted text-text-secondary hover:text-text"
                }`}
              >
                {u.toUpperCase()}
              </button>
            ))}
          </div>
        </JCard>
      </div>
    </div>
  );
}
