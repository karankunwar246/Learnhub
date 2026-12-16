import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import useCourses from '../hooks/useCourses';
import { useEnrolments } from '../context/EnrolmentContext';
import CourseCard from '../components/features/CourseCard';
import Loader from '../components/ui/Loader';
import ErrorMessage from '../components/ui/ErrorMessage';

export default function Home() {
  const { courses, loading, error } = useCourses();
  const { isEnrolled } = useEnrolments();

  // Top 3 highest-rated courses
  const featured = useMemo(
    () => [...courses].sort((a, b) => b.rating - a.rating).slice(0, 3),
    [courses]
  );

  return (
    <>
      <section className="hero">
        <h1>Learn new skills, at your own pace</h1>
        <p>Discover courses, enrol in a click and track your progress, all in one place.</p>
        <div className="hero__actions">
          <Link to="/courses" className="btn">
            Browse courses
          </Link>
          <Link to="/dashboard" className="btn btn--secondary">
            My dashboard
          </Link>
        </div>
      </section>

      <section className="stats" aria-label="Platform highlights">
        <div className="stat">
          <strong>{courses.length || '10'}+</strong>
          <span>Courses</span>
        </div>
        <div className="stat">
          <strong>7</strong>
          <span>Categories</span>
        </div>
        <div className="stat">
          <strong>100%</strong>
          <span>Self-paced</span>
        </div>
      </section>

      <section aria-labelledby="featured-heading">
        <div className="section-head">
          <h2 id="featured-heading">Featured courses</h2>
          <Link to="/courses">View all →</Link>
        </div>
        {loading && <Loader text="Loading featured courses…" />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && (
          <div className="grid">
            {featured.map((course) => (
              <CourseCard key={course.id} course={course} enrolled={isEnrolled(course.id)} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
