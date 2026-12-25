import React from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { useHelpria } from '../context/HelpriaContext';

export default function NotificationsView({ onSelectRequest }) {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useHelpria();

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">
          <Bell size={19} color="var(--primary)" /> Notifications
        </h2>
        {notifications.some((n) => !n.read) && (
          <button className="btn btn-secondary btn-sm" onClick={markAllNotificationsRead}>
            <CheckCheck size={15} /> Mark All Read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <p style={{ color: 'var(--text-light)', padding: '20px 0' }}>
          You have no notifications yet.
        </p>
      ) : (
        <div>
          {notifications.map((n) => (
            <div
              key={n.id}
              className="activity-item"
              style={{
                cursor: 'pointer',
                background: n.read ? 'transparent' : 'var(--primary-soft)',
                padding: '12px 14px',
                borderRadius: 10,
                marginBottom: 6
              }}
              onClick={() => {
                markNotificationRead(n.id);
                if (n.requestId) onSelectRequest(n.requestId);
              }}
            >
              <div
                className="activity-dot"
                style={{ background: n.read ? 'var(--border)' : 'var(--primary)' }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{n.title}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{n.message}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: 3 }}>
                  {new Date(n.createdAt).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
