import type { Exercise, Workout, WorkoutExercise, WorkoutSet, Category, ExerciseTag } from "../data/mockData";
import { exercises as allExercises } from "../data/mockData";
import type { Goal, ExperienceLevel, WorkoutDuration } from "../context/UserSettingsContext";

// ─── Types ───────────────────────────────────────────────────────────────────

interface ExerciseSlot {
  category: Category;
  role: "primary" | "secondary" | "accessory";
  preferredTags?: ExerciseTag[];
}

interface DayTemplate {
  name: string;
  focus: string;
  slots: ExerciseSlot[];
}

// ─── Split Templates ─────────────────────────────────────────────────────────

const SPLITS: Record<Goal, DayTemplate[]> = {
  powerbuilding: [
    {
      name: "Upper Power",
      focus: "Chest & Back",
      slots: [
        { category: "Push", role: "primary", preferredTags: ["Strength"] },
        { category: "Pull", role: "primary", preferredTags: ["Strength"] },
        { category: "Push", role: "secondary", preferredTags: ["Hypertrophy"] },
        { category: "Pull", role: "secondary", preferredTags: ["Hypertrophy"] },
        { category: "Accessory", role: "accessory" },
        { category: "Accessory", role: "accessory" },
      ],
    },
    {
      name: "Lower Power",
      focus: "Quads & Hamstrings",
      slots: [
        { category: "Squat", role: "primary", preferredTags: ["Strength"] },
        { category: "Hinge", role: "primary", preferredTags: ["Strength"] },
        { category: "Squat", role: "secondary", preferredTags: ["Hypertrophy"] },
        { category: "Core", role: "accessory" },
        { category: "Carry", role: "accessory", preferredTags: ["Finisher"] },
      ],
    },
    {
      name: "Upper Hypertrophy",
      focus: "Shoulders & Arms",
      slots: [
        { category: "Push", role: "primary", preferredTags: ["Hypertrophy"] },
        { category: "Pull", role: "primary", preferredTags: ["Hypertrophy"] },
        { category: "Push", role: "secondary", preferredTags: ["Hypertrophy"] },
        { category: "Pull", role: "secondary", preferredTags: ["Hypertrophy"] },
        { category: "Accessory", role: "accessory" },
        { category: "Accessory", role: "accessory" },
      ],
    },
    {
      name: "Lower Hypertrophy",
      focus: "Glutes & Posterior Chain",
      slots: [
        { category: "Hinge", role: "primary", preferredTags: ["Hypertrophy"] },
        { category: "Squat", role: "secondary", preferredTags: ["Hypertrophy"] },
        { category: "Hinge", role: "secondary", preferredTags: ["Hypertrophy"] },
        { category: "Core", role: "accessory" },
        { category: "Carry", role: "accessory", preferredTags: ["Finisher"] },
      ],
    },
  ],
  strength: [
    {
      name: "Squat Day",
      focus: "Squat & Accessories",
      slots: [
        { category: "Squat", role: "primary", preferredTags: ["Strength"] },
        { category: "Squat", role: "secondary" },
        { category: "Hinge", role: "secondary" },
        { category: "Core", role: "accessory" },
        { category: "Accessory", role: "accessory" },
      ],
    },
    {
      name: "Bench Day",
      focus: "Bench & Upper Pull",
      slots: [
        { category: "Push", role: "primary", preferredTags: ["Strength"] },
        { category: "Pull", role: "secondary", preferredTags: ["Strength"] },
        { category: "Push", role: "secondary" },
        { category: "Accessory", role: "accessory" },
        { category: "Accessory", role: "accessory" },
      ],
    },
    {
      name: "Deadlift Day",
      focus: "Deadlift & Posterior Chain",
      slots: [
        { category: "Hinge", role: "primary", preferredTags: ["Strength"] },
        { category: "Hinge", role: "secondary" },
        { category: "Squat", role: "secondary" },
        { category: "Core", role: "accessory" },
        { category: "Carry", role: "accessory", preferredTags: ["Finisher"] },
      ],
    },
    {
      name: "OHP Day",
      focus: "Overhead & Back",
      slots: [
        { category: "Push", role: "primary", preferredTags: ["Strength"] },
        { category: "Pull", role: "primary", preferredTags: ["Strength"] },
        { category: "Push", role: "secondary" },
        { category: "Pull", role: "secondary" },
        { category: "Accessory", role: "accessory" },
      ],
    },
  ],
  muscle: [
    {
      name: "Push Day",
      focus: "Chest, Shoulders & Triceps",
      slots: [
        { category: "Push", role: "primary", preferredTags: ["Strength"] },
        { category: "Push", role: "secondary", preferredTags: ["Hypertrophy"] },
        { category: "Push", role: "secondary", preferredTags: ["Hypertrophy"] },
        { category: "Accessory", role: "accessory" },
        { category: "Accessory", role: "accessory" },
      ],
    },
    {
      name: "Pull Day",
      focus: "Back & Biceps",
      slots: [
        { category: "Pull", role: "primary", preferredTags: ["Strength"] },
        { category: "Pull", role: "secondary", preferredTags: ["Hypertrophy"] },
        { category: "Pull", role: "secondary", preferredTags: ["Hypertrophy"] },
        { category: "Accessory", role: "accessory" },
        { category: "Accessory", role: "accessory" },
      ],
    },
    {
      name: "Leg Day",
      focus: "Quads, Hamstrings & Core",
      slots: [
        { category: "Squat", role: "primary", preferredTags: ["Strength"] },
        { category: "Hinge", role: "primary", preferredTags: ["Strength"] },
        { category: "Squat", role: "secondary", preferredTags: ["Hypertrophy"] },
        { category: "Core", role: "accessory" },
        { category: "Carry", role: "accessory", preferredTags: ["Finisher"] },
      ],
    },
  ],
  athletic: [
    {
      name: "Power Day",
      focus: "Explosive Strength",
      slots: [
        { category: "Squat", role: "primary", preferredTags: ["Strength"] },
        { category: "Push", role: "secondary", preferredTags: ["Strength"] },
        { category: "Pull", role: "secondary", preferredTags: ["Strength"] },
        { category: "Carry", role: "accessory", preferredTags: ["Finisher"] },
        { category: "Core", role: "accessory" },
      ],
    },
    {
      name: "Strength Day",
      focus: "Heavy Compounds",
      slots: [
        { category: "Hinge", role: "primary", preferredTags: ["Strength"] },
        { category: "Push", role: "primary", preferredTags: ["Strength"] },
        { category: "Pull", role: "secondary" },
        { category: "Core", role: "accessory" },
        { category: "Accessory", role: "accessory" },
      ],
    },
    {
      name: "Conditioning Day",
      focus: "Work Capacity",
      slots: [
        { category: "Squat", role: "secondary", preferredTags: ["Hypertrophy"] },
        { category: "Hinge", role: "secondary", preferredTags: ["Hypertrophy"] },
        { category: "Carry", role: "accessory", preferredTags: ["Finisher"] },
        { category: "Carry", role: "accessory", preferredTags: ["Finisher"] },
        { category: "Core", role: "accessory" },
      ],
    },
  ],
  general: [
    {
      name: "Full Body A",
      focus: "Balanced Training",
      slots: [
        { category: "Squat", role: "primary" },
        { category: "Push", role: "secondary" },
        { category: "Pull", role: "secondary" },
        { category: "Core", role: "accessory" },
        { category: "Accessory", role: "accessory" },
      ],
    },
    {
      name: "Full Body B",
      focus: "Balanced Training",
      slots: [
        { category: "Hinge", role: "primary" },
        { category: "Push", role: "secondary" },
        { category: "Pull", role: "secondary" },
        { category: "Carry", role: "accessory" },
        { category: "Accessory", role: "accessory" },
      ],
    },
    {
      name: "Full Body C",
      focus: "Balanced Training",
      slots: [
        { category: "Squat", role: "secondary" },
        { category: "Hinge", role: "secondary" },
        { category: "Push", role: "secondary" },
        { category: "Pull", role: "secondary" },
        { category: "Core", role: "accessory" },
      ],
    },
  ],
};

// ─── Duration Config ─────────────────────────────────────────────────────────

interface DurationConfig {
  maxExercises: number;
  primarySets: number;
  secondarySets: number;
  accessorySets: number;
  primaryRest: number;
  secondaryRest: number;
  accessoryRest: number;
}

const DURATION_CONFIG: Record<WorkoutDuration, DurationConfig> = {
  30: { maxExercises: 4, primarySets: 3, secondarySets: 2, accessorySets: 2, primaryRest: 120, secondaryRest: 90, accessoryRest: 60 },
  45: { maxExercises: 5, primarySets: 4, secondarySets: 3, accessorySets: 2, primaryRest: 150, secondaryRest: 90, accessoryRest: 60 },
  60: { maxExercises: 6, primarySets: 4, secondarySets: 3, accessorySets: 3, primaryRest: 180, secondaryRest: 120, accessoryRest: 60 },
};

// ─── Rep Schemes ─────────────────────────────────────────────────────────────

interface RepScheme {
  reps: [number, number]; // [min, max]
  percent1RM: [number, number]; // [low, high]
}

function getRepScheme(role: "primary" | "secondary" | "accessory", goal: Goal): RepScheme {
  const isStrengthFocused = goal === "strength" || goal === "powerbuilding";
  const isHypertrophy = goal === "muscle";

  if (role === "primary") {
    if (isStrengthFocused) return { reps: [3, 5], percent1RM: [80, 90] };
    if (isHypertrophy) return { reps: [8, 12], percent1RM: [65, 75] };
    return { reps: [5, 8], percent1RM: [70, 80] }; // athletic, general
  }
  if (role === "secondary") {
    if (isStrengthFocused) return { reps: [6, 8], percent1RM: [70, 80] };
    if (isHypertrophy) return { reps: [10, 15], percent1RM: [60, 70] };
    return { reps: [8, 12], percent1RM: [65, 75] };
  }
  // accessory
  if (isHypertrophy) return { reps: [12, 20], percent1RM: [0, 0] };
  return { reps: [10, 15], percent1RM: [0, 0] };
}

// ─── Base Weights (mock 1RM references) ──────────────────────────────────────

const BASE_1RM: Record<string, number> = {
  "back-squat": 365, "front-squat": 315, "bulgarian-split-squat": 160,
  "goblet-squat": 80, "leg-press": 400,
  "deadlift": 425, "rdl": 315, "hip-thrust": 275,
  "kettlebell-swing": 55, "good-morning": 135,
  "bench-press": 245, "overhead-press": 155, "incline-db-press": 120,
  "dips": 0, "push-ups": 0,
  "barbell-row": 225, "pull-up": 0, "cable-row": 160,
  "lat-pulldown": 160, "chest-supported-row": 120,
  "farmers-carry": 80, "suitcase-carry": 60, "yoke-carry": 315,
  "hanging-leg-raise": 0, "plank": 0, "cable-woodchop": 40,
  "face-pull": 40, "lateral-raise": 25, "hammer-curl": 35,
  "tricep-rope-pushdown": 45,
};

// ─── Equipment Mapping ───────────────────────────────────────────────────────

const EQUIPMENT_MAP: Record<string, string[]> = {
  barbell: ["Barbell"],
  dumbbells: ["Dumbbells"],
  cable: ["Cable Machine"],
  pullup: ["Pull-Up Bar"],
  kettlebell: ["Kettlebell"],
  bands: ["Bands"],
};

// ─── Pseudo-Random (seeded) ──────────────────────────────────────────────────

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

// ─── Exercise Selection ──────────────────────────────────────────────────────

function filterByEquipment(ex: Exercise, userEquipment: Set<string>): boolean {
  if (ex.equipment === "None") return true;
  for (const [key, values] of Object.entries(EQUIPMENT_MAP)) {
    if (values.includes(ex.equipment) && userEquipment.has(key)) return true;
  }
  return false;
}

function selectExercise(
  slot: ExerciseSlot,
  available: Exercise[],
  userEquipment: Set<string>,
  level: ExperienceLevel,
  usedIds: Set<string>,
  rand: () => number,
): Exercise | null {
  let candidates = available.filter(
    (ex) =>
      ex.category === slot.category &&
      filterByEquipment(ex, userEquipment) &&
      !usedIds.has(ex.id),
  );

  // Cap difficulty for beginners
  if (level === "beginner") {
    candidates = candidates.filter((ex) => ex.difficulty <= 3);
  }

  if (candidates.length === 0) return null;

  // Score by tag match
  if (slot.preferredTags && slot.preferredTags.length > 0) {
    candidates.sort((a, b) => {
      const aScore = (a.tags ?? []).filter((t) => slot.preferredTags!.includes(t)).length;
      const bScore = (b.tags ?? []).filter((t) => slot.preferredTags!.includes(t)).length;
      return bScore - aScore;
    });
    // Take top tier (best score)
    const bestScore = (candidates[0].tags ?? []).filter((t) => slot.preferredTags!.includes(t)).length;
    candidates = candidates.filter(
      (c) => (c.tags ?? []).filter((t) => slot.preferredTags!.includes(t)).length === bestScore,
    );
  }

  // Pick randomly from candidates
  const idx = Math.floor(rand() * candidates.length);
  return candidates[idx];
}

// ─── Set Generation ──────────────────────────────────────────────────────────

function generateSets(
  exercise: Exercise,
  role: "primary" | "secondary" | "accessory",
  goal: Goal,
  config: DurationConfig,
  level: ExperienceLevel,
): WorkoutSet[] {
  const scheme = getRepScheme(role, goal);
  const numSets =
    role === "primary"
      ? config.primarySets
      : role === "secondary"
        ? config.secondarySets
        : config.accessorySets;

  // Adjust for experience
  const adjustedSets = level === "beginner" ? Math.max(numSets - 1, 2) : numSets;

  const base1RM = BASE_1RM[exercise.id] ?? 100;
  const sets: WorkoutSet[] = [];

  for (let i = 0; i < adjustedSets; i++) {
    const progress = adjustedSets > 1 ? i / (adjustedSets - 1) : 0;
    const pctLow = scheme.percent1RM[0];
    const pctHigh = scheme.percent1RM[1];
    const pct = pctLow > 0 ? Math.round(pctLow + progress * (pctHigh - pctLow)) : 0;

    const repsHigh = scheme.reps[0];
    const repsLow = scheme.reps[1];
    const reps = Math.round(repsHigh + progress * (repsLow - repsHigh));

    const weight =
      pct > 0 ? Math.round(((base1RM * pct) / 100) / 5) * 5 : Math.round(base1RM / 5) * 5;

    sets.push({
      setNumber: i + 1,
      targetReps: reps,
      targetWeight: weight,
      percentOf1RM: pct,
      completed: false,
    });
  }

  return sets;
}

// ─── Estimate Duration ───────────────────────────────────────────────────────

function estimateMinutes(workoutExercises: WorkoutExercise[]): number {
  const AVG_SET_SECONDS = 45;
  const TRANSITION_SECONDS = 60;
  let totalSeconds = 0;

  for (const we of workoutExercises) {
    const numSets = we.sets.length;
    totalSeconds += numSets * AVG_SET_SECONDS;
    totalSeconds += (numSets - 1) * we.restSeconds;
    totalSeconds += TRANSITION_SECONDS;
  }

  return Math.round(totalSeconds / 60);
}

// ─── Janitor-Flavored Subtitles ──────────────────────────────────────────────

const JANITOR_NAMES: Record<string, string> = {
  "Upper Power": "Mopping the Ceiling",
  "Lower Power": "Scrubbing the Basement",
  "Upper Hypertrophy": "Polishing the Rails",
  "Lower Hypertrophy": "Waxing the Floor",
  "Squat Day": "Deep Cleaning Protocol",
  "Bench Day": "Pressure Washing",
  "Deadlift Day": "Heavy Lifting Duty",
  "OHP Day": "Reaching the Top Shelf",
  "Push Day": "Pushing the Mop",
  "Pull Day": "Pulling Weeds",
  "Leg Day": "Stairwell Duty",
  "Power Day": "Emergency Clean-Up",
  "Strength Day": "Industrial Strength",
  "Conditioning Day": "Overtime Shift",
  "Full Body A": "Morning Shift",
  "Full Body B": "Afternoon Shift",
  "Full Body C": "Night Shift",
};

// ─── Main Generator ──────────────────────────────────────────────────────────

export interface GenerateWorkoutParams {
  dayIndex: number;
  goal: Goal;
  equipment: Set<string>;
  level: ExperienceLevel;
  duration: WorkoutDuration;
}

export function generateWorkout(params: GenerateWorkoutParams): Workout {
  const { dayIndex, goal, equipment, level, duration } = params;
  const config = DURATION_CONFIG[duration];
  const split = SPLITS[goal];
  const dayTemplate = split[dayIndex % split.length];

  // Seed changes weekly so same day of split varies week to week
  const weekSeed = Math.floor(Date.now() / (7 * 86400000));
  const rand = seededRandom(dayIndex * 997 + weekSeed * 31);

  const usedIds = new Set<string>();
  const workoutExercises: WorkoutExercise[] = [];

  // Fill slots up to max exercises
  for (const slot of dayTemplate.slots) {
    if (workoutExercises.length >= config.maxExercises) break;

    const exercise = selectExercise(slot, allExercises, equipment, level, usedIds, rand);
    if (!exercise) continue;

    usedIds.add(exercise.id);

    const sets = generateSets(exercise, slot.role, goal, config, level);
    const restSeconds =
      slot.role === "primary"
        ? config.primaryRest
        : slot.role === "secondary"
          ? config.secondaryRest
          : config.accessoryRest;

    workoutExercises.push({ exercise, sets, restSeconds });
  }

  const janitorFlavor = JANITOR_NAMES[dayTemplate.name] ?? "";
  const displayName = janitorFlavor
    ? `${dayTemplate.name}: ${janitorFlavor}`
    : dayTemplate.name;

  return {
    id: `workout-${dayIndex}-${weekSeed}`,
    name: displayName,
    day: `Day ${String.fromCharCode(65 + (dayIndex % split.length))}`,
    focus: dayTemplate.focus,
    exercises: workoutExercises,
    estimatedMinutes: estimateMinutes(workoutExercises),
  };
}
