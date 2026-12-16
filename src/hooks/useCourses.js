import { useEffect, useState } from 'react';

// Simple in-memory cache so we only fetch the JSON once per session,
// even when several pages use this hook.
let cache = null;

// Loads course data asynchronously from the mock JSON file.
// Returns { courses, loading, error } so pages can show loading and error states.
export default function useCourses() {
  const [courses, setCourses] = useState(cache || []);
  const [loading, setLoading] = useState(!cache);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (cache) return undefined;
    let cancelled = false;

    async function load() {
      try {
        // Small delay to simulate a real API call so the loading state is visible
        await new Promise((resolve) => setTimeout(resolve, 600));
        const response = await fetch('/data/courses.json');
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        const data = await response.json();
        cache = data;
        if (!cancelled) setCourses(data);
      } catch (err) {
        if (!cancelled) setError(err.message || 'Could not load courses.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true; // avoid updating state after the component unmounts
    };
  }, []);

  return { courses, loading, error };
}
