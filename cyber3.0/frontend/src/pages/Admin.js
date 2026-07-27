import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import { useAuth } from '../hooks/useAuth';
import './Admin.css';

const TABS = ['Overview', 'Users', 'Capstones', 'Audit Log'];

export default function Admin() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('Overview');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [capstones, setCapstones] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    if (user.role !== 'admin') { navigate('/dashboard'); return; }
    loadTab('Overview');
  }, [user, navigate]);

  const loadTab = async (t) => {
    setLoading(true);
    try {
      if (t === 'Overview') { const d = await api.get('/admin/stats'); setStats(d); }
      else if (t === 'Users') { const d = await api.get('/admin/users'); setUsers(d.users || []); }
      else if (t === 'Capstones') { const d = await api.get('/admin/capstones'); setCapstones(d.submissions || []); }
      else if (t === 'Audit Log') { const d = await api.get('/admin/audit-logs'); setAuditLogs(d.logs || []); }
    } catch(e) { console.error(e); }
    finally { setLoading(false); }
  };

  const switchTab = (t) => { setTab(t); loadTab(t); };

  const toggleActive = async (userId, isActive) => {
    await api.patch(`/admin/users/${userId}/active`, { isActive: !isActive });
    setUsers(us => us.map(u => u.id === userId ? { ...u, is_active: !isActive } : u));
  };

  const reviewCapstone = async (id) => {
    const feedback = window.prompt('Enter feedback (optional):') || '';
    await api.patch(`/admin/capstones/${id}`, { feedback, status: 'reviewed' });
    setCapstones(cs => cs.map(c => c.id === id ? { ...c, status: 'reviewed', feedback } : c));
  };

  return (
    <div className="admin-page section">
      <div className="container">
        <div className="admin-header">
          <div>
            <span className="section-eyebrow">Control Panel</span>
            <h1 className="section-title" style={{fontSize:'1.8rem'}}>Admin Dashboard</h1>
          </div>
        </div>

        <div className="admin-tabs">
          {TABS.map(t => (
            <button key={t} className={`admin-tab ${tab === t ? 'active' : ''}`} onClick={() => switchTab(t)}>{t}</button>
          ))}
        </div>

        {loading ? (
          <div className="page-loading" style={{minHeight:'40vh'}}><div className="spinner"></div></div>
        ) : (
          <>
            {tab === 'Overview' && stats && (
              <div className="admin-stats-grid">
                {[
                  { label: 'Total Users', value: stats.totalUsers },
                  { label: 'Total Enrollments', value: stats.totalEnrollments },
                  { label: 'Certificates Issued', value: stats.totalCertificates },
                  { label: 'Lessons Completed', value: stats.totalLessonCompletions },
                ].map(s => (
                  <div className="admin-stat card" key={s.label}>
                    <div className="admin-stat-value">{s.value?.toLocaleString()}</div>
                    <div className="admin-stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'Users' && (
              <div className="card" style={{padding: 0, overflow:'auto'}}>
                <table className="data-table">
                  <thead><tr><th>Name</th><th>Email</th><th>Organization</th><th>Role</th><th>Status</th><th>Joined</th><th>Action</th></tr></thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u.id}>
                        <td>{u.full_name}</td>
                        <td className="text-mono" style={{fontSize:'0.82rem'}}>{u.email}</td>
                        <td style={{color:'var(--gray)', fontSize:'0.85rem'}}>{u.organization || '-'}</td>
                        <td><span className={`badge ${u.role === 'admin' ? 'badge-red' : 'badge-gray'}`}>{u.role}</span></td>
                        <td><span className={`badge ${u.is_active ? 'badge-green' : 'badge-red'}`}>{u.is_active ? 'Active' : 'Inactive'}</span></td>
                        <td style={{color:'var(--gray)', fontSize:'0.82rem'}}>{new Date(u.created_at).toLocaleDateString()}</td>
                        <td>
                          {u.id !== user.id && (
                            <button className="btn btn-ghost" style={{fontSize:'0.8rem', padding:'4px 12px'}} onClick={() => toggleActive(u.id, u.is_active)}>
                              {u.is_active ? 'Deactivate' : 'Activate'}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'Capstones' && (
              <div className="card" style={{padding:0, overflow:'auto'}}>
                <table className="data-table">
                  <thead><tr><th>Learner</th><th>Module</th><th>Status</th><th>Submitted</th><th>Action</th></tr></thead>
                  <tbody>
                    {capstones.length === 0 ? (
                      <tr><td colSpan="5" style={{textAlign:'center', color:'var(--gray)'}}>No submissions yet.</td></tr>
                    ) : capstones.map(c => (
                      <tr key={c.id}>
                        <td><div>{c.full_name}</div><div className="text-mono" style={{fontSize:'0.78rem', color:'var(--gray)'}}>{c.email}</div></td>
                        <td style={{fontSize:'0.85rem'}}>{c.module_title}</td>
                        <td><span className={`badge ${c.status === 'reviewed' ? 'badge-green' : 'badge-gray'}`}>{c.status}</span></td>
                        <td style={{color:'var(--gray)', fontSize:'0.82rem'}}>{new Date(c.created_at).toLocaleDateString()}</td>
                        <td>
                          {c.status === 'submitted' && (
                            <button className="btn btn-ghost" style={{fontSize:'0.8rem', padding:'4px 12px', color:'var(--green-light)'}} onClick={() => reviewCapstone(c.id)}>
                              Review
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'Audit Log' && (
              <div className="card" style={{padding:0, overflow:'auto'}}>
                <table className="data-table">
                  <thead><tr><th>Action</th><th>User ID</th><th>IP Address</th><th>Timestamp</th></tr></thead>
                  <tbody>
                    {auditLogs.map(l => (
                      <tr key={l.id}>
                        <td className="text-mono" style={{fontSize:'0.85rem', color:'var(--red-light)'}}>{l.action}</td>
                        <td className="text-mono" style={{fontSize:'0.82rem'}}>{l.user_id || '-'}</td>
                        <td className="text-mono" style={{fontSize:'0.82rem', color:'var(--gray)'}}>{l.ip_address || '-'}</td>
                        <td style={{color:'var(--gray)', fontSize:'0.82rem'}}>{new Date(l.created_at).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
