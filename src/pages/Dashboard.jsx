import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import useCourses from '../hooks/useCourses';
import { useEnrolments } from '../context/EnrolmentContext';
import Loader from '../components/ui/Loader';
import ErrorMessage from '../components/ui/ErrorMessage';
import EmptyState from '../components/ui/EmptyState';
import ProgressBar from '../components/ui/ProgressBar';

export default function Dashboard() {
  const { courses, loading, error } = useCourses();
  const { enrolments, updateProgress, unenrol } = useEnrolments();

  // Join enrolment state (shared) with course data (loaded)
  const myCourses = useMemo(
    () =>
      courses
        .filter((course) => course.id in enrolments)
        .map((course) => ({ ...course, progress: enrolments[course.id] })),
    [courses, enrolments]
  );

  const summary = useMemo(() => {
    const completed = myCourses.filter((c) => c.progress === 100).length;
    const average = myCourses.length
      ? Math.round(myCourses.reduce((sum, c) => sum + c.progress, 0) / myCourses.length)
      : 0;
    return { total: myCourses.length, completed, average };
  }, [myCourses]);

  if (loading) return <Loader text="Loading your dashboard…" />;
  if (error) return <ErrorMessage message={error} />;

  if (myCourses.length === 0) {
    return (
      <section>
        <h1>My dashboard</h1>
        <EmptyState
          title="No courses yet"
          message="You haven't enrolled in any courses. Find one you like to get started."
        >
          <Link to="/courses" className="btn">
            Browse courses
          </Link>
        </EmptyState>
      </section>
    );
  }

  return (
    <section>
      <h1>My dashboard</h1>

      <div className="stats" aria-label="Learning summary">
        <div className="stat">
          <strong>{summary.total}</strong>
          <span>Enrolled</span>
        </div>
        <div className="stat">
          <strong>{summary.completed}</strong>
          <span>Completed</span>
        </div>
        <div className="stat">
          <strong>{summary.average}%</strong>
          <span>Average progress</span>
        </div>
      </div>

      <ul className="enrolled-list">
        {myCourses.map((course) => (
          <li key={course.id} className="enrolled">
            <div className="enrolled__info">
              <h2>
                <Link to={`/courses/${course.id}`}>{course.title}</Link>
              </h2>
              <p>
                {course.category} · {course.lessons} lessons
                {course.progress === 100 && <span className="done"> · ✓ Completed</span>}
              </p>
              <ProgressBar value={course.progress} label={`${course.title} progress`} />
            </div>
            <div className="enrolled__actions">
              <button
                className="btn btn--small"
                onClick={() => updateProgress(course.id, course.progress + 10)}
                disabled={course.progress === 100}
                aria-label={`Add 10% progress to ${course.title}`}
              >
                +10%
              </button>
              <button
                className="btn btn--small btn--secondary"
                onClick={() => updateProgress(course.id, course.progress - 10)}
                disabled={course.progress === 0}
                aria-label={`Remove 10% progress from ${course.title}`}
              >
                −10%
              </button>
              <button
                className="btn btn--small btn--danger"
                onClick={() => unenrol(course.id)}
                aria-label={`Unenrol from ${course.title}`}
              >
                Unenrol
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
