import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Search } from "lucide-react";
import JCard from "../components/JCard";
import BottomNav from "../components/BottomNav";
import { exercises, type Category } from "../data/mockData";

const CATEGORIES: Category[] = [
  "Squat",
  "Hinge",
  "Push",
  "Pull",
  "Carry",
  "Core",
  "Accessory",
];

const CATEGORY_COLORS: Record<Category, string> = {
  Squat: "bg-blue-500/20 text-blue-400",
  Hinge: "bg-amber-500/20 text-amber-400",
  Push: "bg-red-500/20 text-red-400",
  Pull: "bg-green-500/20 text-green-400",
  Carry: "bg-purple-500/20 text-purple-400",
  Core: "bg-orange-500/20 text-orange-400",
  Accessory: "bg-teal-500/20 text-teal-400",
};

export default function ExerciseLibraryScreen() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<"All" | Category>("All");

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();
    return exercises.filter((ex) => {
      const matchesCategory =
        activeCategory === "All" || ex.category === activeCategory;
      const matchesSearch = !query || ex.name.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-dvh bg-bg px-4 pt-6 pb-24">
      {/* Header */}
      <motion.h1
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-2xl font-bold text-text mb-4"
      >
        Exercise Library
      </motion.h1>

      {/* Search bar */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.05 }}
        className="relative mb-4"
      >
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search exercises..."
          className="w-full h-10 pl-10 pr-4 rounded-lg bg-surface border border-border text-text placeholder:text-text-muted text-sm focus:outline-none focus:border-primary-500 transition-colors"
        />
      </motion.div>

      {/* Category filter pills */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="flex gap-2 overflow-x-auto pb-4 scrollbar-none -mx-4 px-4"
      >
        {(["All", ...CATEGORIES] as const).map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary-500 text-white"
                  : "bg-surface border border-border text-text-secondary hover:border-border-hover"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </motion.div>

      {/* Exercise cards grid */}
      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 text-text-muted"
        >
          <Search size={40} className="mb-3 opacity-40" />
          <p className="text-lg font-medium">No exercises found</p>
          <p className="text-sm text-text-muted mt-1">
            Try adjusting your search or filter
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((exercise, index) => (
            <motion.div
              key={exercise.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
            >
              <JCard className="p-4">
                {/* Name and category badge */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-text font-bold leading-snug">
                    {exercise.name}
                  </h3>
                  <span
                    className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-medium ${CATEGORY_COLORS[exercise.category]}`}
                  >
                    {exercise.category}
                  </span>
                </div>

                {/* Muscles */}
                <p className="text-sm text-text-secondary mb-1.5">
                  {exercise.muscles.join(" \u00B7 ")}
                </p>

                {/* Equipment tag */}
                <span className="inline-block px-2 py-0.5 rounded bg-muted text-xs text-text-muted font-medium mb-2">
                  {exercise.equipment}
                </span>

                {/* Difficulty dots */}
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i < exercise.difficulty
                          ? "bg-primary-500"
                          : "bg-border"
                      }`}
                    />
                  ))}
                  <span className="text-xs text-text-muted ml-1">
                    {exercise.difficulty}/5
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-text-secondary leading-relaxed">
                  {exercise.description}
                </p>

                {/* Form Cues */}
                {exercise.formCues && exercise.formCues.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-1.5">
                      Form Cues
                    </p>
                    <ul className="space-y-1">
                      {exercise.formCues.map((cue, i) => (
                        <li key={i} className="text-xs text-text-secondary leading-relaxed">
                          • {cue}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </JCard>
            </motion.div>
          ))}
        </div>
      )}

      <BottomNav />
    </div>
  );
}
