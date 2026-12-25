import React from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  HandHeart,
  Handshake,
  MapPin,
  PlusCircle
} from 'lucide-react';
import { useHelpria } from '../context/HelpriaContext';

export default function DashboardView({ onSelectRequest, onOpenCreate, onNavigate }) {
  const { requests, currentUser } = useHelpria();

  const stats = {
    total: requests.length,
    pending: requests.filter((r) => r.status === 'Pending').length,
    accepted: requests.filter((r) => r.status === 'Accepted').length,
    inProgress: requests.filter((r) => r.status === 'In Progress').length,
    completed: requests.filter((r) => r.status === 'Completed').length
  };

  const urgentRequests = requests.filter(
    (r) => (r.priority === 'Urgent' || r.priority === 'High') && r.status !== 'Completed'
  );

  const recentActivities = requests
    .flatMap((r) =>
      r.history.map((h) => ({
        ...h,
        requestId: r.id,
        requestTitle: r.title
      }))
    )
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 7);

  return (
    <div>
      <div
        className="panel"
        style={{
          marginBottom: 22,
          background: 'linear-gradient(120deg, #0d9488 0%, #0f766e 60%, #115e59 100%)',
          color: '#fff',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: 4 }}>
            Hello, {currentUser?.name.split(' ')[0]}! Ready to support your neighborhood?
          </h2>
          <p style={{ fontSize: '0.9rem', opacity: 0.92 }}>
            Helpria connects people who need help with people who are ready to help in{' '}
            <strong>{currentUser?.location || 'your community'}</strong>.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            className="btn"
            style={{ background: '#fff', color: '#0f766e' }}
            onClick={onOpenCreate}
          >
            <PlusCircle size={17} /> Post Help Request
          </button>
          <button
            className="btn"
            style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}
            onClick={() => onNavigate('explore')}
          >
            Explore Requests
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-header">
            <span>Total Requests</span>
            <div className="stat-icon" style={{ background: 'var(--primary-soft)', color: 'var(--primary-dark)' }}>
              <HandHeart size={18} />
            </div>
          </div>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-header">
            <span>Pending</span>
            <div className="stat-icon" style={{ background: 'var(--accent-soft)', color: '#b45309' }}>
              <Clock size={18} />
            </div>
          </div>
          <div className="stat-value">{stats.pending}</div>
        </div>
        <div className="stat-card">
          <div className="stat-header">
            <span>Accepted</span>
            <div className="stat-icon" style={{ background: 'var(--info-soft)', color: '#1d4ed8' }}>
              <Handshake size={18} />
            </div>
          </div>
          <div className="stat-value">{stats.accepted}</div>
        </div>
        <div className="stat-card">
          <div className="stat-header">
            <span>In Progress</span>
            <div className="stat-icon" style={{ background: 'var(--purple-soft)', color: '#6d28d9' }}>
              <Activity size={18} />
            </div>
          </div>
          <div className="stat-value">{stats.inProgress}</div>
        </div>
        <div className="stat-card">
          <div className="stat-header">
            <span>Completed</span>
            <div className="stat-icon" style={{ background: 'var(--success-soft)', color: '#15803d' }}>
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div className="stat-value">{stats.completed}</div>
        </div>
      </div>

      <div className="two-col">
        <div className="panel">
          <div className="panel-header">
            <h3 className="panel-title">
              <AlertTriangle size={18} color="var(--danger)" /> Urgent & High Priority Requests
            </h3>
            <button className="btn btn-secondary btn-sm" onClick={() => onNavigate('explore')}>
              View All
            </button>
          </div>

          {urgentRequests.length === 0 ? (
            <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
              No urgent requests pending right now. Great job, community!
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {urgentRequests.map((req) => (
                <div
                  key={req.id}
                  className={`request-card ${req.priority === 'Urgent' ? 'urgent' : ''}`}
                  style={{ boxShadow: 'none' }}
                  onClick={() => onSelectRequest(req.id)}
                >
                  <div className="card-meta-row">
                    <span className={`badge badge-${req.priority.toLowerCase()}`}>{req.priority}</span>
                    <span className="badge badge-category">{req.category}</span>
                    <span
                      className={`badge ${
                        req.status === 'Pending'
                          ? 'badge-pending'
                          : req.status === 'Accepted'
                          ? 'badge-accepted'
                          : 'badge-progress'
                      }`}
                    >
                      {req.status}
                    </span>
                  </div>
                  <div className="card-title">{req.title}</div>
                  <p className="card-desc">{req.description}</p>
                  <div className="card-footer">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <MapPin size={13} /> {req.location}
                    </span>
                    <span>{req.offers.length} volunteer offer(s)</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3 className="panel-title">
              <Activity size={18} color="var(--primary)" /> Recent Community Activity
            </h3>
          </div>
          <div>
            {recentActivities.map((item) => (
              <div
                key={item.id}
                className="activity-item"
                style={{ cursor: 'pointer' }}
                onClick={() => onSelectRequest(item.requestId)}
              >
                <div className="activity-dot" />
                <div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 700 }}>{item.action}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {item.detail} — <em>{item.requestTitle}</em>
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-light)', marginTop: 2 }}>
                    {new Date(item.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
