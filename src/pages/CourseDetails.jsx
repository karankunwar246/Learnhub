import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import useCourses from '../hooks/useCourses';
import { useEnrolments } from '../context/EnrolmentContext';
import Loader from '../components/ui/Loader';
import ErrorMessage from '../components/ui/ErrorMessage';
import EmptyState from '../components/ui/EmptyState';
import Modal from '../components/ui/Modal';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, loading, error } = useCourses();
  const { isEnrolled, enrol, unenrol } = useEnrolments();
  const [modal, setModal] = useState(null); // 'enrol' | 'unenrol' | null
  const [message, setMessage] = useState('');

  const closeModal = useCallback(() => setModal(null), []);

  if (loading) return <Loader text="Loading course…" />;
  if (error) return <ErrorMessage message={error} />;

  const courseId = Number(id);
  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <EmptyState title="Course not found" message="This course doesn't exist or was removed.">
        <Link to="/courses" className="btn">
          Back to courses
        </Link>
      </EmptyState>
    );
  }

  const enrolled = isEnrolled(courseId);

  function confirm() {
    if (modal === 'enrol') {
      enrol(courseId);
      setMessage(`You're enrolled in "${course.title}". Track it on your dashboard.`);
    } else {
      unenrol(courseId);
      setMessage(`You've left "${course.title}".`);
    }
    setModal(null);
  }

  return (
    <article className="details">
      <button className="link-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="card__tags">
        <span className="tag">{course.category}</span>
        <span className={`tag tag--${course.level.toLowerCase()}`}>{course.level}</span>
      </div>
      <h1>{course.title}</h1>
      <p className="details__lead">{course.description}</p>

      <dl className="details__facts">
        <div>
          <dt>Instructor</dt>
          <dd>{course.instructor}</dd>
        </div>
        <div>
          <dt>Duration</dt>
          <dd>{course.durationHours} hours</dd>
        </div>
        <div>
          <dt>Lessons</dt>
          <dd>{course.lessons}</dd>
        </div>
        <div>
          <dt>Rating</dt>
          <dd>★ {course.rating} / 5</dd>
        </div>
      </dl>

      {message && (
        <p className="success" role="status">
          {message}
        </p>
      )}

      <div className="details__actions">
        {enrolled ? (
          <>
            <Link to="/dashboard" className="btn">
              Go to dashboard
            </Link>
            <button className="btn btn--danger" onClick={() => setModal('unenrol')}>
              Unenrol
            </button>
          </>
        ) : (
          <button className="btn" onClick={() => setModal('enrol')}>
            Enrol in this course
          </button>
        )}
      </div>

      <Modal
        isOpen={modal !== null}
        title={modal === 'enrol' ? 'Confirm enrolment' : 'Leave this course?'}
        onClose={closeModal}
        actions={
          <>
            <button className="btn btn--secondary" onClick={closeModal}>
              Cancel
            </button>
            <button className={`btn ${modal === 'unenrol' ? 'btn--danger' : ''}`} onClick={confirm}>
              {modal === 'enrol' ? 'Yes, enrol me' : 'Yes, unenrol'}
            </button>
          </>
        }
      >
        {modal === 'enrol' ? (
          <p>
            Enrol in <strong>{course.title}</strong>? It will appear on your dashboard so you can
            track progress.
          </p>
        ) : (
          <p>
            Your progress in <strong>{course.title}</strong> will be lost.
          </p>
        )}
      </Modal>
    </article>
  );
}
