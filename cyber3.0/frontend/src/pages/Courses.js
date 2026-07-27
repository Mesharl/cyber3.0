import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../utils/api';
import './Courses.css';

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/courses')
      .then(d => setCourses(d.courses || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="courses-page section">
      <div className="container">
        <div className="courses-page-header">
          <span className="section-eyebrow">Learning Catalogue</span>
          <h1 className="section-title">Cybersecurity Courses</h1>
          <p className="courses-page-desc">
            Professional cybersecurity training built for NGOs, civil society organizations, and non-profits operating across Africa.
          </p>
        </div>

        {loading ? (
          <div className="courses-loading"><div className="spinner"></div></div>
        ) : courses.length === 0 ? (
          <div className="alert alert-info">No courses available yet. Check back soon.</div>
        ) : (
          <div className="courses-list">
            {courses.map(course => (
              <div className="course-list-item" key={course.id}>
                <div className="course-list-meta">
                  <div style={{display:'flex', gap: 8, marginBottom: 12}}>
                    <span className="badge badge-green">{course.is_free ? 'Free' : `KES ${course.price}`}</span>
                    <span className="badge badge-gray">{course.level}</span>
                    {course.category && <span className="badge badge-gray">{course.category}</span>}
                  </div>
                  <h2 className="course-list-title">{course.title}</h2>
                  <p className="course-list-desc">{course.description}</p>
                  <div className="course-list-footer">
                    {course.duration_hours && (
                      <span className="course-meta-item">
                        <span className="text-mono">{course.duration_hours}</span> hours of content
                      </span>
                    )}
                    <Link to={`/courses/${course.slug}`} className="btn btn-primary">View Course</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
