import { createContext, useContext, useEffect, useMemo, useState } from 'react';

// Shared state: which courses the user is enrolled in and their progress (0–100).
// Saved to localStorage so enrolments stay after a page refresh.
const EnrolmentContext = createContext(null);
const STORAGE_KEY = 'learnhub-enrolments';

function loadSaved() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

export function EnrolmentProvider({ children }) {
  // Shape: { [courseId]: progressPercent }
  const [enrolments, setEnrolments] = useState(loadSaved);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(enrolments));
    } catch {
      /* storage unavailable – ignore */
    }
  }, [enrolments]);

  // useMemo keeps the value object stable, avoiding unnecessary re-renders
  const value = useMemo(
    () => ({
      enrolments,
      isEnrolled: (id) => id in enrolments,
      enrol: (id) => setEnrolments((prev) => (id in prev ? prev : { ...prev, [id]: 0 })),
      unenrol: (id) =>
        setEnrolments((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        }),
      updateProgress: (id, progress) =>
        setEnrolments((prev) => ({ ...prev, [id]: Math.max(0, Math.min(100, progress)) })),
    }),
    [enrolments]
  );

  return <EnrolmentContext.Provider value={value}>{children}</EnrolmentContext.Provider>;
}

export function useEnrolments() {
  const context = useContext(EnrolmentContext);
  if (!context) throw new Error('useEnrolments must be used inside EnrolmentProvider');
  return context;
}
