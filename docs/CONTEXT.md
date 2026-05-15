# AETHER — Project Context & Product Specification

> **Last Updated:** May 15, 2026
> **Current Phase:** Chrome Extension MVP — Full Implementation

---

# 1. Project Overview

* **Name:** Aether — Calm Productivity Dashboard Chrome Extension
* **Platform:** Chrome Extension (New Tab Override) built with [Plasmo Framework](https://docs.plasmo.com/)
* **Target Audience:** Students, developers, creators, remote workers who want a calm, focused digital workspace.
* **Core Goal:** Replace the default Chrome new tab with a beautiful, distraction-free productivity dashboard that helps users focus, organize tasks, stay motivated, and feel mentally calm.

The product combines:

* Ambient productivity aesthetics
* Minimalist dashboard design
* Focus-oriented UX
* Emotional design (cinematic backgrounds, calm typography)
* Lightweight daily planning tools

The experience must feel:

* Peaceful and calming
* Premium and polished (Apple/Arc quality)
* Cinematic (full-bleed nature backgrounds)
* Modern and highly refined
* Instant and lightweight

---

# 2. Core Product Philosophy

The extension is **NOT** a traditional productivity app filled with clutter.

**The product must:**

* Reduce cognitive overload
* Encourage deep focus
* Feel emotionally relaxing
* Prioritize simplicity over feature bloat
* Open instantly and feel lightweight
* Maintain a clean visual hierarchy at all times

**Every feature must support:**

* Focus
* Calmness
* Intentional productivity
* Daily motivation

**Guiding Mantra:** "If it doesn't serve calmness or focus, it doesn't belong."

---

# 3. Core User Experience

## 3.1. Main User Flow

```text
Open New Tab
  → Dashboard loads instantly (cached background renders first)
  → Dynamic nature background fades in (700ms transition)
  → Large live clock displayed center-screen
  → Personalized time-of-day greeting appears ("Good Morning, Emma.")
  → User sees or sets today's focus goal
  → Ambient widgets load progressively (weather, quotes, sidebar panels)
  → User interacts with lightweight productivity tools
  → All state auto-saves locally via Chrome Storage API
```

## 3.2. First-Time User Flow

```text
New Install
  → Extension opens for the first time
  → 3-step onboarding flow appears (full-screen, immersive)
    Step 1: Welcome message (sparkles icon)
    Step 2: Explain "Daily Focus" feature (target icon)
    Step 3: User enters their name (zap icon) + "Get Started" button
  → Dashboard loads with the user's name saved
  → Onboarding flag stored: `dashboard-onboarding-complete = true`
```

## 3.3. Returning User Flow

```text
Returning User (after 4+ hours away)
  → Welcome Back screen appears (full-screen, auto-dismiss in 2.5s)
  → Shows large clock (9xl text), personalized greeting, date
  → Fades out, dashboard loads with restored state
```

## 3.4. Focus Mode Flow

```text
User clicks "Start Focus" or initiates Pomodoro
  → UI enters Focus Mode
  → Non-essential widgets fade/minimize
  → Pomodoro timer + current task become primary
  → Timer counts down (25-minute default)
  → Session completes → notification (subtle, non-intrusive)
  → User can pause, resume, or reset timer
  → Focus session state persists across tab closes
```

---

# 4. Core Dashboard Sections & Layout

## 4.1. Screen Layout (Desktop — 1280px+)

The layout is designed for maximum minimalism. Secondary widgets are hidden by default and accessible via toggle buttons.

```text
┌─────────────────────────────────────────────────────────────────────┐
│ [ThemeToggle] [TimerBtn] [SoundsBtn]               [WeatherWidget] │
│ (top-left)                                          (top-right)    │
│                                                                     │
│                                                                     │
│                                                 [TasksBtn]          │
│                                                 [CalendarBtn]       │
│                    ┌──────────────────┐         [HabitsBtn]         │
│                    │   Greeting       │                             │
│                    │   11:42          │                             │
│                    │   FocusTask      │                             │
│                    └──────────────────┘                             │
│                                                                     │
│                                                                     │
│                                                                     │
│                    [QuoteWidget]                                    │
│                    (bottom-center)                                  │
│                                                                     │
│  [ShortcutDock]                                                     │
│  (bottom-left)                                                      │
│                                                                     │
│  [SettingsPanel]                              [BackgroundSelector]  │
│  (bottom-left btn)                            (bottom-right btn)    │
│                                                                     │
│                                        [AISidebar toggle, right]    │
│                                        [KeyboardShortcuts, top-r]   │
└─────────────────────────────────────────────────────────────────────┘
```

* **Top-Left**: Theme Toggle and quick toggles for Pomodoro Timer (`TimerBtn`) and Music Player (`SoundsBtn`).
* **Top-Right**: Weather Widget.
* **Center**: Hero Section (Clock, Greeting, Focus Input).
* **Bottom-Center**: Quote Widget.
* **Bottom-Left**: Shortcut Dock (moved from bottom-center to bottom-left to fit the QuoteWidget at center).
* **Right Edge**: Floating vertical buttons to toggle Tasks (Todo), Calendar, and Habits panels.
* **Popovers**: Clicking any toggle button opens the respective widget in a glassmorphic popover panel.

## 4.2. Screen Layout (Mobile & Tablet)

* The current implementation uses a responsive design that hides secondary controls or scales elements.
* (Future work may refine the dedicated mobile layout).


---

# 5. Feature Specifications

## 5.1. Hero Section (Center)

The emotional and visual centerpiece of the dashboard.

| Element          | Spec                                                              |
| ---------------- | ----------------------------------------------------------------- |
| Clock            | `text-8xl font-light`, updates every second, 24h format (HH:mm)  |
| Date             | Full day name + month name + day number below clock               |
| Greeting         | Time-based: "Good Morning/Afternoon/Evening, {name}."            |
| Focus Input      | Glassmorphic input, placeholder: "What is your main focus today?" |
| Focus Completion | Checkmark button on right side, emerald green success animation   |

**Greeting Time Ranges:**
* Morning: midnight – 11:59 AM
* Afternoon: noon – 5:59 PM
* Evening: 6:00 PM – 11:59 PM

---

## 5.2. Focus Mode / Pomodoro Timer

| Feature             | Spec                                                    |
| ------------------- | ------------------------------------------------------- |
| Default Duration    | 25 minutes                                              |
| Timer Display       | Circular SVG progress ring with gradient stroke (cyan→purple) |
| Controls            | Play/Pause toggle, Reset button                         |
| Progress Tracking   | Percentage-based, real-time countdown every second      |
| UI Effect           | When active, non-essential widgets fade/minimize        |
| Session Persistence | Timer state saved to Chrome Storage; recovers on reopen |
| Break Mode          | `mode: 'focus' | 'break'` enum in session state         |
| Sounds              | Optional completion sound (user-initiated only)         |

**Rules:**
* Timer must NOT drift when tab is inactive (use `Date.now()` delta, not `setInterval` counting)
* UI becomes cleaner during focus sessions
* Focus timer should feel lightweight and elegant
* No aggressive notifications or popups

---

## 5.3. Task Management (Todo List)

| Feature              | Spec                                            |
| -------------------- | ----------------------------------------------- |
| Add Task             | Enter key or plus (+) button                    |
| Complete Task        | Checkbox toggle, line-through text on completion |
| Delete Task          | Hover reveals X button with fade-in             |
| Reorder              | Drag-and-drop ordering (react-dnd or similar)   |
| Animations           | Items slide in/out on add/remove                |
| Scrollbar            | Custom styled scrollbar                         |
| Initial State        | 3 example tasks on first load                   |
| Storage              | Persisted to `aether.tasks` in Chrome Storage   |
| Max Display          | Scrollable if more than ~5–6 items              |

**Important:** This is NOT a full project-management tool. Keep interactions fast and minimal.

---

## 5.4. Quick Shortcuts Dock

| Feature           | Spec                                                 |
| ----------------- | ---------------------------------------------------- |
| Position          | Bottom-center of the screen                          |
| Default Shortcuts | 6 items: Mail, Calendar, Notes, Music, GitHub, Settings |
| Design            | Gradient icon backgrounds, unique per shortcut       |
| Hover             | Scale to 110%, brightness change                     |
| Animation         | Staggered entry (0.1s delay each)                    |
| Customization     | Users can add/edit/remove shortcuts (future: Settings) |
| Labels            | App name below icon                                  |
| Storage           | Persisted to `aether.shortcuts` in Chrome Storage    |

---

## 5.5. Weather Widget

| Feature     | Spec                                            |
| ----------- | ----------------------------------------------- |
| Position    | Top-right corner                                |
| Display     | Temperature (5xl font), condition text, H/L temps |
| Icon        | Weather condition icon (Lucide)                 |
| Data Source | OpenWeather API (MVP: mock data, API-ready)     |
| Cache       | Cache responses locally, refresh every 30 min   |
| Fallback    | Show cached data or placeholder if offline      |
| Animation   | Slide-in from right                             |
| Size        | Minimal visual footprint, compact card          |

---

## 5.6. Quotes / Mantras

| Feature     | Spec                                                     |
| ----------- | -------------------------------------------------------- |
| Position    | Bottom-left corner (desktop only)                        |
| Display     | Italic quote text + author attribution                   |
| Icon        | Sparkle icon with cyan accent                            |
| Rotation    | Daily quote rotation (new quote each day)                |
| Data Source | Embedded JSON array of quotes (MVP); API-ready for future |
| Animation   | Slide-up fade-in                                         |
| Design      | Glassmorphic card, 24px rounded corners                  |

**Default Quote:** "The only way to do great work is to love what you do." — Steve Jobs

---

## 5.7. Music Player Widget

| Feature     | Spec                                          |
| ----------- | --------------------------------------------- |
| Position    | Left side panel (below Pomodoro, desktop only) |
| Controls    | Play/Pause, Skip Forward, Skip Back           |
| Display     | Track title, artist, album name               |
| Progress    | Animated gradient progress bar                |
| Art         | Gradient album art placeholder (purple→pink)  |
| Audio       | HTML5 Audio API; user must click to initiate  |
| Width       | 280px compact design                          |

**Critical Rule:** Audio playback MUST require explicit user interaction. Autoplay is FORBIDDEN.

---

## 5.8. Calendar Widget

| Feature          | Spec                                         |
| ---------------- | -------------------------------------------- |
| Position         | Right side panel (below Todo, desktop only)  |
| View             | Current month, compact grid                  |
| Today Highlight  | Cyan background circle on today's date       |
| Event Markers    | Purple dots on dates with events             |
| Upcoming Events  | List of next 2 events below calendar grid    |
| Width            | 280px                                        |
| Interactivity    | Hover states on all date cells               |
| Data             | MVP: hardcoded sample events; API-ready      |

---

## 5.9. Habit Tracker

| Feature         | Spec                                                    |
| --------------- | ------------------------------------------------------- |
| Position        | Right side panel (below Calendar, desktop only)         |
| Default Habits  | 4 items: Hydrate 💧, Exercise 🏋️, Read 📖, Meditate 🌙 |
| Layout          | 2×2 grid of color-coded cards                           |
| Toggle          | Tap to mark complete; checkmark badge appears           |
| Colors          | Blue (Hydrate), Orange (Exercise), Emerald (Read), Purple (Meditate) |
| Animation       | Scale animation on interaction                          |
| Reset           | Daily reset (based on date change)                      |

---

## 5.10. AI Assistant Panel (Future Scope — MVP: UI Shell Only)

| Feature    | Spec                                              |
| ---------- | ------------------------------------------------- |
| Trigger    | Floating button on right side, mid-screen         |
| Panel      | Slide-out sidebar from right (spring animation)   |
| Design     | Gradient badge (cyan→purple), backdrop blur overlay |
| Interface  | Chat-style message bubbles, text input + send     |
| Close      | X button in top-right of panel                    |
| Visibility | Desktop only (hidden on mobile)                   |
| MVP State  | UI shell rendered; no actual AI integration yet   |

---

## 5.11. Settings Panel

| Feature    | Spec                                                   |
| ---------- | ------------------------------------------------------ |
| Trigger    | Floating button, bottom-left (settings gear icon)      |
| Design     | Centered modal, backdrop blur                          |
| Sections   | Profile (edit name), Appearance (dark mode toggle), Data (reset dashboard) |
| Reset      | Clears all localStorage; re-triggers onboarding        |
| Save       | Name changes saved to localStorage immediately         |

---

## 5.12. Background Selector

| Feature            | Spec                                                  |
| ------------------ | ----------------------------------------------------- |
| Trigger            | Floating button, bottom-right (image icon)            |
| Design             | Popover above trigger button                          |
| Presets             | 3 curated nature images (mountains, snow, village)    |
| Thumbnail Grid     | 3-column layout                                       |
| Active Indicator   | Cyan border + checkmark on selected                   |
| Hover              | 105% scale zoom                                       |
| Apply              | Instant (no save button needed)                       |
| Persistence        | Selected URL stored in localStorage/Chrome Storage    |
| Transition         | 700ms fade between backgrounds                        |

---

## 5.13. Keyboard Shortcuts Panel

| Shortcut | Action                  |
| -------- | ----------------------- |
| ⌘ /      | Toggle shortcuts panel  |
| Esc      | Close all panels        |
| ⌘ T      | Toggle theme            |
| ⌘ ,      | Open settings           |
| ⌘ K      | Open AI assistant       |

* Trigger: Floating button, top-right area (command icon)
* Display: Centered modal with styled kbd elements
* Desktop only

---

## 5.14. Theme Toggle

| Feature       | Spec                                        |
| ------------- | ------------------------------------------- |
| Position      | Top-left corner                             |
| Icon          | Sun (light mode) / Moon (dark mode)         |
| Default       | Dark mode                                   |
| Transition    | 500ms smooth transition between themes      |
| System Pref   | Optionally respects `prefers-color-scheme`  |
| Persistence   | Saved to localStorage: `dashboard-theme`    |

---

## 5.15. Onboarding Flow

| Step | Icon            | Title                            | Content                     |
| ---- | --------------- | -------------------------------- | --------------------------- |
| 1    | Sparkles (purple→pink gradient) | "Welcome to Your Focus Space" | Introduction message |
| 2    | Target (cyan→blue gradient)     | "Set Your Daily Focus"        | Feature explanation  |
| 3    | Zap (emerald→teal gradient)     | "Build Better Habits"         | Name input field     |

* Full-screen immersive overlay
* Progress dots (3 indicators at bottom)
* Continue button with arrow animation
* Enter key support on name input
* Fade transitions between steps

---

## 5.16. Welcome Back Screen

| Feature        | Spec                                      |
| -------------- | ----------------------------------------- |
| Trigger        | After 4+ hours since last visit           |
| Clock          | 9xl text size                             |
| Greeting       | Time-based, personalized                  |
| Date           | Full day + month display                  |
| Auto-dismiss   | 2.5 seconds, then fade out               |
| Design         | Full-screen, gradient background          |
| Frequency      | Once per session                          |

---

# 6. MVP Scope

## Included in MVP

* ✅ Dashboard UI with full layout
* ✅ Live clock + date
* ✅ Time-based greeting system
* ✅ Daily focus input with completion toggle
* ✅ Todo list (add, complete, delete, reorder)
* ✅ Weather widget (mock data, API-ready)
* ✅ Quotes/mantras (embedded data)
* ✅ Quick shortcuts dock (6 defaults)
* ✅ Pomodoro timer (25 min, circular progress)
* ✅ Habit tracker (4 defaults)
* ✅ Calendar widget (mock events)
* ✅ Music player (UI only, HTML5 Audio ready)
* ✅ Background system (3 presets + custom URL)
* ✅ Dark/Light mode toggle
* ✅ Settings panel (name, theme, reset)
* ✅ Onboarding flow (3 steps)
* ✅ Welcome back screen
* ✅ Keyboard shortcuts panel
* ✅ AI assistant (UI shell only, no integration)
* ✅ Mobile responsive layout
* ✅ All state persisted via Chrome Storage API

## Excluded from MVP (Future)

* ❌ User accounts / authentication
* ❌ Cloud sync / cross-device persistence
* ❌ Actual AI assistant (Gemini API)
* ❌ Real Spotify/music integration
* ❌ Google Calendar sync
* ❌ Team collaboration / shared focus rooms
* ❌ Mobile native app
* ❌ Advanced analytics / focus statistics
* ❌ Widget drag-and-drop customization
* ❌ Export/Import settings

---

# 7. Product Identity

The dashboard should feel like:

* A calm digital sanctuary
* A focused morning ritual
* A cinematic workspace
* A premium productivity environment

**NOT like:**

* Enterprise software
* Complex task management tools (ClickUp, Jira)
* Busy admin dashboards
* Traditional corporate productivity apps

---

# 8. UX Priority Order (Highest → Lowest)

1. Emotional calmness
2. Focus clarity
3. Visual beauty
4. Simplicity
5. Performance
6. Customization
7. Advanced functionality

---

# 9. Critical AI Directives

1. **DO NOT overcomplicate the product.** Simplicity is a core feature.
2. **DO NOT turn the app into a project management platform.** This is about calm productivity.
3. **DO NOT add excessive UI clutter.** Every component must justify its existence.
4. **DO NOT use aggressive colors or harsh shadows.** Maintain soft visual aesthetics.
5. **DO NOT break the visual hierarchy.** Clock and focus input are always primary.
6. **DO NOT introduce unnecessary dependencies.** Keep the extension lightweight.
7. **DO NOT create inconsistent spacing or typography.** Maintain premium UI quality.
8. **DO NOT autoplay music or sounds.** User consent is required.
9. **DO NOT use intrusive notifications/popups.** UX must remain peaceful.
10. **DO NOT sacrifice performance for visual effects.** Smoothness is mandatory.
