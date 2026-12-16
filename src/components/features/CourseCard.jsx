import { memo } from 'react';
import { Link } from 'react-router-dom';

// memo: the card only re-renders when its own props change,
// not every time the user types in the search box.
function CourseCard({ course, enrolled }) {
  return (
    <article className="card">
      <div className="card__tags">
        <span className="tag">{course.category}</span>
        <span className={`tag tag--${course.level.toLowerCase()}`}>{course.level}</span>
      </div>
      <h3 className="card__title">
        <Link to={`/courses/${course.id}`}>{course.title}</Link>
      </h3>
      <p className="card__desc">{course.description}</p>
      <ul className="card__meta" aria-label="Course details">
        <li>⏱ {course.durationHours} hrs</li>
        <li>📘 {course.lessons} lessons</li>
        <li>
          ★ <span className="sr-only">Rating</span>
          {course.rating}
        </li>
      </ul>
      {enrolled && <p className="card__enrolled">✓ Enrolled</p>}
    </article>
  );
}

export default memo(CourseCard);
