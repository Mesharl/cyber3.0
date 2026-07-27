import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import { useAuth } from '../hooks/useAuth';
import './CourseDetail.css';

export default function CourseDetail() {
  const { slug } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/courses/${slug}`)
      .then(setData)
      .catch(() => setError('Course not found.'))
      .finally(() => setLoading(false));
  }, [slug]);

  const enroll = async () => {
    if (!user) { navigate('/register', { state: { from: `/courses/${slug}` } }); return; }
    setEnrolling(true);
    try {
      await api.post(`/courses/${slug}/enroll`, {});
      setData(d => ({ ...d, enrolled: true }));
    } catch (err) {
      setError(err.message);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <div className="page-loading"><div className="spinner"></div></div>;
  if (error && !data) return <div className="container section"><div className="alert alert-error">{error}</div></div>;

  const { course, modules, enrolled } = data;

  return (
    <div className="course-detail">
      <div className="course-hero">
        <div className="container">
          <div className="course-hero-content">
            <div style={{display:'flex', gap: 8, marginBottom: 16}}>
              <span className="badge badge-green">{course.is_free ? 'Free' : `KES ${course.price}`}</span>
              <span className="badge badge-gray">{course.level}</span>
              {course.category && <span className="badge badge-gray">{course.category}</span>}
            </div>
            <h1 className="course-detail-title">{course.title}</h1>
            <p className="course-detail-desc">{course.description}</p>
            {course.duration_hours && (
              <p className="course-detail-meta">
                <span className="text-mono text-gray">{course.duration_hours} hours</span> of structured content
              </p>
            )}
          </div>
          <div className="course-enroll-card">
            {enrolled ? (
              <div className="enrolled-state">
                <div className="badge badge-green" style={{marginBottom: 12}}>Enrolled</div>
                <p style={{color: 'var(--gray)', marginBottom: 20, fontSize: '0.9rem'}}>Continue from where you left off.</p>
                {modules?.[0]?.lessons?.[0] && (
                  <Link to={`/lessons/${modules[0].lessons[0].id}`} className="btn btn-green" style={{width:'100%', justifyContent:'center'}}>
                    Continue Learning
                  </Link>
                )}
              </div>
            ) : (
              <>
                <div className="enroll-price">{course.is_free ? 'Free' : `KES ${course.price}`}</div>
                {error && <div className="alert alert-error" style={{marginBottom: 12}}>{error}</div>}
                <button className="btn btn-primary" style={{width:'100%', justifyContent:'center', padding:'14px'}} onClick={enroll} disabled={enrolling}>
                  {enrolling ? <span className="spinner"></span> : (user ? 'Enroll Now' : 'Sign Up to Enroll')}
                </button>
                <p style={{fontSize:'0.78rem', color:'var(--gray)', textAlign:'center', marginTop: 12}}>No prerequisites required</p>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="container section-sm">
        {course.long_description && (
          <div className="course-about card" style={{marginBottom: 32}}>
            <h2 className="course-section-heading">About This Course</h2>
            <p style={{color:'var(--gray-light)', lineHeight: 1.8}}>{course.long_description}</p>
          </div>
        )}

        <h2 className="course-section-heading">Course Curriculum</h2>
        <div className="modules-list">
          {modules?.map((mod, mi) => (
            <div className="module-block" key={mod.id}>
              <div className="module-header">
                <span className="module-num text-mono text-gray">Module {mi + 1}</span>
                <h3 className="module-title">{mod.title}</h3>
                {mod.description && <p className="module-desc">{mod.description}</p>}
              </div>
              <div className="lessons-list">
                {mod.lessons?.map((lesson, li) => (
                  <div className="lesson-row" key={lesson.id}>
                    <span className="lesson-num text-mono text-gray">{String(li + 1).padStart(2,'0')}</span>
                    <span className="lesson-title">{lesson.title}</span>
                    <span className="lesson-duration text-mono text-gray">{lesson.duration_minutes}min</span>
                    {enrolled && (
                      <Link to={`/lessons/${lesson.id}`} className="btn btn-ghost" style={{padding:'6px 14px', fontSize:'0.8rem'}}>Open</Link>
                    )}
                  </div>
                ))}
                {enrolled && (
                  <div className="lesson-row" style={{borderColor:'var(--black-5)'}}>
                    <span className="lesson-num text-mono text-gray">Q</span>
                    <span className="lesson-title" style={{color:'var(--green-light)'}}>Module Knowledge Check (5 questions)</span>
                    <span className="lesson-duration text-mono text-gray">15min</span>
                    <Link to={`/quiz/${mod.id}`} className="btn btn-ghost" style={{padding:'6px 14px', fontSize:'0.8rem', color:'var(--green-light)'}}>Take Quiz</Link>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
