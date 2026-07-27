import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import logo from '../assets/logo.png';
import './Auth.css';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ full_name: '', email: '', password: '', organization: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form.full_name, form.email, form.password, form.organization);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <img src={logo} alt="CyberEveryware" className="auth-logo" />
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-sub">Free access to all cybersecurity courses.</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={submit} noValidate>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" name="full_name" className="form-input" value={form.full_name} onChange={handle} required />
          </div>
          <div className="form-group" style={{marginTop: 16}}>
            <label className="form-label">Email Address</label>
            <input type="email" name="email" className="form-input" value={form.email} onChange={handle} required autoComplete="email" />
          </div>
          <div className="form-group" style={{marginTop: 16}}>
            <label className="form-label">Organization (optional)</label>
            <input type="text" name="organization" className="form-input" value={form.organization} onChange={handle} />
          </div>
          <div className="form-group" style={{marginTop: 16}}>
            <label className="form-label">Password</label>
            <input type="password" name="password" className="form-input" value={form.password} onChange={handle} required autoComplete="new-password" />
          </div>
          <p className="auth-privacy">By registering, you agree to our <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link>. Your data is processed in accordance with the Kenya Data Protection Act 2019.</p>
          <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
            {loading ? <span className="spinner"></span> : 'Create Account'}
          </button>
        </form>

        <p className="auth-link">Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
