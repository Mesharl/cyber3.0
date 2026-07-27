import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../utils/api';
import './PlatformPages.css';

export default function Catalog() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api.get('/courses').then((d) => setCourses(d.courses || [])).catch(() => {});
  }, []);

  return (
    <div className="page-shell section">
      <div className="container">
        <div className="page-intro">
          <span className="section-eyebrow">Course catalog</span>
          <h1 className="page-title">Course Catalog</h1>
          <p className="page-description">Explore structured learning paths designed for learners, instructors and organizations building cyber resilience.</p>
        </div>

        <div className="page-grid">
          {courses.length === 0 ? (
            <div className="page-card">
              <div className="page-card-label">Coming soon</div>
              <p className="page-description">Courses will appear here as soon as they are published.</p>
            </div>
          ) : (
            courses.map((course) => (
              <div className="page-card" key={course.id}>
                <div className="page-card-label">{course.level || 'Course'}</div>
                <h3>{course.title}</h3>
                <p className="page-description" style={{ marginBottom: 12 }}>{course.description}</p>
                <div className="course-card-footer">
                  {course.duration_hours && <span className="course-meta">{course.duration_hours} hours</span>}
                  <Link to={`/courses/${course.slug}`} className="btn btn-primary">View course</Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
