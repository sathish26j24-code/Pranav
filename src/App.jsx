import React, { useState } from 'react';
import {
  Bell,
  Compass,
  HandHeart,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  ShieldCheck
} from 'lucide-react';
import { HelpriaProvider, useHelpria } from './context/HelpriaContext';
import AuthView from './components/AuthView';
import DashboardView from './components/DashboardView';
import ExploreView from './components/ExploreView';
import NotificationsView from './components/NotificationsView';
import AdminDashboardView from './components/AdminDashboardView';
import CreateRequestModal from './components/CreateRequestModal';
import RequestDetailModal from './components/RequestDetailModal';
import ProfileModal from './components/ProfileModal';

function HelpriaShell() {
  const { currentUser, unreadCount, logout, toast } = useHelpria();
  const [tab, setTab] = useState('dashboard');
  const [showCreate, setShowCreate] = useState(false);
  const [selectedRequestId, setSelectedRequestId] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  if (!currentUser) {
    return (
      <>
        <AuthView />
        {toast && <div className="toast">{toast}</div>}
      </>
    );
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'explore', label: 'Explore Requests', icon: Compass },
    { id: 'my-requests', label: 'My Activity', icon: HandHeart },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
    ...(currentUser.role === 'admin'
      ? [{ id: 'admin', label: 'Admin Panel', icon: ShieldCheck }]
      : [])
  ];

  const titles = {
    dashboard: ['Community Dashboard', 'Overview of local help requests and neighbor activity'],
    explore: ['Explore Help Requests', 'Find ways to support people in your community'],
    'my-requests': ['My Requests & Volunteering', 'Track requests you posted or volunteered for'],
    notifications: ['Notifications', 'Updates on volunteer offers and request progress'],
    admin: ['Admin Dashboard', 'Moderate requests, manage members, and monitor platform health']
  };

  const initials = currentUser.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">
            <HeartHandshake size={22} />
          </div>
          <div>
            <div className="brand-title">Helpria</div>
            <div className="brand-sub">Community Help Platform</div>
          </div>
        </div>

        <nav className="nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-btn ${tab === item.id ? 'active' : ''}`}
                onClick={() => setTab(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {item.badge > 0 && <span className="nav-badge">{item.badge}</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="user-chip" onClick={() => setShowProfile(true)}>
            <div className="avatar">{initials}</div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: '0.86rem', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {currentUser.name}
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-light)' }}>
                {currentUser.location}
              </div>
            </div>
          </div>
          <button className="nav-btn" onClick={logout} style={{ color: 'var(--danger)' }}>
            <LogOut size={17} /> Sign Out
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div>
            <h1 className="topbar-title">{titles[tab][0]}</h1>
            <p className="topbar-subtitle">{titles[tab][1]}</p>
          </div>
          <div className="topbar-actions">
            <button className="btn btn-primary btn-sm" onClick={() => setShowCreate(true)}>
              <PlusCircle size={16} /> New Request
            </button>
            <button
              className="icon-btn"
              onClick={() => setTab('notifications')}
              title="Notifications"
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: -4,
                    right: -4,
                    background: 'var(--danger)',
                    color: '#fff',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    padding: '1px 5px',
                    borderRadius: 999
                  }}
                >
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </header>

        <main className="content">
          {tab === 'dashboard' && (
            <DashboardView
              onSelectRequest={setSelectedRequestId}
              onOpenCreate={() => setShowCreate(true)}
              onNavigate={setTab}
            />
          )}
          {tab === 'explore' && <ExploreView onSelectRequest={setSelectedRequestId} />}
          {tab === 'my-requests' && (
            <ExploreView onSelectRequest={setSelectedRequestId} onlyMine />
          )}
          {tab === 'notifications' && (
            <NotificationsView onSelectRequest={setSelectedRequestId} />
          )}
          {tab === 'admin' && currentUser.role === 'admin' && (
            <AdminDashboardView onSelectRequest={setSelectedRequestId} />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`mobile-nav-btn ${tab === item.id ? 'active' : ''}`}
              onClick={() => setTab(item.id)}
            >
              <Icon size={19} />
              <span>{item.label.split(' ')[0]}</span>
              {item.badge > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 6,
                    background: 'var(--danger)',
                    color: '#fff',
                    fontSize: '0.62rem',
                    borderRadius: 999,
                    padding: '0 4px'
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {showCreate && <CreateRequestModal onClose={() => setShowCreate(false)} />}
      {selectedRequestId && (
        <RequestDetailModal
          requestId={selectedRequestId}
          onClose={() => setSelectedRequestId(null)}
        />
      )}
      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default function App() {
  return (
    <HelpriaProvider>
      <HelpriaShell />
    </HelpriaProvider>
  );
}
