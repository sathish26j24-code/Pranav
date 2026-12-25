# Helpria – Local Community Help Request Platform

> **A platform that connects people who need help with people who are ready to help.**

Helpria is a responsive React web application and Android mobile app (via **Capacitor**, **Java**, and **Gradle**) that enables local communities to post help requests, discover opportunities to assist neighbors, coordinate volunteer offers, track request progress, and moderate community activity.

## Core Modules

1. **Authentication & Profiles** – Sign in, register with neighborhood and volunteer skills, role-based access (`member` / `admin`), and profile management.
2. **Community Dashboard** – Live request statistics, urgent & high-priority spotlight, and recent community activity feed.
3. **Create Help Request** – Post requests with title, description, category, neighborhood, priority level, required date, and contact details.
4. **Explore Requests** – Search and filter by category, location, and status.
5. **Volunteer & Respond** – Submit volunteer offers with availability; requesters can accept or decline offers.
6. **Request Tracking & History** – Track status (`Pending` → `Accepted` → `In Progress` → `Completed`) with a timestamped audit trail.
7. **Notifications** – Unread badge and notification center for volunteer offers, status updates, and moderation alerts.
8. **Admin Dashboard** – Review reported requests, manage member roles/status, and moderate platform requests.

## Tech Stack

- **Frontend**: React 18, Vite 5, Lucide Icons, custom responsive CSS design system
- **Mobile Runtime**: Capacitor 6 Android
- **Native Android**: Java (`MainActivity.java`, `HelpriaNativePlugin.java`), Gradle 8.2.1

## Quick Start

```bash
npm install
npm run dev
```

### Build Web & Sync Android

```bash
npm run build
npx cap sync android
```

### Build Android Debug APK

```bash
npm run apk:debug
```

The compiled APK is generated at `android/app/build/outputs/apk/debug/app-debug.apk`.
