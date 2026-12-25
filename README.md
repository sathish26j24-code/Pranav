# Helpria – Local Community Help Request Platform

> **A platform that connects people who need help with people who are ready to help.**

Helpria is a responsive web and Android mobile application (built with **React**, **Vite**, **Capacitor**, **Java**, and **Gradle**) that centralizes local community help requests, volunteer coordination, real-time status tracking, notifications, and moderation.

---

## Working Flow

### 1. End-to-End Application Flow

```mermaid
flowchart TD
    A["User Opens Helpria (Web or Android APK)"] --> B{"Authenticated?"}
    B -- No --> C["AuthView: Sign In / Register / Quick Demo"]
    C --> D["Community Dashboard"]
    B -- Yes --> D

    D --> E["Post Help Request (CreateRequestModal)"]
    D --> F["Explore Requests (ExploreView)"]
    D --> G["Notifications (NotificationsView)"]
    D --> H{"Role == admin?"}

    E --> I["Request Created (Status: Pending)"]
    F --> J["Search & Filter by Category / Location / Status"]
    J --> K["Open Request Details (RequestDetailModal)"]
    I --> K

    K --> L["Volunteer Submits Offer + Availability"]
    L --> M["Requester Notified -> Accept or Decline"]
    M -- Accept --> N["Status: Accepted -> Volunteer Notified"]
    N --> O["Status: In Progress -> Status: Completed"]
    O --> P["Timestamped Audit Trail Updated in Request History"]

    K --> Q["Report Inappropriate Request"]
    Q --> R["Admin Notified"]
    H -- Yes --> S["AdminDashboardView: Review Reports, Manage Users & Requests"]
```

### 2. Step-by-Step User & System Flow

1. **Authentication & Role Access (`AuthView.jsx`, `HelpriaContext.jsx`)**
   - Users sign in, register a new account (with neighborhood and volunteer skills), or use Quick Demo Access (`Community Member` or `Admin`).
   - Session, user profiles, requests, offers, history, and notifications persist in `localStorage` under `helpria_platform_state_v1`, allowing the Android APK to run offline/standalone without an external backend.
2. **Dashboard Overview (`DashboardView.jsx`)**
   - Displays live counts for **Total**, **Pending**, **Accepted**, **In Progress**, and **Completed** requests.
   - Highlights **Urgent & High Priority** requests and renders a chronological **Recent Community Activity** feed.
3. **Creating & Discovering Requests (`CreateRequestModal.jsx`, `ExploreView.jsx`)**
   - Members create requests with title, description, category (`HELP_CATEGORIES`), neighborhood, priority (`Low`, `Medium`, `High`, `Urgent`), required date, and contact info.
   - Members browse, search, and filter all requests or switch to **My Activity** (`onlyMine`) to track requests they posted or accepted.
4. **Volunteering, Tracking & Native Sharing (`RequestDetailModal.jsx`, `nativeBridge.js`)**
   - Volunteers submit offers with a message and availability; requesters receive a notification and can **Accept** or **Decline**.
   - Accepting an offer transitions the request to `Accepted`; the requester or accepted volunteer can advance it to `In Progress` and `Completed`, recording each step in `request.history`.
   - Tapping **Share** invokes `HelpriaNative.shareHelpRequest` on Android (native `Intent.ACTION_SEND` chooser) or falls back to Web Share / clipboard in browsers.
5. **Notifications & Admin Moderation (`NotificationsView.jsx`, `AdminDashboardView.jsx`)**
   - Users receive notifications for new offers, accepted/declined offers, status changes, and moderation flags.
   - Administrators (`role === 'admin'`) can review reported requests (dismiss flags or delete requests), toggle member roles (`member` / `admin`), and suspend or activate accounts.

### 3. Web-to-Native Android Bridge Flow

```
React UI (RequestDetailModal / HelpriaContext / ProfileModal)
   │
   ▼
src/utils/nativeBridge.js  (registerPlugin('HelpriaNative'))
   │
   ├── Web Browser ──► In-app Toast / navigator.share / Clipboard fallback
   │
   └── Android APK ──► MainActivity.java (registers HelpriaNativePlugin)
                          │
                          ▼
                       HelpriaNativePlugin.java
                          ├── showNativeToast()  -> android.widget.Toast
                          ├── shareHelpRequest() -> android.content.Intent.ACTION_SEND
                          └── getDeviceInfo()    -> android.os.Build
```

---

## Technical Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend UI** | React 18 (`react`, `react-dom`), `lucide-react` | Component-based UI, icons, modals, responsive layout |
| **Build & Bundler** | Vite 5 (`vite`, `@vitejs/plugin-react`) | Fast dev server and production bundle (`dist/`) |
| **Styling** | Custom CSS (`src/styles/app.css`), Inter font | Responsive desktop sidebar + mobile bottom navigation |
| **State & Persistence** | React Context (`HelpriaContext.jsx`), `localStorage` | Centralized CRUD, notifications, role-based state |
| **Mobile Runtime** | Capacitor 6 (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`) | Wraps web bundle (`dist/`) into native Android project (`android/`) |
| **Native Android** | Java (JDK 17), Android SDK 34 (`compileSdkVersion 34`, `minSdkVersion 22`) | `MainActivity.java` & custom `HelpriaNativePlugin.java` |
| **Android Build** | Gradle 8.2.1 (`gradlew.bat assembleDebug`) | Compiles Java/resources and packages `app-debug.apk` |

---

## Project Structure

```text
├── android/                                  # Capacitor Android Gradle project
│   ├── app/
│   │   ├── build.gradle                      # App module Gradle configuration
│   │   └── src/main/java/com/helpria/community/
│   │       ├── MainActivity.java             # Registers HelpriaNativePlugin
│   │       └── HelpriaNativePlugin.java      # Native Toast, Share Intent & Device Info
│   ├── build.gradle                          # Root Gradle config
│   └── variables.gradle                      # Android SDK & dependency versions
├── src/
│   ├── components/                           # Auth, Dashboard, Explore, Modals, Notifications, Admin
│   ├── context/HelpriaContext.jsx            # Application state & actions
│   ├── data/seedData.js                      # Categories, priorities, statuses, seed data
│   ├── styles/app.css                        # Responsive design system
│   ├── utils/nativeBridge.js                 # JS bridge to HelpriaNativePlugin
│   ├── App.jsx                               # Shell, navigation, and modals
│   └── main.jsx                              # React entry point
├── capacitor.config.json                     # Capacitor appId (com.helpria.community) & webDir
├── package.json                              # Scripts and dependencies
└── vite.config.js                            # Vite configuration
```

---

## Getting Started

### Web Development
```bash
npm install
npm run dev
```

### Build Web Bundle & Sync to Android
```bash
npm run build
npx cap sync android
```

### Build Android Debug APK
Ensure **JDK 17** (`JAVA_HOME`) and **Android SDK** (`android/local.properties`) are configured, then run:
```bash
npm run apk:debug
```
Output APK: `android/app/build/outputs/apk/debug/app-debug.apk`
