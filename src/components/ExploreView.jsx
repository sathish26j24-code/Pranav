import React, { useMemo, useState } from 'react';
import { Calendar, MapPin, MessageSquareHeart, Search } from 'lucide-react';
import { useHelpria } from '../context/HelpriaContext';
import { HELP_CATEGORIES, REQUEST_STATUSES } from '../data/seedData';

export function statusBadgeClass(status) {
  if (status === 'Pending') return 'badge-pending';
  if (status === 'Accepted') return 'badge-accepted';
  if (status === 'In Progress') return 'badge-progress';
  return 'badge-completed';
}

export default function ExploreView({ onSelectRequest, onlyMine = false }) {
  const { requests, currentUser } = useHelpria();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const locations = useMemo(
    () => ['All', ...Array.from(new Set(requests.map((r) => r.location)))],
    [requests]
  );

  const filtered = useMemo(() => {
    return requests.filter((r) => {
      if (onlyMine && r.requesterId !== currentUser?.id && r.acceptedVolunteerId !== currentUser?.id) {
        return false;
      }
      if (category !== 'All' && r.category !== category) return false;
      if (locationFilter !== 'All' && r.location !== locationFilter) return false;
      if (statusFilter !== 'All' && r.status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const match =
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.location.toLowerCase().includes(q) ||
          r.requesterName.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [requests, onlyMine, currentUser, category, locationFilter, statusFilter, search]);

  return (
    <div>
      <div className="filters-bar">
        <div style={{ position: 'relative' }}>
          <Search
            size={16}
            style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-light)' }}
          />
          <input
            className="input"
            style={{ paddingLeft: 36 }}
            placeholder="Search requests, neighborhoods, or people..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          {HELP_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          className="select"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        >
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc === 'All' ? 'All Locations' : loc}
            </option>
          ))}
        </select>
        <select
          className="select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          {REQUEST_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', padding: 40 }}>
          <p style={{ color: 'var(--text-muted)', fontWeight: 600 }}>
            No help requests match your current filters.
          </p>
        </div>
      ) : (
        <div className="cards-grid">
          {filtered.map((req) => (
            <div
              key={req.id}
              className={`request-card ${req.priority === 'Urgent' ? 'urgent' : ''}`}
              onClick={() => onSelectRequest(req.id)}
            >
              <div className="card-meta-row">
                <span className={`badge ${statusBadgeClass(req.status)}`}>{req.status}</span>
                <span className={`badge badge-${req.priority.toLowerCase()}`}>{req.priority}</span>
                <span className="badge badge-category">{req.category}</span>
              </div>

              <div className="card-title">{req.title}</div>
              <p className="card-desc">{req.description}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: '0.82rem', color: 'var(--text-light)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={14} /> {req.location}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Calendar size={14} /> Needed by: {req.requiredDate}
                </span>
              </div>

              <div className="card-footer">
                <span>By {req.requesterName}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--primary-dark)', fontWeight: 600 }}>
                  <MessageSquareHeart size={14} /> {req.offers.length} offer(s)
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
