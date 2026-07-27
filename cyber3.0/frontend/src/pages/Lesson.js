import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import { useAuth } from '../hooks/useAuth';
import './Lesson.css';

export default function Lesson() {
  const { lessonId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    setLoading(true);
    api.get(`/lessons/${lessonId}`)
      .then(setData)
      .catch(() => navigate('/courses'))
      .finally(() => setLoading(false));
  }, [lessonId, navigate]);

  const markComplete = async () => {
    if (!user) { navigate('/login'); return; }
    setCompleting(true);
    try {
      const res = await api.post(`/lessons/${lessonId}/complete`, {});
      setData(d => ({ ...d, completed: true }));
      if (res.courseCompleted) {
        setResult({ certificateId: res.certificateId });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCompleting(false);
    }
  };

  if (loading) return <div className="page-loading"><div className="spinner"></div></div>;
  if (!data) return null;

  const { lesson, completed } = data;

  return (
    <div className="lesson-page">
      <div className="lesson-topbar">
        <div className="container">
          <Link to="/courses" className="btn btn-ghost" style={{padding:'8px 0', fontSize:'0.85rem'}}>
            Back to Courses
          </Link>
          <div className="lesson-topbar-right">
            {completed ? (
              <span className="badge badge-green">Completed</span>
            ) : user && (
              <button className="btn btn-green" onClick={markComplete} disabled={completing} style={{padding:'8px 20px'}}>
                {completing ? <span className="spinner"></span> : 'Mark Complete'}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="lesson-main container">
        <div className="lesson-content-wrap">
          <h1 className="lesson-title">{lesson.title}</h1>
          <div className="lesson-meta-row">
            <span className="text-mono text-gray" style={{fontSize:'0.8rem'}}>{lesson.duration_minutes} min read</span>
          </div>
          <div className="divider"></div>
          <div className="lesson-content" dangerouslySetInnerHTML={{ __html: lesson.content }} />

          {result && (
            <div className="course-complete-banner">
              <div className="badge badge-green" style={{marginBottom: 12}}>Course Complete</div>
              <h2>Congratulations!</h2>
              <p>You have completed the course and earned a certificate.</p>
              <p style={{marginTop: 8}}>
                Certificate ID: <span className="text-mono text-green">{result.certificateId}</span>
              </p>
              <Link to="/dashboard" className="btn btn-green" style={{marginTop: 20}}>Go to Dashboard</Link>
            </div>
          )}

          {!user && (
            <div className="lesson-signup-prompt">
              <p>Sign in to track your progress and earn a certificate.</p>
              <Link to="/login" className="btn btn-primary">Sign In</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
