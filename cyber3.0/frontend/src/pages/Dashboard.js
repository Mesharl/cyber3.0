import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import { useAuth } from '../hooks/useAuth';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate('/login', { state: { from: '/dashboard' } }); return; }
    api.get('/dashboard')
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user, navigate]);

  if (loading) return <div className="page-loading"><div className="spinner"></div></div>;
  if (!data) return null;

  const { enrollments, stats, recentQuizAttempts, certificates } = data;

  return (
    <div className="dashboard section">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-greeting">Welcome back, {user.fullName?.split(' ')[0]}</h1>
            <p className="text-gray" style={{marginTop: 4}}>Your learning progress</p>
          </div>
          <Link to="/courses" className="btn btn-primary">Browse Courses</Link>
        </div>

        {/* Stats */}
        <div className="dash-stats">
          <div className="dash-stat">
            <div className="dash-stat-value">{stats.coursesEnrolled}</div>
            <div className="dash-stat-label">Courses Enrolled</div>
          </div>
          <div className="dash-stat">
            <div className="dash-stat-value">{stats.lessonsCompleted}</div>
            <div className="dash-stat-label">Lessons Completed</div>
          </div>
          <div className="dash-stat">
            <div className="dash-stat-value">{stats.certificatesEarned}</div>
            <div className="dash-stat-label">Certificates Earned</div>
          </div>
        </div>

        <div className="dashboard-grid">
          {/* Courses */}
          <div>
            <h2 className="dash-section-title">My Courses</h2>
            {enrollments.length === 0 ? (
              <div className="alert alert-info">
                You are not enrolled in any courses yet. <Link to="/courses" style={{color:'var(--red-light)'}}>Browse courses</Link>
              </div>
            ) : (
              <div className="dash-courses">
                {enrollments.map(e => (
                  <div className="dash-course-card card" key={e.id}>
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap: 12}}>
                      <h3 className="dash-course-title">{e.title}</h3>
                      {e.completed_at && <span className="badge badge-green">Complete</span>}
                    </div>
                    <div className="dash-progress-row">
                      <div className="progress-bar">
                        <div className="progress-fill" style={{width: `${e.progress}%`}}></div>
                      </div>
                      <span className="dash-progress-label">{e.progress}% ({e.lessonsCompleted}/{e.lessonsTotal} lessons)</span>
                    </div>
                    <Link to={`/courses/${e.slug}`} className="btn btn-secondary" style={{fontSize:'0.85rem', padding:'8px 16px'}}>
                      {e.progress > 0 ? 'Continue' : 'Start Course'}
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right column */}
          <div>
            {/* Certificates */}
            {certificates.length > 0 && (
              <div style={{marginBottom: 32}}>
                <h2 className="dash-section-title">Certificates</h2>
                {certificates.map(c => (
                  <div className="dash-cert-card card" key={c.certificate_id}>
                    <div className="badge badge-green" style={{marginBottom: 10}}>Verified Certificate</div>
                    <p className="dash-cert-title">{c.title}</p>
                    <p className="text-mono text-gray" style={{fontSize:'0.75rem', marginTop: 8}}>ID: {c.certificate_id}</p>
                    <p style={{fontSize:'0.8rem', color:'var(--gray)', marginTop: 4}}>
                      Issued {new Date(c.issued_at).toLocaleDateString('en-KE', {year:'numeric', month:'long', day:'numeric'})}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Recent Quiz Attempts */}
            {recentQuizAttempts.length > 0 && (
              <div>
                <h2 className="dash-section-title">Recent Quiz Attempts</h2>
                <div className="card" style={{padding: 0, overflow:'hidden'}}>
                  <table className="data-table">
                    <thead>
                      <tr><th>Score</th><th>Result</th><th>Date</th></tr>
                    </thead>
                    <tbody>
                      {recentQuizAttempts.map(a => (
                        <tr key={a.id}>
                          <td className="text-mono">{a.score}/{a.total}</td>
                          <td><span className={`badge ${a.passed ? 'badge-green' : 'badge-red'}`}>{a.passed ? 'Passed' : 'Failed'}</span></td>
                          <td style={{color:'var(--gray)', fontSize:'0.85rem'}}>{new Date(a.attempted_at).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
