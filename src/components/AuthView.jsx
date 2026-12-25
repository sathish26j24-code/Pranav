import React, { useState } from 'react';
import { HeartHandshake, ShieldCheck, UserPlus, LogIn } from 'lucide-react';
import { useHelpria } from '../context/HelpriaContext';
import { HELP_CATEGORIES } from '../data/seedData';

export default function AuthView() {
  const { login, quickLogin, register } = useHelpria();
  const [mode, setMode] = useState('login');
  const [error, setError] = useState('');

  const [email, setEmail] = useState('maya@helpria.local');
  const [password, setPassword] = useState('password123');

  const [regForm, setRegForm] = useState({
    name: '',
    email: '',
    password: '',
    location: '',
    phone: '',
    bio: '',
    skills: ['Groceries & Errands']
  });

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    const res = login(email, password);
    if (!res.ok) setError(res.error);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    if (!regForm.name || !regForm.email || !regForm.password || !regForm.location) {
      setError('Please fill in all required fields.');
      return;
    }
    const res = register(regForm);
    if (!res.ok) setError(res.error);
  };

  const toggleSkill = (cat) => {
    setRegForm((prev) => ({
      ...prev,
      skills: prev.skills.includes(cat)
        ? prev.skills.filter((s) => s !== cat)
        : [...prev.skills, cat]
    }));
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <div className="brand-logo">
            <HeartHandshake size={22} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Helpria</h1>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-light)' }}>
              Connecting people who need help with people ready to help
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
          <button
            type="button"
            className={`btn ${mode === 'login' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ flex: 1 }}
            onClick={() => {
              setMode('login');
              setError('');
            }}
          >
            <LogIn size={16} /> Sign In
          </button>
          <button
            type="button"
            className={`btn ${mode === 'register' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ flex: 1 }}
            onClick={() => {
              setMode('register');
              setError('');
            }}
          >
            <UserPlus size={16} /> Register
          </button>
        </div>

        {error && (
          <div
            style={{
              background: 'var(--danger-soft)',
              color: 'var(--danger)',
              padding: '10px 12px',
              borderRadius: 10,
              fontSize: '0.85rem',
              fontWeight: 600,
              marginBottom: 14
            }}
          >
            {error}
          </div>
        )}

        {mode === 'login' ? (
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                className="input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                className="input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Sign In to Helpria
            </button>

            <div
              style={{
                marginTop: 20,
                paddingTop: 16,
                borderTop: '1px solid var(--border)'
              }}
            >
              <p
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'var(--text-light)',
                  marginBottom: 10,
                  textTransform: 'uppercase'
                }}
              >
                Quick Demo Access
              </p>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => quickLogin('usr-1')}
                >
                  Community Member
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => quickLogin('usr-3')}
                >
                  <ShieldCheck size={15} /> Admin
                </button>
              </div>
            </div>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  className="input"
                  value={regForm.name}
                  onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                  placeholder="Alex Rivera"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Neighborhood *</label>
                <input
                  className="input"
                  value={regForm.location}
                  onChange={(e) => setRegForm({ ...regForm, location: e.target.value })}
                  placeholder="Oakwood District"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input
                  className="input"
                  type="email"
                  value={regForm.email}
                  onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                  placeholder="alex@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Password *</label>
                <input
                  className="input"
                  type="password"
                  value={regForm.password}
                  onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Phone / Contact</label>
              <input
                className="input"
                value={regForm.phone}
                onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                placeholder="+1 (555) 019-2834"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Ways I Can Help</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {HELP_CATEGORIES.slice(0, 6).map((cat) => {
                  const active = regForm.skills.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleSkill(cat)}
                      className={`badge ${active ? 'badge-category' : 'badge-low'}`}
                      style={{ border: 'none', cursor: 'pointer', padding: '5px 10px' }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Create Community Account
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
