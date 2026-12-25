import React, { useEffect, useState } from 'react';
import { Smartphone, X } from 'lucide-react';
import { useHelpria } from '../context/HelpriaContext';
import { HELP_CATEGORIES } from '../data/seedData';
import { getNativeDeviceInfo } from '../utils/nativeBridge';

export default function ProfileModal({ onClose }) {
  const { currentUser, requests, updateProfile } = useHelpria();
  const [form, setForm] = useState({
    name: currentUser?.name || '',
    location: currentUser?.location || '',
    phone: currentUser?.phone || '',
    bio: currentUser?.bio || '',
    skills: currentUser?.skills || []
  });
  const [deviceInfo, setDeviceInfo] = useState(null);

  useEffect(() => {
    getNativeDeviceInfo().then(setDeviceInfo);
  }, []);

  if (!currentUser) return null;

  const postedCount = requests.filter((r) => r.requesterId === currentUser.id).length;
  const helpedCount = requests.filter(
    (r) => r.acceptedVolunteerId === currentUser.id && r.status === 'Completed'
  ).length;

  const toggleSkill = (cat) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.includes(cat)
        ? prev.skills.filter((s) => s !== cat)
        : [...prev.skills, cat]
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(form);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>My Community Profile</h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-light)' }}>
              {currentUser.email} · Role: <strong>{currentUser.role.toUpperCase()}</strong>
            </p>
          </div>
          <button className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
          <div className="offer-card" style={{ flex: 1, marginBottom: 0 }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>Requests Posted</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{postedCount}</div>
          </div>
          <div className="offer-card" style={{ flex: 1, marginBottom: 0 }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>Helps Completed</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{helpedCount}</div>
          </div>
        </div>

        <form onSubmit={handleSave}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Name</label>
              <input
                className="input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Neighborhood</label>
              <input
                className="input"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input
              className="input"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Bio</label>
            <textarea
              className="textarea"
              style={{ minHeight: 70 }}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Volunteer Skills</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {HELP_CATEGORIES.map((cat) => {
                const active = form.skills.includes(cat);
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

          {deviceInfo && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.78rem',
                color: 'var(--text-light)',
                background: 'var(--surface-alt)',
                padding: '8px 12px',
                borderRadius: 10,
                marginBottom: 14
              }}
            >
              <Smartphone size={15} />
              <span>
                Runtime: {deviceInfo.platform} · {deviceInfo.model} (SDK {deviceInfo.sdkVersion})
              </span>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
