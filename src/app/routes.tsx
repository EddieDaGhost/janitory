import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";

const WelcomeScreen = lazy(() => import("./screens/WelcomeScreen"));
const OnboardingScreen = lazy(() => import("./screens/OnboardingScreen"));
const DashboardScreen = lazy(() => import("./screens/DashboardScreen"));
const WorkoutScreen = lazy(() => import("./screens/WorkoutScreen"));
const ExerciseLibraryScreen = lazy(() => import("./screens/ExerciseLibraryScreen"));
const AnalyticsScreen = lazy(() => import("./screens/AnalyticsScreen"));
const RecoveryScreen = lazy(() => import("./screens/RecoveryScreen"));
const ProfileScreen = lazy(() => import("./screens/ProfileScreen"));
const ComponentShowcase = lazy(() => import("./screens/ComponentShowcase"));

function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)]">
      <div className="text-primary-500 text-sm font-semibold animate-pulse">
        Loading...
      </div>
    </div>
  );
}

function withSuspense(Component: React.ComponentType) {
  return (
    <Suspense fallback={<Loading />}>
      <Component />
    </Suspense>
  );
}

export const router = createBrowserRouter([
  { path: "/", element: withSuspense(WelcomeScreen) },
  { path: "/onboarding", element: withSuspense(OnboardingScreen) },
  { path: "/dashboard", element: withSuspense(DashboardScreen) },
  { path: "/workout", element: withSuspense(WorkoutScreen) },
  { path: "/exercises", element: withSuspense(ExerciseLibraryScreen) },
  { path: "/analytics", element: withSuspense(AnalyticsScreen) },
  { path: "/recovery", element: withSuspense(RecoveryScreen) },
  { path: "/profile", element: withSuspense(ProfileScreen) },
  { path: "/showcase", element: withSuspense(ComponentShowcase) },
]);
