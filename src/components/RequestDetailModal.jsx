import React, { useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  Flag,
  MapPin,
  Phone,
  Share2,
  UserCheck,
  X,
  XCircle
} from 'lucide-react';
import { useHelpria } from '../context/HelpriaContext';
import { statusBadgeClass } from './ExploreView';
import { shareHelpRequest } from '../utils/nativeBridge';

export default function RequestDetailModal({ requestId, onClose }) {
  const {
    requests,
    currentUser,
    submitOffer,
    respondToOffer,
    updateRequestStatus,
    reportRequest,
    notifyToast
  } = useHelpria();

  const request = requests.find((r) => r.id === requestId);
  const [offerMessage, setOfferMessage] = useState('');
  const [availability, setAvailability] = useState('');
  const [showReport, setShowReport] = useState(false);
  const [reportReason, setReportReason] = useState('');

  if (!request) return null;

  const isRequester = currentUser?.id === request.requesterId;
  const isAcceptedVolunteer = currentUser?.id === request.acceptedVolunteerId;
  const hasAlreadyOffered = request.offers.some((o) => o.volunteerId === currentUser?.id);

  const handleOffer = (e) => {
    e.preventDefault();
    if (!offerMessage.trim()) return;
    submitOffer(request.id, {
      message: offerMessage,
      availability: availability || 'Flexible'
    });
    setOfferMessage('');
    setAvailability('');
  };

  const handleReport = (e) => {
    e.preventDefault();
    if (!reportReason.trim()) return;
    reportRequest(request.id, reportReason);
    setReportReason('');
    setShowReport(false);
  };

  const handleShare = async () => {
    const res = await shareHelpRequest({
      title: `Helpria Request: ${request.title}`,
      text: `${request.description}\nLocation: ${request.location}\nNeeded by: ${request.requiredDate}`
    });
    if (res.shared && res.via === 'clipboard') {
      notifyToast('Request details copied to clipboard!');
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
              <span className={`badge ${statusBadgeClass(request.status)}`}>{request.status}</span>
              <span className={`badge badge-${request.priority.toLowerCase()}`}>
                {request.priority} Priority
              </span>
              <span className="badge badge-category">{request.category}</span>
            </div>
            <h2 style={{ fontSize: '1.28rem', fontWeight: 800 }}>{request.title}</h2>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="icon-btn" onClick={handleShare} title="Share Request">
              <Share2 size={17} />
            </button>
            <button className="icon-btn" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>
          </div>
        </div>

        <p style={{ color: 'var(--text-muted)', marginBottom: 16, fontSize: '0.95rem' }}>
          {request.description}
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 10,
            background: 'var(--surface-alt)',
            padding: 14,
            borderRadius: 12,
            border: '1px solid var(--border)',
            marginBottom: 18,
            fontSize: '0.84rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <MapPin size={15} color="var(--primary)" />
            <span>{request.location}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Calendar size={15} color="var(--primary)" />
            <span>Needed: {request.requiredDate}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Phone size={15} color="var(--primary)" />
            <span>{request.contactInfo}</span>
          </div>
        </div>

        {/* Status Tracking Actions */}
        {(isRequester || isAcceptedVolunteer) && request.status !== 'Completed' && (
          <div
            style={{
              background: 'var(--primary-soft)',
              padding: 14,
              borderRadius: 12,
              marginBottom: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10
            }}
          >
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--primary-dark)' }}>
              Request Tracking Controls
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {request.status === 'Accepted' && (
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => updateRequestStatus(request.id, 'In Progress')}
                >
                  Mark In Progress
                </button>
              )}
              {(request.status === 'Accepted' || request.status === 'In Progress') && (
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => updateRequestStatus(request.id, 'Completed')}
                >
                  <Check size={15} /> Mark Completed
                </button>
              )}
            </div>
          </div>
        )}

        {/* Volunteer & Respond Section */}
        <div style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 10 }}>
            Volunteer Offers ({request.offers.length})
          </h3>

          {request.offers.length === 0 ? (
            <p style={{ fontSize: '0.86rem', color: 'var(--text-light)', marginBottom: 12 }}>
              No volunteers have responded yet.
            </p>
          ) : (
            request.offers.map((offer) => (
              <div key={offer.id} className="offer-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div>
                    <strong>{offer.volunteerName}</strong>{' '}
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>
                      · {offer.volunteerLocation}
                    </span>
                  </div>
                  <span
                    className={`badge ${
                      offer.status === 'Accepted'
                        ? 'badge-completed'
                        : offer.status === 'Declined'
                        ? 'badge-urgent'
                        : 'badge-pending'
                    }`}
                  >
                    {offer.status}
                  </span>
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                  {offer.message}
                </p>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>
                  Availability: {offer.availability}
                </div>

                {isRequester && offer.status === 'Pending' && request.status === 'Pending' && (
                  <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => respondToOffer(request.id, offer.id, 'accept')}
                    >
                      <UserCheck size={14} /> Accept Offer
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => respondToOffer(request.id, offer.id, 'decline')}
                    >
                      <XCircle size={14} /> Decline
                    </button>
                  </div>
                )}
              </div>
            ))
          )}

          {!isRequester && request.status === 'Pending' && !hasAlreadyOffered && (
            <form
              onSubmit={handleOffer}
              style={{
                background: 'var(--surface-alt)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: 14,
                marginTop: 12
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 10 }}>
                Offer Your Assistance
              </div>
              <div className="form-group">
                <textarea
                  className="textarea"
                  style={{ minHeight: 70 }}
                  placeholder="Write a short message on how you can help..."
                  value={offerMessage}
                  onChange={(e) => setOfferMessage(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  className="input"
                  placeholder="Your availability (e.g., Today after 5 PM)"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                Send Volunteer Offer
              </button>
            </form>
          )}
        </div>

        {/* Request History */}
        <div style={{ marginBottom: 16 }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>
            <Clock size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Request History
          </h3>
          <div>
            {request.history.map((h) => (
              <div key={h.id} className="activity-item">
                <div className="activity-dot" />
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 700 }}>{h.action}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{h.detail}</div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-light)' }}>
                    {new Date(h.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Report button */}
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
          {!showReport ? (
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setShowReport(true)}
            >
              <Flag size={14} /> Report Inappropriate Request
            </button>
          ) : (
            <form onSubmit={handleReport} style={{ display: 'flex', gap: 8 }}>
              <input
                className="input"
                placeholder="Reason for reporting..."
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-danger btn-sm">
                Submit
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowReport(false)}
              >
                Cancel
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
