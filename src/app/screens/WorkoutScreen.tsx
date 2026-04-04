import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  PlayCircle,
  CheckCircle2,
  ChevronRight,
  Timer,
  Minus,
  Plus,
  Trophy,
  ArrowLeft,
  X,
  Trash2,
} from "lucide-react";
import JButton from "../components/JButton";
import JCard from "../components/JCard";
import BottomNav from "../components/BottomNav";
import {
  todaysWorkout as fallbackWorkout,
  janitorQuotes,
  completionPhrasesPositive,
  completionPhrasesNegative,
} from "../data/mockData";
import type { WorkoutSet } from "../data/mockData";
import { useUserSettings } from "../context/UserSettingsContext";
import { generateWorkout } from "../utils/generateWorkout";

type BarSpeed = "slow" | "moderate" | "fast";

interface ActiveSet extends WorkoutSet {
  actualWeight: number;
  actualReps: number;
  rir: number;
  barSpeed: BarSpeed;
}

const warmups = [
  { name: "Foam Roll", detail: "Full body — 5 min" },
  { name: "Band Pull-Aparts", detail: "2 × 15 reps" },
  { name: "Empty Bar Practice", detail: "2 × 10 reps" },
];

const POSITIVE_USED_KEY = "janitory_completion_positive_used";
const NEGATIVE_USED_KEY = "janitory_completion_negative_used";

function getNextPhrase(
  phrases: string[],
  storageKey: string,
  pct?: number
): string {
  let used: number[] = [];
  try {
    used = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
  } catch {
    used = [];
  }
  let available = phrases.map((_, i) => i).filter((i) => !used.includes(i));
  if (available.length === 0) {
    used = [];
    available = phrases.map((_, i) => i);
  }
  const idx = available[Math.floor(Math.random() * available.length)];
  try {
    localStorage.setItem(storageKey, JSON.stringify([...used, idx]));
  } catch {
    // ignore storage errors
  }
  let phrase = phrases[idx];
  if (pct !== undefined) {
    phrase = phrase.replace(/X%/g, `${Math.round(pct)}%`);
  }
  return phrase;
}

export default function WorkoutScreen() {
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

  const [started, setStarted] = useState(false);
  const [exerciseIdx, setExerciseIdx] = useState(0);
  const [setIdx, setSetIdx] = useState(0);
  const [completedSets, setCompletedSets] = useState<boolean[][]>(
    todaysWorkout.exercises.map((e) => e.sets.map(() => false))
  );
  const [activeSet, setActiveSet] = useState<ActiveSet | null>(null);
  const [restTimer, setRestTimer] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);

  // Completion animation state
  const [showAnimation, setShowAnimation] = useState(false);
  const [animationPhrase, setAnimationPhrase] = useState("");
  const [animationPositive, setAnimationPositive] = useState(true);
  const [completionPct, setCompletionPct] = useState(0);

  const currentExercise = todaysWorkout.exercises[exerciseIdx];
  const totalExercises = todaysWorkout.exercises.length;

  const randomQuote = useMemo(
    () => janitorQuotes[Math.floor(Math.random() * janitorQuotes.length)],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [restTimer > 0]
  );

  // Initialize active set when exercise or set changes
  useEffect(() => {
    if (!started || !currentExercise) return;
    const s = currentExercise.sets[setIdx];
    if (s && !completedSets[exerciseIdx][setIdx]) {
      setActiveSet({
        ...s,
        actualWeight: s.targetWeight,
        actualReps: s.targetReps,
        rir: 2,
        barSpeed: "moderate",
      });
    }
  }, [started, exerciseIdx, setIdx, currentExercise, completedSets]);

  // Rest timer countdown
  useEffect(() => {
    if (restTimer <= 0) return;
    const id = setInterval(() => setRestTimer((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [restTimer]);

  const completeSet = useCallback(() => {
    setCompletedSets((prev) => {
      const next = prev.map((row) => [...row]);
      next[exerciseIdx][setIdx] = true;
      return next;
    });
    setRestTimer(currentExercise.restSeconds);

    // Move to next incomplete set
    const nextSetIdx = currentExercise.sets.findIndex(
      (_, i) => i > setIdx && !completedSets[exerciseIdx][i]
    );
    if (nextSetIdx !== -1) {
      setSetIdx(nextSetIdx);
    }
  }, [exerciseIdx, setIdx, currentExercise, completedSets]);

  const allSetsForExerciseDone = completedSets[exerciseIdx]?.every(Boolean);
  const allDone = completedSets.every((row) => row.every(Boolean));

  const totalSetsCompleted = completedSets.flat().filter(Boolean).length;
  const totalSetsAll = completedSets.flat().length;

  const totalVolume = useMemo(() => {
    let vol = 0;
    todaysWorkout.exercises.forEach((ex, ei) => {
      ex.sets.forEach((s, si) => {
        if (completedSets[ei]?.[si]) {
          vol += s.targetWeight * s.targetReps;
        }
      });
    });
    return vol;
  }, [completedSets]);

  const triggerFinish = useCallback(
    (currentCompleted?: number) => {
      const completed = currentCompleted ?? totalSetsCompleted;
      const pct = totalSetsAll > 0 ? (completed / totalSetsAll) * 100 : 0;
      setCompletionPct(pct);
      if (pct >= 60) {
        setAnimationPhrase(
          getNextPhrase(completionPhrasesPositive, POSITIVE_USED_KEY)
        );
        setAnimationPositive(true);
      } else {
        setAnimationPhrase(
          getNextPhrase(completionPhrasesNegative, NEGATIVE_USED_KEY, pct)
        );
        setAnimationPositive(false);
      }
      setShowAnimation(true);
    },
    [totalSetsCompleted, totalSetsAll]
  );

  const nextExercise = () => {
    if (exerciseIdx < totalExercises - 1) {
      setExerciseIdx((i) => i + 1);
      setSetIdx(0);
      setRestTimer(0);
    }
  };

  const skipExercise = () => {
    if (exerciseIdx < totalExercises - 1) {
      setExerciseIdx((i) => i + 1);
      setSetIdx(0);
      setRestTimer(0);
    } else {
      triggerFinish();
    }
  };

  // ── Pre-workout view ──
  if (!started) {
    return (
      <div className="min-h-dvh bg-[var(--color-bg)] px-6 pt-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div>
            <button
              onClick={() => navigate("/dashboard")}
              className="text-text-muted mb-4 flex items-center gap-1 text-sm"
            >
              <ArrowLeft size={16} /> Back
            </button>
            <h1 className="text-2xl font-extrabold tracking-tight">
              {todaysWorkout.name}
            </h1>
            <p className="text-text-secondary text-sm mt-1">
              {todaysWorkout.focus} &middot; ~{todaysWorkout.estimatedMinutes}{" "}
              min
            </p>
          </div>

          {/* Warmup */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">
              Warm-Up
            </h2>
            <div className="space-y-2">
              {warmups.map((w, i) => (
                <motion.div
                  key={w.name}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-surface border border-border"
                >
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-text-muted text-xs font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{w.name}</p>
                    <p className="text-xs text-text-muted">{w.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Exercise list */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">
              Exercises
            </h2>
            <div className="space-y-2">
              {todaysWorkout.exercises.map((ex, i) => (
                <motion.div
                  key={ex.exercise.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.06 }}
                >
                  <JCard className="p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-sm">
                          {ex.exercise.name}
                        </p>
                        <p className="text-xs text-text-muted">
                          {ex.sets.length} sets &middot;{" "}
                          {ex.sets[0].targetWeight}–
                          {ex.sets[ex.sets.length - 1].targetWeight} lbs
                        </p>
                      </div>
                      <span className="text-xs text-text-muted bg-muted px-2 py-1 rounded">
                        {ex.exercise.category}
                      </span>
                    </div>
                  </JCard>
                </motion.div>
              ))}
            </div>
          </div>

          <JButton
            variant="primary"
            size="lg"
            fullWidth
            onClick={() => setStarted(true)}
          >
            <PlayCircle size={20} />
            Begin Workout
          </JButton>
        </motion.div>
        <BottomNav />
      </div>
    );
  }

  // ── Completion animation overlay ──
  if (showAnimation) {
    return (
      <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="w-full max-w-sm text-center"
        >
          <motion.div
            initial={{ rotate: -10, scale: 0.5 }}
            animate={{ rotate: [0, -5, 5, -3, 3, 0], scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6"
          >
            {animationPositive ? (
              <Trophy size={72} className="mx-auto text-warning-500" />
            ) : (
              <Trash2 size={72} className="mx-auto text-primary-500" />
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-white text-xl font-bold italic leading-relaxed whitespace-pre-line mb-2">
              "{animationPhrase}"
            </p>
            {!animationPositive && (
              <p className="text-text-muted text-sm mt-2">
                {Math.round(completionPct)}% completed
              </p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8"
          >
            <JButton
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => {
                setShowAnimation(false);
                setShowSummary(true);
              }}
            >
              Continue
            </JButton>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // ── Summary modal ──
  if (showSummary) {
    return (
      <div className="min-h-dvh bg-[var(--color-bg)] flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm"
        >
          <JCard className="p-6 text-center space-y-4">
            <Trophy size={48} className="mx-auto text-warning-500" />
            <h2 className="text-xl font-extrabold">Workout Complete!</h2>
            <p className="text-text-secondary text-sm italic">
              "Only way to get strong like janitor is to mop many many times, job never done."
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-muted rounded-lg p-3">
                <p className="text-2xl font-bold text-primary-500">
                  {totalSetsCompleted}
                </p>
                <p className="text-xs text-text-muted">Sets</p>
              </div>
              <div className="bg-muted rounded-lg p-3">
                <p className="text-2xl font-bold text-success-500">
                  {(totalVolume / 1000).toFixed(1)}K
                </p>
                <p className="text-xs text-text-muted">Volume (lbs)</p>
              </div>
            </div>
            <JButton
              variant="primary"
              fullWidth
              onClick={() => navigate("/dashboard")}
            >
              Back to Dashboard
            </JButton>
          </JCard>
        </motion.div>
      </div>
    );
  }

  // ── Active workout view ──
  return (
    <div className="min-h-dvh bg-[var(--color-bg)] px-6 pt-6 pb-24">
      {/* Form cues modal */}
      <AnimatePresence>
        {showFormModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50 flex items-end justify-center px-4 pb-6"
            onClick={() => setShowFormModal(false)}
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-full max-w-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <JCard className="p-5 max-h-[75vh] overflow-y-auto">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-text text-lg leading-snug">
                      {currentExercise.exercise.name}
                    </h3>
                    <p className="text-xs text-text-muted">
                      {currentExercise.exercise.muscles.join(" · ")}
                    </p>
                  </div>
                  <button
                    onClick={() => setShowFormModal(false)}
                    className="text-text-muted hover:text-text ml-2 shrink-0"
                    aria-label="Close"
                  >
                    <X size={20} />
                  </button>
                </div>

                <span className="inline-block px-2 py-0.5 rounded bg-muted text-xs text-text-muted font-medium mb-3">
                  {currentExercise.exercise.equipment}
                </span>

                {currentExercise.exercise.formCues &&
                currentExercise.exercise.formCues.length > 0 ? (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-2">
                      Form Cues
                    </p>
                    <ul className="space-y-2">
                      {currentExercise.exercise.formCues.map((cue, i) => (
                        <li
                          key={i}
                          className="text-sm text-text-secondary leading-relaxed"
                        >
                          • {cue}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-sm text-text-secondary">
                    {currentExercise.exercise.description}
                  </p>
                )}
              </JCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-text-muted font-semibold uppercase tracking-widest">
            Exercise {exerciseIdx + 1}/{totalExercises} &middot; Set{" "}
            {setIdx + 1}/{currentExercise.sets.length}
          </p>
          <h1 className="text-xl font-extrabold tracking-tight mt-1">
            {currentExercise.exercise.name}
          </h1>
          {currentExercise.notes && (
            <p className="text-xs text-primary-500 mt-0.5">
              {currentExercise.notes}
            </p>
          )}
          <p className="text-xs text-text-muted mt-1">
            For proper form and more information{" "}
            <button
              onClick={() => setShowFormModal(true)}
              className="underline text-primary-500 font-medium"
            >
              click here
            </button>
            . Safety is number 1 according to our janitorial union.
          </p>
        </div>
        <button
          onClick={() => {
            if (confirm("End workout early?")) triggerFinish();
          }}
          className="text-text-muted hover:text-destructive-500 transition-colors shrink-0 ml-2"
          aria-label="End workout"
        >
          <X size={20} />
        </button>
      </div>

      {/* Rest timer overlay */}
      <AnimatePresence>
        {restTimer > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-4"
          >
            <JCard highlight className="p-4 text-center">
              <Timer size={20} className="mx-auto text-primary-500 mb-1" />
              <p className="text-3xl font-bold tabular-nums">
                {Math.floor(restTimer / 60)}:
                {String(restTimer % 60).padStart(2, "0")}
              </p>
              <p className="text-xs text-text-muted mt-1">Rest</p>
              <p className="text-xs text-text-secondary italic mt-2">
                "{randomQuote}"
              </p>
              <button
                onClick={() => setRestTimer(0)}
                className="text-xs text-primary-500 mt-2 underline"
              >
                Skip rest
              </button>
            </JCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Set cards */}
      <div className="space-y-2 mb-6">
        {currentExercise.sets.map((s, i) => {
          const done = completedSets[exerciseIdx][i];
          const isCurrent = i === setIdx && !done;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div
                className={`
                  flex items-center gap-3 p-3 rounded-lg border transition-colors
                  ${done ? "bg-success-500/10 border-success-500/30" : ""}
                  ${isCurrent ? "bg-primary-500/10 border-primary-500/40" : ""}
                  ${!done && !isCurrent ? "bg-surface border-border opacity-50" : ""}
                `}
              >
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-muted">
                  {done ? (
                    <CheckCircle2 size={18} className="text-success-500" />
                  ) : (
                    s.setNumber
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">
                    {s.targetWeight} lbs × {s.targetReps} reps
                  </p>
                  <p className="text-xs text-text-muted">
                    {s.percentOf1RM > 0 ? `${s.percentOf1RM}% 1RM` : "Accessory"}
                  </p>
                </div>
                {isCurrent && (
                  <span className="text-[10px] font-bold text-primary-500 bg-primary-500/15 px-2 py-0.5 rounded">
                    CURRENT
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Active set input */}
      {activeSet && !completedSets[exerciseIdx][setIdx] && restTimer <= 0 && (
        <motion.div
          key={`${exerciseIdx}-${setIdx}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <JCard className="p-4 space-y-4">
            {/* Weight */}
            <div>
              <label className="text-xs font-semibold text-text-muted uppercase tracking-widest">
                Weight (lbs)
              </label>
              <div className="flex items-center justify-center gap-4 mt-2">
                <button
                  onClick={() =>
                    setActiveSet((s) =>
                      s ? { ...s, actualWeight: Math.max(0, s.actualWeight - 5) } : s
                    )
                  }
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-text-secondary hover:bg-surface-hover"
                  aria-label="Decrease weight"
                >
                  <Minus size={18} />
                </button>
                <span className="text-3xl font-bold tabular-nums w-24 text-center">
                  {activeSet.actualWeight}
                </span>
                <button
                  onClick={() =>
                    setActiveSet((s) =>
                      s ? { ...s, actualWeight: s.actualWeight + 5 } : s
                    )
                  }
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-text-secondary hover:bg-surface-hover"
                  aria-label="Increase weight"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {/* Reps */}
            <div>
              <label className="text-xs font-semibold text-text-muted uppercase tracking-widest">
                Reps
              </label>
              <div className="flex items-center justify-center gap-4 mt-2">
                <button
                  onClick={() =>
                    setActiveSet((s) =>
                      s ? { ...s, actualReps: Math.max(0, s.actualReps - 1) } : s
                    )
                  }
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-text-secondary hover:bg-surface-hover"
                  aria-label="Decrease reps"
                >
                  <Minus size={18} />
                </button>
                <span className="text-3xl font-bold tabular-nums w-24 text-center">
                  {activeSet.actualReps}
                </span>
                <button
                  onClick={() =>
                    setActiveSet((s) =>
                      s ? { ...s, actualReps: s.actualReps + 1 } : s
                    )
                  }
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-text-secondary hover:bg-surface-hover"
                  aria-label="Increase reps"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {/* RIR */}
            <div>
              <label className="text-xs font-semibold text-text-muted uppercase tracking-widest">
                RIR (Reps in Reserve)
              </label>
              <div className="flex gap-2 mt-2">
                {[0, 1, 2, 3, 4, 5].map((v) => (
                  <button
                    key={v}
                    onClick={() =>
                      setActiveSet((s) => (s ? { ...s, rir: v } : s))
                    }
                    className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      activeSet.rir === v
                        ? "bg-primary-500 text-white"
                        : "bg-muted text-text-secondary hover:bg-surface-hover"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Bar Speed */}
            <div>
              <label className="text-xs font-semibold text-text-muted uppercase tracking-widest">
                Bar Speed
              </label>
              <div className="flex gap-2 mt-2">
                {(["slow", "moderate", "fast"] as BarSpeed[]).map((speed) => (
                  <button
                    key={speed}
                    onClick={() =>
                      setActiveSet((s) =>
                        s ? { ...s, barSpeed: speed } : s
                      )
                    }
                    className={`flex-1 py-2 rounded-lg text-sm font-semibold capitalize transition-colors ${
                      activeSet.barSpeed === speed
                        ? speed === "slow"
                          ? "bg-destructive-500/20 text-destructive-500"
                          : speed === "moderate"
                            ? "bg-warning-500/20 text-warning-500"
                            : "bg-success-500/20 text-success-500"
                        : "bg-muted text-text-secondary hover:bg-surface-hover"
                    }`}
                  >
                    {speed}
                  </button>
                ))}
              </div>
            </div>

            <JButton
              variant="primary"
              fullWidth
              size="lg"
              onClick={completeSet}
            >
              <CheckCircle2 size={18} />
              Complete Set
            </JButton>
          </JCard>
        </motion.div>
      )}

      {/* Next exercise / Finish */}
      {allSetsForExerciseDone && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4"
        >
          {allDone ? (
            <JButton
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => triggerFinish()}
            >
              <Trophy size={18} />
              Finish Workout
            </JButton>
          ) : (
            <JButton
              variant="secondary"
              size="lg"
              fullWidth
              onClick={nextExercise}
            >
              Next Exercise
              <ChevronRight size={18} />
            </JButton>
          )}
        </motion.div>
      )}

      {/* Finish Workout available on last exercise even if not all sets done */}
      {!allSetsForExerciseDone && exerciseIdx === totalExercises - 1 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4"
        >
          <JButton
            variant="primary"
            size="lg"
            fullWidth
            onClick={() => triggerFinish()}
          >
            <Trophy size={18} />
            Finish Workout
          </JButton>
        </motion.div>
      )}

      {/* Skip Exercise — always available */}
      <div className="mt-3 text-center">
        <button
          onClick={skipExercise}
          className="text-xs text-text-muted underline hover:text-text transition-colors"
        >
          Skip Exercise
        </button>
      </div>

      {/* Progress bar at very bottom */}
      <div className="fixed bottom-16 left-0 right-0 h-1 bg-muted">
        <motion.div
          className="h-full bg-primary-500"
          animate={{ width: `${(totalSetsCompleted / totalSetsAll) * 100}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <BottomNav />
    </div>
  );
}
