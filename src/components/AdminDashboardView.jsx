import React from 'react';
import { Flag, Shield, Trash2, Users } from 'lucide-react';
import { useHelpria } from '../context/HelpriaContext';
import { statusBadgeClass } from './ExploreView';

export default function AdminDashboardView({ onSelectRequest }) {
  const {
    users,
    requests,
    currentUser,
    toggleUserRole,
    toggleUserStatus,
    dismissReports,
    deleteRequest
  } = useHelpria();

  const reportedRequests = requests.filter((r) => r.reports && r.reports.length > 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="stats-grid" style={{ marginBottom: 0 }}>
        <div className="stat-card">
          <div className="stat-header">
            <span>Total Members</span>
            <Users size={17} color="var(--primary)" />
          </div>
          <div className="stat-value">{users.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-header">
            <span>Total Requests</span>
            <Shield size={17} color="var(--info)" />
          </div>
          <div className="stat-value">{requests.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-header">
            <span>Reported Requests</span>
            <Flag size={17} color="var(--danger)" />
          </div>
          <div className="stat-value">{reportedRequests.length}</div>
        </div>
      </div>

      {/* Reported Requests Queue */}
      <div className="panel">
        <div className="panel-header">
          <h3 className="panel-title">
            <Flag size={18} color="var(--danger)" /> Reported & Flagged Requests
          </h3>
        </div>
        {reportedRequests.length === 0 ? (
          <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
            No reported requests pending review.
          </p>
        ) : (
          reportedRequests.map((req) => (
            <div key={req.id} className="offer-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <div>
                  <strong
                    style={{ cursor: 'pointer', textDecoration: 'underline' }}
                    onClick={() => onSelectRequest(req.id)}
                  >
                    {req.title}
                  </strong>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
                    Posted by {req.requesterName} · {req.reports.length} report(s)
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => dismissReports(req.id)}
                  >
                    Dismiss Flag
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteRequest(req.id)}
                  >
                    <Trash2 size={14} /> Remove Request
                  </button>
                </div>
              </div>
              <div style={{ marginTop: 8, fontSize: '0.84rem', color: 'var(--danger)' }}>
                Latest reason: “{req.reports[req.reports.length - 1].reason}” —{' '}
                {req.reports[req.reports.length - 1].reporterName}
              </div>
            </div>
          ))
        )}
      </div>

      {/* User Management */}
      <div className="panel">
        <div className="panel-header">
          <h3 className="panel-title">
            <Users size={18} color="var(--primary)" /> Community Members & Roles
          </h3>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Location</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{u.name}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-light)' }}>{u.email}</div>
                  </td>
                  <td>{u.location}</td>
                  <td>
                    <span className={`badge ${u.role === 'admin' ? 'badge-progress' : 'badge-low'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${u.status === 'active' ? 'badge-completed' : 'badge-urgent'}`}>
                      {u.status}
                    </span>
                  </td>
                  <td>
                    {u.id !== currentUser?.id ? (
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => toggleUserRole(u.id)}
                        >
                          {u.role === 'admin' ? 'Make Member' : 'Make Admin'}
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => toggleUserStatus(u.id)}
                        >
                          {u.status === 'active' ? 'Suspend' : 'Activate'}
                        </button>
                      </div>
                    ) : (
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>Current Admin</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* All Requests Management */}
      <div className="panel">
        <div className="panel-header">
          <h3 className="panel-title">All Platform Help Requests</h3>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Requester</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 600, cursor: 'pointer' }} onClick={() => onSelectRequest(r.id)}>
                    {r.title}
                  </td>
                  <td>{r.requesterName}</td>
                  <td>
                    <span className={`badge ${statusBadgeClass(r.status)}`}>{r.status}</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteRequest(r.id)}
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
