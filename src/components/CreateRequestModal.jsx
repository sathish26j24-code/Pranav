import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { useHelpria } from '../context/HelpriaContext';
import { HELP_CATEGORIES, PRIORITY_LEVELS } from '../data/seedData';

export default function CreateRequestModal({ onClose }) {
  const { currentUser, createRequest } = useHelpria();
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: HELP_CATEGORIES[0],
    location: currentUser?.location || '',
    priority: 'Medium',
    requiredDate: new Date().toISOString().slice(0, 10),
    contactInfo: `${currentUser?.name || ''} · ${currentUser?.phone || currentUser?.email || ''}`
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim() || !form.location.trim()) return;
    createRequest(form);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Post a Help Request</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-light)' }}>
              Share what you need so local community volunteers can step in to help.
            </p>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Request Title *</label>
            <input
              className="input"
              placeholder="e.g., Need help carrying groceries from Central Market"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Detailed Description *</label>
            <textarea
              className="textarea"
              placeholder="Describe the assistance needed, timing, and any helpful details..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Help Category</label>
              <select
                className="select"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {HELP_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Priority Level</label>
              <select
                className="select"
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
              >
                {PRIORITY_LEVELS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Location / Neighborhood *</label>
              <input
                className="input"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="Oakwood District"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Required Assistance Date</label>
              <input
                className="input"
                type="date"
                value={form.requiredDate}
                onChange={(e) => setForm({ ...form, requiredDate: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Contact Information</label>
            <input
              className="input"
              value={form.contactInfo}
              onChange={(e) => setForm({ ...form, contactInfo: e.target.value })}
              placeholder="Phone or preferred contact method"
              required
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 18 }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Send size={16} /> Publish Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
