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
  formCues?: string[];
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
    formCues: [
      "Set the bar across your upper traps (not neck). Feet shoulder-width, toes slightly out.",
      "Brace core, chest up, eyes forward. Descend by pushing hips back and bending knees until thighs are parallel (or below).",
      "Keep knees tracking over toes, back neutral (slight arch). Drive through heels to stand.",
      "Common fix: Don't let knees cave in or lower back round—brace hard and spread the floor with your feet.",
    ],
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
    formCues: [
      "Rack the bar on front delts/shoulders. Elbows high and forward (loose grip if wrists are tight).",
      "Feet shoulder-width, toes slightly out. Keep torso upright and chest proud.",
      "Descend with knees forward and out, until thighs parallel. Drive elbows up to prevent bar from rolling.",
      "Core tight the whole time. Stand by driving through mid-foot.",
    ],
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
    formCues: [
      "Rear foot top/laces on bench, front foot far enough forward so front shin is vertical at bottom.",
      "Hold dumbbells at sides. Keep torso upright or slight lean forward. Lower until front thigh is parallel and back knee nearly touches floor.",
      "Front knee tracks over toes. Push through front heel to rise. Hips stay square (no twisting).",
      "Control the descent for stability.",
    ],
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
    formCues: [
      "Hold dumbbell vertically at chest (elbows down, close to body). Feet slightly wider than shoulders, toes out ~30°.",
      "Brace core, chest up. Push hips back and knees out as you squat until hips drop below knees or thighs parallel.",
      "Keep torso upright. Drive through heels to stand tall and squeeze glutes at top.",
      "Great for learning vertical torso and knee tracking.",
    ],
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
    formCues: [
      "Feet shoulder-width on platform (mid or high for glutes/quads emphasis).",
      "Lower sled with control until knees ~90°. Push through heels/mid-foot to extend (don't lock knees hard).",
      "Keep lower back pressed into pad—avoid rounding.",
    ],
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
    formCues: [
      "Feet hip-width, bar over mid-foot (shins ~1 inch away). Grip just outside legs.",
      "Hinge hips back, slight knee bend, flat back, chest up, shoulders slightly over bar. Brace core.",
      "Drive floor away through heels, keep bar close to body. Extend hips and knees together at top (stand tall, no shrug).",
      "Lower with controlled hinge. Never round your back.",
    ],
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
    formCues: [
      "Start standing tall with bar at hips (soft knees). Hinge at hips, push glutes back while keeping bar close to thighs.",
      "Lower until you feel strong hamstring stretch (bar usually around mid-shin or when torso is ~parallel to floor). Keep back flat, slight knee bend.",
      "Drive hips forward to stand and squeeze glutes hard at top.",
      "Focus on hamstring stretch, not depth.",
    ],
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
    formCues: [
      "Two-hand grip, feet slightly wider than shoulders. Hinge hips back (soft knees, flat back) to load hamstrings.",
      "Explosively drive hips forward to stand tall, letting KB swing to chest/eye height via hip power (arms stay relaxed/straight).",
      "At top: squeeze glutes and brace core. Let KB swing back between legs with controlled hinge.",
      "It's a hinge, not a squat—power comes from hips, not arms.",
    ],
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
    formCues: [
      "Lie with eyes under bar. Grip slightly wider than shoulders. Feet planted, slight arch in lower back, scapulae retracted.",
      "Unrack and lower bar to mid-chest with control (elbows ~45° from body).",
      "Press up explosively, keeping bar path straight. Lock out with straight arms but don't hyperextend shoulders.",
      "Brace core and drive feet into floor for stability.",
    ],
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
    formCues: [
      "Stand with bar at shoulder height, grip slightly wider than shoulders, elbows forward/under bar.",
      "Brace core hard, squeeze glutes. Press bar straight overhead until arms lock out (head moves slightly back then forward).",
      "Lower with control to shoulders. Keep torso upright—no excessive lean back.",
    ],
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
    formCues: [
      "Set bench to 30–45° incline. Lie back, dumbbells at chest level, palms forward. Feet planted.",
      "Press dumbbells up until arms are straight (slight inward path at top). Lower slowly until upper arms are parallel to floor or slightly below.",
      "Keep scapulae retracted and core braced. Control the stretch at bottom. Avoid flaring elbows too wide.",
    ],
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
    formCues: [
      "Grip bars, jump or step up. Lean slightly forward, bend knees or cross ankles.",
      "Lower until shoulders are below elbows (or comfortable depth). Press up by straightening arms and squeezing chest/triceps.",
      "Keep core tight to avoid swinging.",
    ],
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
    formCues: [
      "Hands slightly wider than shoulders, body in straight plank (core tight, glutes squeezed).",
      "Lower chest to floor by bending elbows (~45° angle). Keep body rigid.",
      "Push through palms to full extension. Scale on knees if needed.",
    ],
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
    formCues: [
      "Hinge at hips (torso ~45°), slight knee bend. Grip just outside legs.",
      "Pull bar to lower chest/upper abs by driving elbows back. Squeeze shoulder blades.",
      "Keep back flat—no momentum or rounding. Lower with control.",
    ],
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
    formCues: [
      "Overhand grip slightly wider than shoulders. Hang with arms straight, core tight.",
      "Pull chest toward bar by driving elbows down and back. Chin over bar if possible.",
      "Lower with full control. Scale with bands or negatives if needed.",
    ],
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
    formCues: [
      "Wide overhand grip. Sit with thighs secured.",
      "Pull bar to upper chest by driving elbows down and back. Squeeze lats.",
      "Control the return—full stretch at top. Lean back slightly if needed but avoid momentum.",
    ],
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
    formCues: [
      "One knee and hand on bench (or lie on incline), opposite foot planted. Row dumbbell to hip by pulling elbow back.",
      "Keep back flat and torso stable. Squeeze shoulder blade at top.",
      "Use single or double KB variation. Focus on flat back and pulling elbow high.",
    ],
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
    formCues: [
      "Forearms on ground, body straight from head to heels. Squeeze glutes and core.",
      "Hold without sagging hips or arching back. Breathe steadily.",
    ],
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
    formCues: [
      "Rope attachment at face height. Pull toward face, elbows high, separating rope at end.",
      "Squeeze rear delts and upper back. Keep posture tall—external rotation at end.",
    ],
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
    formCues: [
      "Slight bend in elbows, raise arms out to sides until parallel to floor (lead with pinkies).",
      "Keep torso still—no momentum or shrugging. Lower slowly.",
    ],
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
    formCues: [
      "Stand tall, core braced, elbows pinned to sides. Curl weights to shoulders without swinging.",
      "Squeeze biceps at top. Lower slowly with control (eccentric emphasis).",
    ],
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
    formCues: [
      "Overhead or cable setup. Keep upper arms still and core tight.",
      "Extend arms straight (or lower behind head for overhead variation). Squeeze triceps fully at extension.",
      "Lower with control—full stretch at top.",
    ],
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

// ─── Completion Phrases ──────────────────────────────────────────────────────

export const completionPhrasesPositive = [
  "Strong work, comrade.\nGym cleaner now.\nKeep building.",
  "Good lift, comrade.\nWiped down and ready.\nKeep going.",
  "Well done, comrade.\nMachine clean, strength up.\nKeep lifting.",
  "Nice effort, comrade.\nGym thanks you.\nKeep building.",
  "Crushed it, comrade.\nCleaned up.\nProgress made. Keep going.",
  "Strong lift!\nEven the machine looks impressed.\nWiped down like a pro cleaner. Keep going.",
  "Heavy weights, comrade.\nGym cleaner than my conscience.\nNice work. Keep going.",
  "Crushed the set, comrade.\nMachine wiped. No evidence left.\nProfessional cleaner approved. Keep going.",
  "Nice one!\nI was about to grab the mop… but you beat me to it.\nGym cleaner, you stronger. Keep going.",
  "Well done, comrade.\nYou lifted heavy and left it cleaner.\nThat's how legends are built. Keep going.",
  "Strong work, comrade.\nThe gym is cleaner because of you.\nBuild strength, build discipline. Keep going.",
  "Excellent effort, comrade.\nYou got stronger today and left the gym cleaner.\nReal strength includes respect. Keep going.",
  "Nice lift, comrade.\nMachine wiped down, gym better now.\nConsistency wins. Keep going.",
];

export const completionPhrasesNegative = [
  "Not your strongest day, comrade.\nX% done.\nClean up what you used and try again tomorrow.",
  "Workout incomplete, comrade.\nX%.\nWipe down your machine and come back stronger.",
  "Only X% the work got done.\nGym still needs your full effort.\nClean up and reset for tomorrow.",
  "Low completion today.\nX%.\nWipe the equipment and build better habits.",
  "Session cut short, comrade.\nPush harder next time.\nDon't forget to clean up.",
  "Comrade… the weights are still waiting for you.\nX% done.\nAt least the machine is wiped down. Try again tomorrow.",
  "I almost grabbed the mop for you.\nX% of the workout.\nClean up and show up ready next time.",
  "Not quite Anatoly level today.\nX%.\nGym cleaned a little… but needs your full strength tomorrow.",
  "X% of the cleaning session, comrade.\nThe janitor in me is disappointed.\nWipe down and come back with full power.",
  "Workout only X% there.\nEven my broom works harder.\nClean up and lift better tomorrow.",
  "Today was X%, comrade.\nYou're capable of more.\nWipe the machines and build consistency next session.",
  "Incomplete workout, comrade.\nX% completed.\nClean up, recover, and return with stronger discipline.",
  "Not the full effort today.\nX%.\nReal strength starts with showing up completely — and cleaning up after. Try again tomorrow.",
  "Session fell short, comrade.\nX% done.\nThe gym is cleaner because of you, now make the lifts match. Keep improving.",
  "Low output today.\nX%.\nWipe down your station and come back ready to build like Anatoly.",
];
