import { useMemo, useState } from 'react';
import useCourses from '../hooks/useCourses';
import { useEnrolments } from '../context/EnrolmentContext';
import CourseCard from '../components/features/CourseCard';
import CourseFilters from '../components/features/CourseFilters';
import Loader from '../components/ui/Loader';
import ErrorMessage from '../components/ui/ErrorMessage';
import EmptyState from '../components/ui/EmptyState';

const DEFAULT_FILTERS = { search: '', category: 'All', level: 'All', sort: 'title' };

export default function Courses() {
  const { courses, loading, error } = useCourses();
  const { isEnrolled } = useEnrolments();
  const [filters, setFilters] = useState(DEFAULT_FILTERS); // local state

  const categories = useMemo(
    () => [...new Set(courses.map((course) => course.category))].sort(),
    [courses]
  );

  // useMemo: only re-filter when the courses or filters actually change
  const visibleCourses = useMemo(() => {
    const term = filters.search.trim().toLowerCase();
    const result = courses.filter((course) => {
      const matchesSearch =
        !term ||
        course.title.toLowerCase().includes(term) ||
        course.description.toLowerCase().includes(term) ||
        course.category.toLowerCase().includes(term);
      const matchesCategory = filters.category === 'All' || course.category === filters.category;
      const matchesLevel = filters.level === 'All' || course.level === filters.level;
      return matchesSearch && matchesCategory && matchesLevel;
    });

    const sorters = {
      title: (a, b) => a.title.localeCompare(b.title),
      rating: (a, b) => b.rating - a.rating,
      duration: (a, b) => a.durationHours - b.durationHours,
    };
    return result.sort(sorters[filters.sort]);
  }, [courses, filters]);

  if (loading) return <Loader text="Loading courses…" />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section>
      <h1>All courses</h1>
      <CourseFilters
        filters={filters}
        categories={categories}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
      />

      <p className="result-count" aria-live="polite">
        Showing {visibleCourses.length} of {courses.length} courses
      </p>

      {visibleCourses.length === 0 ? (
        <EmptyState title="No courses found" message="Try a different search term or clear the filters.">
          <button className="btn" onClick={() => setFilters(DEFAULT_FILTERS)}>
            Clear filters
          </button>
        </EmptyState>
      ) : (
        <div className="grid">
          {visibleCourses.map((course) => (
            <CourseCard key={course.id} course={course} enrolled={isEnrolled(course.id)} />
          ))}
        </div>
      )}
    </section>
  );
}
