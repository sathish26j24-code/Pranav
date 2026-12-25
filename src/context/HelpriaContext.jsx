import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_NOTIFICATIONS,
  INITIAL_REQUESTS,
  INITIAL_USERS
} from '../data/seedData';
import { showNativeToast } from '../utils/nativeBridge';

const STORAGE_KEY = 'helpria_platform_state_v1';

const HelpriaContext = createContext(null);

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.users && parsed.requests && parsed.notifications) {
        return parsed;
      }
    }
  } catch {
    // ignore storage parse errors
  }
  return {
    users: INITIAL_USERS,
    requests: INITIAL_REQUESTS,
    notifications: INITIAL_NOTIFICATIONS,
    currentUserId: null
  };
}

export function HelpriaProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const notifyToast = (message) => {
    setToast(message);
    showNativeToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId) || null,
    [state.users, state.currentUserId]
  );

  const userNotifications = useMemo(
    () =>
      state.notifications
        .filter((n) => n.userId === currentUser?.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [state.notifications, currentUser]
  );

  const unreadCount = useMemo(
    () => userNotifications.filter((n) => !n.read).length,
    [userNotifications]
  );

  const addNotification = (prev, { userId, title, message, requestId = null }) => [
    {
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      userId,
      title,
      message,
      requestId,
      read: false,
      createdAt: new Date().toISOString()
    },
    ...prev
  ];

  // Auth
  const login = (email, password) => {
    const user = state.users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!user) {
      return { ok: false, error: 'Invalid email or password.' };
    }
    if (user.status === 'suspended') {
      return { ok: false, error: 'This account has been suspended by an administrator.' };
    }
    setState((prev) => ({ ...prev, currentUserId: user.id }));
    notifyToast(`Welcome back, ${user.name}!`);
    return { ok: true };
  };

  const quickLogin = (userId) => {
    const user = state.users.find((u) => u.id === userId);
    if (!user) return;
    setState((prev) => ({ ...prev, currentUserId: user.id }));
    notifyToast(`Signed in as ${user.name}`);
  };

  const register = ({ name, email, password, location, phone, bio, skills }) => {
    const exists = state.users.some(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (exists) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const newUser = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role: 'member',
      location: location.trim(),
      phone: phone.trim(),
      bio: bio.trim(),
      skills,
      status: 'active',
      joinedAt: new Date().toISOString()
    };
    setState((prev) => ({
      ...prev,
      users: [...prev.users, newUser],
      currentUserId: newUser.id
    }));
    notifyToast(`Account created! Welcome to Helpria, ${newUser.name}.`);
    return { ok: true };
  };

  const logout = () => {
    setState((prev) => ({ ...prev, currentUserId: null }));
    notifyToast('Signed out.');
  };

  const updateProfile = (updates) => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u))
    }));
    notifyToast('Profile updated.');
  };

  // Requests
  const createRequest = (data) => {
    if (!currentUser) return null;
    const now = new Date().toISOString();
    const newReq = {
      id: `req-${Date.now()}`,
      ...data,
      status: 'Pending',
      requesterId: currentUser.id,
      requesterName: currentUser.name,
      acceptedVolunteerId: null,
      acceptedVolunteerName: null,
      createdAt: now,
      offers: [],
      history: [
        {
          id: `hist-${Date.now()}`,
          action: 'Request Created',
          detail: `${currentUser.name} posted this ${data.priority} priority request.`,
          actorName: currentUser.name,
          timestamp: now
        }
      ],
      reports: []
    };
    setState((prev) => ({
      ...prev,
      requests: [newReq, ...prev.requests]
    }));
    notifyToast('Help request published to your community!');
    return newReq;
  };

  const submitOffer = (requestId, { message, availability }) => {
    if (!currentUser) return;
    const now = new Date().toISOString();
    setState((prev) => {
      const target = prev.requests.find((r) => r.id === requestId);
      if (!target) return prev;
      const offer = {
        id: `off-${Date.now()}`,
        volunteerId: currentUser.id,
        volunteerName: currentUser.name,
        volunteerLocation: currentUser.location,
        volunteerSkills: currentUser.skills || [],
        message: message.trim(),
        availability: availability.trim(),
        status: 'Pending',
        createdAt: now
      };
      const updatedRequests = prev.requests.map((r) =>
        r.id === requestId
          ? {
              ...r,
              offers: [...r.offers, offer],
              history: [
                ...r.history,
                {
                  id: `hist-${Date.now()}`,
                  action: 'Volunteer Offer Received',
                  detail: `${currentUser.name} offered to help.`,
                  actorName: currentUser.name,
                  timestamp: now
                }
              ]
            }
          : r
      );
      const updatedNotifs = addNotification(prev.notifications, {
        userId: target.requesterId,
        title: 'New Volunteer Offer',
        message: `${currentUser.name} offered to help with "${target.title}".`,
        requestId
      });
      return { ...prev, requests: updatedRequests, notifications: updatedNotifs };
    });
    notifyToast('Your offer to help has been sent!');
  };

  const respondToOffer = (requestId, offerId, decision) => {
    if (!currentUser) return;
    const now = new Date().toISOString();
    setState((prev) => {
      const target = prev.requests.find((r) => r.id === requestId);
      if (!target) return prev;
      const chosenOffer = target.offers.find((o) => o.id === offerId);
      if (!chosenOffer) return prev;

      let updatedNotifs = prev.notifications;
      const updatedRequests = prev.requests.map((r) => {
        if (r.id !== requestId) return r;
        const offers = r.offers.map((o) => {
          if (o.id === offerId) {
            return { ...o, status: decision === 'accept' ? 'Accepted' : 'Declined' };
          }
          if (decision === 'accept' && o.status === 'Pending') {
            return { ...o, status: 'Declined' };
          }
          return o;
        });

        const nextStatus = decision === 'accept' ? 'Accepted' : r.status;
        const historyEntry = {
          id: `hist-${Date.now()}`,
          action: decision === 'accept' ? 'Offer Accepted' : 'Offer Declined',
          detail:
            decision === 'accept'
              ? `${currentUser.name} accepted ${chosenOffer.volunteerName}’s offer.`
              : `${currentUser.name} declined ${chosenOffer.volunteerName}’s offer.`,
          actorName: currentUser.name,
          timestamp: now
        };

        return {
          ...r,
          status: nextStatus,
          acceptedVolunteerId: decision === 'accept' ? chosenOffer.volunteerId : r.acceptedVolunteerId,
          acceptedVolunteerName:
            decision === 'accept' ? chosenOffer.volunteerName : r.acceptedVolunteerName,
          offers,
          history: [...r.history, historyEntry]
        };
      });

      updatedNotifs = addNotification(updatedNotifs, {
        userId: chosenOffer.volunteerId,
        title: decision === 'accept' ? 'Offer Accepted!' : 'Offer Update',
        message:
          decision === 'accept'
            ? `${currentUser.name} accepted your offer for "${target.title}".`
            : `Your offer for "${target.title}" was declined.`,
        requestId
      });

      return { ...prev, requests: updatedRequests, notifications: updatedNotifs };
    });
    notifyToast(decision === 'accept' ? 'Volunteer offer accepted!' : 'Offer declined.');
  };

  const updateRequestStatus = (requestId, newStatus, note = '') => {
    if (!currentUser) return;
    const now = new Date().toISOString();
    setState((prev) => {
      const target = prev.requests.find((r) => r.id === requestId);
      if (!target) return prev;

      const updatedRequests = prev.requests.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status: newStatus,
              history: [
                ...r.history,
                {
                  id: `hist-${Date.now()}`,
                  action: `Status Updated to ${newStatus}`,
                  detail: note || `${currentUser.name} moved request to ${newStatus}.`,
                  actorName: currentUser.name,
                  timestamp: now
                }
              ]
            }
          : r
      );

      let updatedNotifs = prev.notifications;
      const recipientId =
        currentUser.id === target.requesterId ? target.acceptedVolunteerId : target.requesterId;
      if (recipientId) {
        updatedNotifs = addNotification(updatedNotifs, {
          userId: recipientId,
          title: `Request ${newStatus}`,
          message: `"${target.title}" was marked as ${newStatus} by ${currentUser.name}.`,
          requestId
        });
      }

      return { ...prev, requests: updatedRequests, notifications: updatedNotifs };
    });
    notifyToast(`Request marked as ${newStatus}.`);
  };

  const reportRequest = (requestId, reason) => {
    if (!currentUser) return;
    const now = new Date().toISOString();
    setState((prev) => {
      const target = prev.requests.find((r) => r.id === requestId);
      if (!target) return prev;
      const report = {
        id: `rep-${Date.now()}`,
        reporterId: currentUser.id,
        reporterName: currentUser.name,
        reason: reason.trim(),
        createdAt: now
      };
      const updatedRequests = prev.requests.map((r) =>
        r.id === requestId
          ? {
              ...r,
              reports: [...(r.reports || []), report],
              history: [
                ...r.history,
                {
                  id: `hist-${Date.now()}`,
                  action: 'Request Reported',
                  detail: `Flagged for moderator review.`,
                  actorName: currentUser.name,
                  timestamp: now
                }
              ]
            }
          : r
      );

      let updatedNotifs = prev.notifications;
      prev.users
        .filter((u) => u.role === 'admin')
        .forEach((admin) => {
          updatedNotifs = addNotification(updatedNotifs, {
            userId: admin.id,
            title: 'Reported Help Request',
            message: `${currentUser.name} reported "${target.title}": ${reason}`,
            requestId
          });
        });

      return { ...prev, requests: updatedRequests, notifications: updatedNotifs };
    });
    notifyToast('Request reported to community moderators.');
  };

  // Notifications
  const markNotificationRead = (notifId) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === notifId ? { ...n, read: true } : n))
    }));
  };

  const markAllNotificationsRead = () => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.userId === currentUser.id ? { ...n, read: true } : n
      )
    }));
    notifyToast('All notifications marked as read.');
  };

  // Admin actions
  const toggleUserRole = (userId) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId ? { ...u, role: u.role === 'admin' ? 'member' : 'admin' } : u
      )
    }));
    notifyToast('User role updated.');
  };

  const toggleUserStatus = (userId) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' }
          : u
      )
    }));
    notifyToast('User account status updated.');
  };

  const dismissReports = (requestId) => {
    setState((prev) => ({
      ...prev,
      requests: prev.requests.map((r) => (r.id === requestId ? { ...r, reports: [] } : r))
    }));
    notifyToast('Reports dismissed.');
  };

  const deleteRequest = (requestId) => {
    setState((prev) => ({
      ...prev,
      requests: prev.requests.filter((r) => r.id !== requestId)
    }));
    notifyToast('Help request removed.');
  };

  const value = {
    users: state.users,
    requests: state.requests,
    notifications: userNotifications,
    unreadCount,
    currentUser,
    toast,
    notifyToast,
    login,
    quickLogin,
    register,
    logout,
    updateProfile,
    createRequest,
    submitOffer,
    respondToOffer,
    updateRequestStatus,
    reportRequest,
    markNotificationRead,
    markAllNotificationsRead,
    toggleUserRole,
    toggleUserStatus,
    dismissReports,
    deleteRequest
  };

  return <HelpriaContext.Provider value={value}>{children}</HelpriaContext.Provider>;
}

export function useHelpria() {
  const ctx = useContext(HelpriaContext);
  if (!ctx) throw new Error('useHelpria must be used inside HelpriaProvider');
  return ctx;
}
