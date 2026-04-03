// ─── Types ───────────────────────────────────────────────────────────────────

export type ExerciseTag = "Strength" | "Hypertrophy" | "Warm-Up" | "Finisher" | "Home-Friendly";

export interface Exercise {
  id: string;
  name: string;
  category: Category;
  muscles: string[];
  equipment: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  description: string;
  tags?: ExerciseTag[];
}

export type Category =
  | "Squat"
  | "Hinge"
  | "Push"
  | "Pull"
  | "Carry"
  | "Core"
  | "Accessory";

export interface WorkoutSet {
  setNumber: number;
  targetReps: number;
  targetWeight: number;
  percentOf1RM: number;
  completed: boolean;
  actualReps?: number;
  actualWeight?: number;
  rir?: number;
  barSpeed?: "slow" | "moderate" | "fast";
}

export interface WorkoutExercise {
  exercise: Exercise;
  sets: WorkoutSet[];
  restSeconds: number;
  notes?: string;
}

export interface Workout {
  id: string;
  name: string;
  day: string;
  focus: string;
  exercises: WorkoutExercise[];
  estimatedMinutes: number;
}

export interface StrengthRecord {
  date: string;
  weight: number;
}

export interface AnalyticsData {
  lift: string;
  current1RM: number;
  goal1RM: number;
  history: StrengthRecord[];
}

export interface VolumeData {
  muscle: string;
  sets: number;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  xp: number;
  progress: number;
  total: number;
  icon: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
}

export interface UserProfile {
  name: string;
  level: number;
  xp: number;
  xpToNext: number;
  goal: string;
  daysPerWeek: number;
  equipment: string[];
  streakDays: number;
  totalWorkouts: number;
  totalVolume: number;
  memberSince: string;
}

// ─── Exercise Library ────────────────────────────────────────────────────────

export const exercises: Exercise[] = [
  // ── Squat ────────────────────────────────────────────────────────────────────
  {
    id: "back-squat",
    name: "Back Squat",
    category: "Squat",
    muscles: ["Quads", "Glutes", "Core"],
    equipment: "Barbell",
    difficulty: 3,
    description: "King of lower body. Bar on traps, squat to depth.",
    tags: ["Strength"],
  },
  {
    id: "front-squat",
    name: "Front Squat",
    category: "Squat",
    muscles: ["Quads", "Core", "Upper Back"],
    equipment: "Barbell",
    difficulty: 4,
    description: "Upright torso. Quad dominant. Builds discipline.",
    tags: ["Strength"],
  },
  {
    id: "bulgarian-split-squat",
    name: "Bulgarian Split Squat",
    category: "Squat",
    muscles: ["Quads", "Glutes"],
    equipment: "Dumbbells",
    difficulty: 3,
    description: "Rear foot elevated. Unilateral misery.",
    tags: ["Strength", "Hypertrophy", "Home-Friendly"],
  },
  {
    id: "goblet-squat",
    name: "Goblet Squat",
    category: "Squat",
    muscles: ["Quads", "Glutes", "Core"],
    equipment: "Dumbbells",
    difficulty: 2,
    description: "Great for beginners or warm-ups. Teaches bracing.",
    tags: ["Warm-Up", "Hypertrophy", "Home-Friendly"],
  },
  {
    id: "leg-press",
    name: "Leg Press",
    category: "Squat",
    muscles: ["Quads", "Glutes"],
    equipment: "Cable Machine",
    difficulty: 2,
    description: "High reps, controlled tempo. No ego sled pushing.",
    tags: ["Hypertrophy"],
  },
  // ── Hinge ────────────────────────────────────────────────────────────────────
  {
    id: "deadlift",
    name: "Conventional Deadlift",
    category: "Hinge",
    muscles: ["Hamstrings", "Glutes", "Back", "Traps"],
    equipment: "Barbell",
    difficulty: 4,
    description: "Full-body pull. Grip it and rip it.",
    tags: ["Strength"],
  },
  {
    id: "rdl",
    name: "Romanian Deadlift",
    category: "Hinge",
    muscles: ["Hamstrings", "Glutes"],
    equipment: "Barbell",
    difficulty: 3,
    description: "Stretch, tension, discipline.",
    tags: ["Strength", "Hypertrophy"],
  },
  {
    id: "hip-thrust",
    name: "Hip Thrust",
    category: "Hinge",
    muscles: ["Glutes", "Hamstrings"],
    equipment: "Barbell",
    difficulty: 2,
    description: "Drive hips to sky.",
    tags: ["Hypertrophy"],
  },
  {
    id: "kettlebell-swing",
    name: "Kettlebell Swing",
    category: "Hinge",
    muscles: ["Glutes", "Hamstrings", "Core"],
    equipment: "Kettlebell",
    difficulty: 2,
    description: "Explosive hinge. Don't squat it.",
    tags: ["Warm-Up", "Finisher", "Home-Friendly"],
  },
  {
    id: "good-morning",
    name: "Good Morning",
    category: "Hinge",
    muscles: ["Hamstrings", "Glutes", "Spinal Erectors"],
    equipment: "Barbell",
    difficulty: 3,
    description: "Light weight, perfect form. Posterior chain builder.",
    tags: ["Strength"],
  },
  // ── Push ─────────────────────────────────────────────────────────────────────
  {
    id: "bench-press",
    name: "Bench Press",
    category: "Push",
    muscles: ["Chest", "Triceps", "Front Delts"],
    equipment: "Barbell",
    difficulty: 3,
    description: "Arch, leg drive, press.",
    tags: ["Strength"],
  },
  {
    id: "overhead-press",
    name: "Overhead Press",
    category: "Push",
    muscles: ["Shoulders", "Triceps", "Core"],
    equipment: "Barbell",
    difficulty: 3,
    description: "Strict. No hip cheating.",
    tags: ["Strength"],
  },
  {
    id: "incline-db-press",
    name: "Incline DB Press",
    category: "Push",
    muscles: ["Upper Chest", "Front Delts", "Triceps"],
    equipment: "Dumbbells",
    difficulty: 2,
    description: "30-45 degree incline.",
    tags: ["Hypertrophy", "Home-Friendly"],
  },
  {
    id: "dips",
    name: "Dips",
    category: "Push",
    muscles: ["Chest", "Triceps", "Front Delts"],
    equipment: "Pull-Up Bar",
    difficulty: 3,
    description: "Chest-focused lean. Shoulder-friendly depth.",
    tags: ["Strength", "Home-Friendly"],
  },
  {
    id: "push-ups",
    name: "Push-Ups",
    category: "Push",
    muscles: ["Chest", "Triceps", "Core"],
    equipment: "None",
    difficulty: 1,
    description: "High-rep finisher.",
    tags: ["Warm-Up", "Finisher", "Home-Friendly"],
  },
  // ── Pull ─────────────────────────────────────────────────────────────────────
  {
    id: "barbell-row",
    name: "Barbell Row",
    category: "Pull",
    muscles: ["Lats", "Rhomboids", "Biceps"],
    equipment: "Barbell",
    difficulty: 3,
    description: "Row to hip.",
    tags: ["Strength"],
  },
  {
    id: "pull-up",
    name: "Pull-Up",
    category: "Pull",
    muscles: ["Lats", "Biceps", "Rear Delts"],
    equipment: "Pull-Up Bar",
    difficulty: 3,
    description: "Dead hang to chin.",
    tags: ["Strength", "Home-Friendly"],
  },
  {
    id: "cable-row",
    name: "Seated Cable Row",
    category: "Pull",
    muscles: ["Lats", "Rhomboids", "Biceps"],
    equipment: "Cable Machine",
    difficulty: 2,
    description: "Constant tension.",
    tags: ["Hypertrophy"],
  },
  {
    id: "lat-pulldown",
    name: "Lat Pulldown",
    category: "Pull",
    muscles: ["Lats", "Biceps"],
    equipment: "Cable Machine",
    difficulty: 2,
    description: "Great for beginners or high-rep work.",
    tags: ["Hypertrophy"],
  },
  {
    id: "chest-supported-row",
    name: "Chest-Supported Row",
    category: "Pull",
    muscles: ["Lats", "Rhomboids", "Biceps"],
    equipment: "Dumbbells",
    difficulty: 2,
    description: "Zero cheating. Pure back.",
    tags: ["Hypertrophy", "Home-Friendly"],
  },
  // ── Carry ────────────────────────────────────────────────────────────────────
  {
    id: "farmers-carry",
    name: "Farmer's Carry",
    category: "Carry",
    muscles: ["Traps", "Forearms", "Core"],
    equipment: "Dumbbells",
    difficulty: 2,
    description: "Walk heavy.",
    tags: ["Finisher", "Home-Friendly"],
  },
  {
    id: "suitcase-carry",
    name: "Suitcase Carry",
    category: "Carry",
    muscles: ["Obliques", "Forearms", "Core"],
    equipment: "Dumbbells",
    difficulty: 2,
    description: "Anti-lateral-flexion king.",
    tags: ["Finisher", "Home-Friendly"],
  },
  {
    id: "yoke-carry",
    name: "Yoke Carry",
    category: "Carry",
    muscles: ["Traps", "Core", "Quads"],
    equipment: "Barbell",
    difficulty: 4,
    description: "Peak Anatoly energy.",
    tags: ["Strength", "Finisher"],
  },
  // ── Core ─────────────────────────────────────────────────────────────────────
  {
    id: "hanging-leg-raise",
    name: "Hanging Leg Raise",
    category: "Core",
    muscles: ["Abs", "Hip Flexors"],
    equipment: "Pull-Up Bar",
    difficulty: 3,
    description: "No swinging.",
    tags: ["Strength"],
  },
  {
    id: "plank",
    name: "Plank",
    category: "Core",
    muscles: ["Abs", "Obliques", "Core"],
    equipment: "None",
    difficulty: 1,
    description: "Simple. Effective.",
    tags: ["Warm-Up", "Home-Friendly"],
  },
  {
    id: "cable-woodchop",
    name: "Cable Woodchop",
    category: "Core",
    muscles: ["Obliques", "Core"],
    equipment: "Cable Machine",
    difficulty: 2,
    description: "Rotational strength.",
    tags: ["Hypertrophy"],
  },
  // ── Accessory ────────────────────────────────────────────────────────────────
  {
    id: "face-pull",
    name: "Face Pull",
    category: "Accessory",
    muscles: ["Rear Delts", "Rotator Cuff"],
    equipment: "Cable Machine",
    difficulty: 1,
    description: "Shoulder health.",
    tags: ["Hypertrophy", "Warm-Up"],
  },
  {
    id: "lateral-raise",
    name: "Lateral Raise",
    category: "Accessory",
    muscles: ["Side Delts"],
    equipment: "Dumbbells",
    difficulty: 1,
    description: "Light weight, high reps.",
    tags: ["Hypertrophy", "Home-Friendly"],
  },
  {
    id: "hammer-curl",
    name: "Hammer Curl",
    category: "Accessory",
    muscles: ["Biceps", "Forearms"],
    equipment: "Dumbbells",
    difficulty: 1,
    description: "Thick arms.",
    tags: ["Hypertrophy", "Home-Friendly"],
  },
  {
    id: "tricep-rope-pushdown",
    name: "Tricep Rope Pushdown",
    category: "Accessory",
    muscles: ["Triceps"],
    equipment: "Cable Machine",
    difficulty: 1,
    description: "Lockout strength.",
    tags: ["Hypertrophy"],
  },
];

// ─── Today's Workout ─────────────────────────────────────────────────────────

export const todaysWorkout: Workout = {
  id: "workout-1",
  name: "Upper Power",
  day: "Day A",
  focus: "Chest & Back",
  estimatedMinutes: 65,
  exercises: [
    {
      exercise: exercises.find((e) => e.id === "bench-press")!,
      sets: [
        { setNumber: 1, targetReps: 5, targetWeight: 185, percentOf1RM: 75, completed: false },
        { setNumber: 2, targetReps: 5, targetWeight: 195, percentOf1RM: 79, completed: false },
        { setNumber: 3, targetReps: 5, targetWeight: 205, percentOf1RM: 83, completed: false },
        { setNumber: 4, targetReps: 3, targetWeight: 215, percentOf1RM: 87, completed: false },
      ],
      restSeconds: 180,
      notes: "Bar speed cue: explosive on concentric",
    },
    {
      exercise: exercises.find((e) => e.id === "barbell-row")!,
      sets: [
        { setNumber: 1, targetReps: 8, targetWeight: 155, percentOf1RM: 70, completed: false },
        { setNumber: 2, targetReps: 8, targetWeight: 165, percentOf1RM: 75, completed: false },
        { setNumber: 3, targetReps: 8, targetWeight: 165, percentOf1RM: 75, completed: false },
      ],
      restSeconds: 120,
    },
    {
      exercise: exercises.find((e) => e.id === "overhead-press")!,
      sets: [
        { setNumber: 1, targetReps: 8, targetWeight: 95, percentOf1RM: 65, completed: false },
        { setNumber: 2, targetReps: 8, targetWeight: 105, percentOf1RM: 72, completed: false },
        { setNumber: 3, targetReps: 6, targetWeight: 115, percentOf1RM: 79, completed: false },
      ],
      restSeconds: 120,
    },
    {
      exercise: exercises.find((e) => e.id === "incline-db-press")!,
      sets: [
        { setNumber: 1, targetReps: 12, targetWeight: 50, percentOf1RM: 60, completed: false },
        { setNumber: 2, targetReps: 12, targetWeight: 55, percentOf1RM: 65, completed: false },
        { setNumber: 3, targetReps: 10, targetWeight: 55, percentOf1RM: 65, completed: false },
      ],
      restSeconds: 90,
    },
    {
      exercise: exercises.find((e) => e.id === "face-pull")!,
      sets: [
        { setNumber: 1, targetReps: 15, targetWeight: 30, percentOf1RM: 0, completed: false },
        { setNumber: 2, targetReps: 15, targetWeight: 30, percentOf1RM: 0, completed: false },
        { setNumber: 3, targetReps: 15, targetWeight: 30, percentOf1RM: 0, completed: false },
      ],
      restSeconds: 60,
    },
  ],
};

// ─── Analytics Data ──────────────────────────────────────────────────────────

export const analyticsData: AnalyticsData[] = [
  {
    lift: "Bench Press",
    current1RM: 245,
    goal1RM: 275,
    history: [
      { date: "Oct", weight: 205 },
      { date: "Nov", weight: 215 },
      { date: "Dec", weight: 225 },
      { date: "Jan", weight: 230 },
      { date: "Feb", weight: 240 },
      { date: "Mar", weight: 245 },
    ],
  },
  {
    lift: "Back Squat",
    current1RM: 365,
    goal1RM: 405,
    history: [
      { date: "Oct", weight: 315 },
      { date: "Nov", weight: 325 },
      { date: "Dec", weight: 340 },
      { date: "Jan", weight: 350 },
      { date: "Feb", weight: 355 },
      { date: "Mar", weight: 365 },
    ],
  },
  {
    lift: "Deadlift",
    current1RM: 425,
    goal1RM: 475,
    history: [
      { date: "Oct", weight: 385 },
      { date: "Nov", weight: 395 },
      { date: "Dec", weight: 405 },
      { date: "Jan", weight: 410 },
      { date: "Feb", weight: 420 },
      { date: "Mar", weight: 425 },
    ],
  },
  {
    lift: "Overhead Press",
    current1RM: 155,
    goal1RM: 185,
    history: [
      { date: "Oct", weight: 130 },
      { date: "Nov", weight: 135 },
      { date: "Dec", weight: 140 },
      { date: "Jan", weight: 145 },
      { date: "Feb", weight: 150 },
      { date: "Mar", weight: 155 },
    ],
  },
];

export const volumeData: VolumeData[] = [
  { muscle: "Chest", sets: 16 },
  { muscle: "Back", sets: 18 },
  { muscle: "Shoulders", sets: 12 },
  { muscle: "Quads", sets: 14 },
  { muscle: "Hamstrings", sets: 10 },
  { muscle: "Arms", sets: 8 },
  { muscle: "Core", sets: 6 },
];

export const balanceData = [
  { axis: "Push", value: 85 },
  { axis: "Pull", value: 90 },
  { axis: "Squat", value: 80 },
  { axis: "Hinge", value: 88 },
  { axis: "Carry", value: 60 },
  { axis: "Core", value: 70 },
];

// ─── Missions ────────────────────────────────────────────────────────────────

export const missions: Mission[] = [
  {
    id: "m1",
    title: "Clean the Squat Rack",
    description: "Complete 5 squat sessions this week",
    xp: 150,
    progress: 3,
    total: 5,
    icon: "🧹",
  },
  {
    id: "m2",
    title: "Mop the Floor",
    description: "Log 10,000 lbs total volume today",
    xp: 100,
    progress: 7200,
    total: 10000,
    icon: "🪣",
  },
  {
    id: "m3",
    title: "Polish the Mirrors",
    description: "Hit a new PR on any lift",
    xp: 250,
    progress: 0,
    total: 1,
    icon: "🪞",
  },
];

// ─── Badges ──────────────────────────────────────────────────────────────────

export const badges: Badge[] = [
  { id: "b1", name: "First Sweep", description: "Complete your first workout", icon: "🧹", unlocked: true, progress: 100 },
  { id: "b2", name: "Floor Manager", description: "Complete 10 workouts", icon: "🔑", unlocked: true, progress: 100 },
  { id: "b3", name: "Head Janitor", description: "Complete 50 workouts", icon: "👔", unlocked: false, progress: 64 },
  { id: "b4", name: "Two Plate Club", description: "Bench 225 lbs", icon: "🏋️", unlocked: true, progress: 100 },
  { id: "b5", name: "Three Plate Club", description: "Squat 315 lbs", icon: "💪", unlocked: true, progress: 100 },
  { id: "b6", name: "Four Plate Club", description: "Deadlift 405 lbs", icon: "🔥", unlocked: true, progress: 100 },
  { id: "b7", name: "Iron Janitor", description: "1000 lb total (S/B/D)", icon: "⚡", unlocked: false, progress: 82 },
  { id: "b8", name: "Streak Machine", description: "Train 30 days straight", icon: "📅", unlocked: false, progress: 43 },
];

// ─── User Profile ────────────────────────────────────────────────────────────

export const userProfile: UserProfile = {
  name: "Comrade Lifter",
  level: 12,
  xp: 2840,
  xpToNext: 3500,
  goal: "PowerBuilding",
  daysPerWeek: 4,
  equipment: ["Barbell", "Dumbbells", "Cable Machine", "Pull-Up Bar"],
  streakDays: 13,
  totalWorkouts: 32,
  totalVolume: 485600,
  memberSince: "Oct 2025",
};

// ─── Janitor Quotes ──────────────────────────────────────────────────────────

export const janitorQuotes = [
  "Good job, comrade. Gym very clean now.",
  "Bar speed slow — add caffeine.",
  "Gym floor not clean itself. Let's begin.",
  "Balanced janitor is strong janitor.",
  "Listen to body. Gym still there tomorrow.",
  "Every rep is one more mop stroke.",
  "Strong like ox, clean like janitor.",
  "Rest now. Tomorrow we mop heavier.",
  "Pain is temporary. Clean gym is forever.",
  "You think this heavy? Try mopping stadium.",
];
