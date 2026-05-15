# AETHER — System Architecture

> **Last Updated:** May 15, 2026

---

# 1. High-Level Overview

AETHER is a **local-first Chrome Extension** (New Tab Override) built with the **Plasmo Framework**. It uses React 19 for the UI layer, Zustand for state management, and Chrome Storage API for persistence.

**Architecture Goals:**

* **Fast startup** — New tab must feel instant (<200ms to first paint)
* **Lightweight rendering** — Small bundle, minimal dependencies
* **Calm user experience** — Smooth animations, no jank
* **Offline-first** — Core features work without internet
* **Minimal overhead** — No backend server required for MVP

```text
┌──────────────────────────────────────────────────────────────────────┐
│                    CHROME EXTENSION (Plasmo Framework)               │
│  New Tab Override · React 19 · TypeScript · TailwindCSS v4          │
│  Glassmorphism UI · Framer Motion · Zustand State Management        │
├──────────────────────────────────────────────────────────────────────┤
│                    ZUSTAND GLOBAL STORES                             │
│  usePreferencesStore · useFocusStore · useTaskStore                  │
│  useShortcutStore · useWidgetStore · useAudioStore                   │
├─────────────────────────┬────────────────────────────────────────────┤
│  CHROME STORAGE LAYER   │  EXTERNAL SERVICES (Optional)             │
│  chrome.storage.local   │  OpenWeather API · Quote API              │
│  Namespaced keys        │  Unsplash · Gemini API (future)           │
└─────────────────────────┴────────────────────────────────────────────┘
```

---

# 2. Core Architectural Principles

## 2.1. Local-First

* The extension must work offline for all core features (clock, tasks, focus, shortcuts, themes, settings)
* External API calls (weather, quotes, backgrounds) are optional enhancements
* Local persistence is the only required storage layer
* No backend server, no database server, no authentication server

## 2.2. Fast Initial Render

The new tab experience must feel instant. Load order:

1. **Immediate** — Cached background image (from storage or bundled)
2. **Immediate** — Clock, Greeting, Focus Input (hero section)
3. **Progressive** — Side widgets (Todo, Calendar, Habits, Pomodoro, Music)
4. **Deferred** — Weather API call, Quote refresh, AI sidebar shell

Non-critical widgets must NEVER block the hero section from rendering.

## 2.3. Lightweight by Design

* Avoid enterprise-scale architecture patterns
* No dependency injection containers, abstract factories, or deep inheritance
* Prefer simple, direct, readable code
* Minimal external dependencies (see approved dependency list in Tech Stack)

## 2.4. Emotionally Calm UX

Architecture decisions must preserve:
* Smooth 60fps animations
* Immediate responsiveness to user input
* Visual breathing room (generous spacing)
* Graceful error handling (no ugly error states)

---

# 3. Technology Stack (Definitive)

| Layer                | Technology              | Version        | Purpose                          |
| -------------------- | ----------------------- | -------------- | -------------------------------- |
| Extension Framework  | Plasmo                  | Latest stable  | Chrome extension scaffolding     |
| UI Framework         | React                   | 19.x           | Component rendering              |
| Language             | TypeScript              | 5.x (strict)   | Type safety                      |
| Styling              | TailwindCSS             | v4             | Utility-first CSS                |
| State Management     | Zustand                 | Latest         | Lightweight global state         |
| Animations           | Framer Motion / Motion  | v12+           | Declarative animations           |
| Icons                | Lucide React            | Latest         | Consistent icon set              |
| Date Utilities       | date-fns                | 3.x            | Date formatting                  |
| Drag & Drop          | react-dnd               | 16.x           | Task reordering                  |
| Storage              | Chrome Storage API      | Built-in       | Local persistence                |
| Audio                | HTML5 Audio API         | Built-in       | Ambient sound playback           |
| Weather              | OpenWeather API         | Free tier      | Weather data                     |
| Build Tool           | Vite (via Plasmo)       | 6.x            | Fast bundling                    |
| Package Manager      | npm                     | Latest         | Dependency management            |
| Linting              | ESLint                  | Latest         | Code quality                     |
| Formatting           | Prettier                | Latest         | Code formatting                  |
| Testing              | Jest + React Testing Library | Latest    | Unit testing                     |

**Forbidden Dependencies:**
* No Redux, MobX, or Recoil (use Zustand only)
* No jQuery or Lodash (use native JS / date-fns)
* No heavy chart libraries (Recharts, Chart.js)
* No CSS-in-JS libraries (styled-components, emotion) — use Tailwind only
* No large UI component libraries (Material UI, Chakra) — build custom glassmorphic components

---

# 4. Plasmo Extension Structure

```text
aether/
├── .plasmo/                      ← Auto-generated (gitignored)
├── src/
│   ├── newtab.tsx                ← Main new tab entry point (Plasmo convention)
│   ├── background.ts            ← Service worker (minimal, future use)
│   │
│   ├── components/
│   │   ├── dashboard/            ← Main dashboard layout components
│   │   │   ├── DashboardPage.tsx       ← Root dashboard component
│   │   │   ├── BackgroundLayer.tsx     ← Full-bleed background + overlay
│   │   │   ├── HeroSection.tsx         ← Clock + Greeting + FocusInput
│   │   │   └── WidgetContainer.tsx     ← Widget layout orchestrator
│   │   │
│   │   ├── widgets/              ← Individual widget components
│   │   │   ├── WeatherWidget.tsx
│   │   │   ├── QuoteWidget.tsx
│   │   │   ├── CalendarWidget.tsx
│   │   │   ├── MusicPlayer.tsx
│   │   │   ├── HabitTracker.tsx
│   │   │   └── PomodoroTimer.tsx
│   │   │
│   │   ├── tasks/                ← Task management components
│   │   │   ├── TodoList.tsx
│   │   │   ├── TodoItem.tsx
│   │   │   └── AddTaskInput.tsx
│   │   │
│   │   ├── focus/                ← Focus mode components
│   │   │   ├── FocusInput.tsx
│   │   │   └── FocusOverlay.tsx
│   │   │
│   │   ├── layout/               ← Layout containers
│   │   │   ├── ShortcutDock.tsx
│   │   │   ├── MobileDashboard.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── OverlayPanel.tsx
│   │   │
│   │   ├── panels/               ← Slide-out / modal panels
│   │   │   ├── SettingsPanel.tsx
│   │   │   ├── AISidebar.tsx
│   │   │   ├── BackgroundSelector.tsx
│   │   │   ├── KeyboardShortcuts.tsx
│   │   │   └── Onboarding.tsx
│   │   │
│   │   └── ui/                   ← Shared reusable UI primitives
│   │       ├── GlassCard.tsx           ← Glassmorphic card wrapper
│   │       ├── FloatingButton.tsx      ← Positioned floating action button
│   │       ├── ThemeToggle.tsx
│   │       ├── Modal.tsx
│   │       └── IconButton.tsx
│   │
│   ├── hooks/                    ← Custom React hooks
│   │   ├── useTheme.ts                ← Theme management + persistence
│   │   ├── usePomodoro.ts             ← Pomodoro timer logic
│   │   ├── useClock.ts                ← Live clock state
│   │   ├── useGreeting.ts             ← Time-based greeting
│   │   ├── useWeather.ts              ← Weather fetch + cache
│   │   ├── useQuote.ts                ← Quote rotation logic
│   │   ├── useKeyboardShortcuts.ts    ← Global keyboard listener
│   │   ├── useChromeStorage.ts        ← Chrome Storage read/write helper
│   │   └── useDebounce.ts             ← Debounced value helper
│   │
│   ├── stores/                   ← Zustand stores
│   │   ├── preferencesStore.ts        ← Theme, widget visibility, blur, etc.
│   │   ├── focusStore.ts              ← Focus session state
│   │   ├── taskStore.ts               ← Todo list state
│   │   ├── shortcutStore.ts           ← Quick shortcuts state
│   │   ├── widgetStore.ts             ← Weather/quote cache
│   │   └── audioStore.ts             ← Audio playback state
│   │
│   ├── services/                 ← Storage & API abstraction
│   │   ├── storageService.ts          ← Chrome Storage CRUD operations
│   │   ├── weatherService.ts          ← OpenWeather API client
│   │   ├── quoteService.ts            ← Quote fetch/rotation logic
│   │   └── backgroundService.ts       ← Background image management
│   │
│   ├── utils/                    ← Pure utility functions
│   │   ├── formatTime.ts              ← Clock formatting
│   │   ├── formatDate.ts              ← Date formatting
│   │   ├── generateId.ts             ← UUID generation
│   │   ├── debounce.ts                ← Debounce utility
│   │   └── cn.ts                      ← Tailwind class merge helper
│   │
│   ├── constants/                ← Global constants
│   │   ├── defaults.ts                ← Default preferences, tasks, shortcuts
│   │   ├── quotes.ts                  ← Embedded quotes array
│   │   ├── backgrounds.ts            ← Preset background URLs
│   │   ├── sounds.ts                  ← Ambient sound definitions
│   │   └── storageKeys.ts            ← Chrome Storage key constants
│   │
│   ├── types/                    ← Shared TypeScript types
│   │   ├── preferences.ts
│   │   ├── task.ts
│   │   ├── shortcut.ts
│   │   ├── focus.ts
│   │   ├── weather.ts
│   │   ├── quote.ts
│   │   ├── background.ts
│   │   └── audio.ts
│   │
│   └── styles/                   ← Global styles
│       ├── globals.css                ← Tailwind imports + base styles
│       ├── scrollbar.css              ← Custom scrollbar styles
│       └── animations.css            ← Custom CSS animations (if needed)
│
├── assets/                       ← Static assets (bundled)
│   ├── sounds/                        ← Ambient sound files (mp3)
│   │   ├── rain.mp3
│   │   ├── lofi.mp3
│   │   └── nature.mp3
│   └── images/                        ← Fallback background images
│       └── default-bg.webp
│
├── package.json
├── tsconfig.json
├── tailwind.config.ts            ← Tailwind v4 configuration
├── .prettierrc
├── .eslintrc.json
└── manifest.json                 ← Chrome extension manifest (Plasmo generates)
```

---

# 5. UI Layer Architecture

## 5.1. Component Composition Tree

```text
App (newtab.tsx)
  └── ThemeProvider
      └── DashboardContent
          ├── [showOnboarding?] → Onboarding
          ├── [showWelcomeBack?] → WelcomeBack
          ├── [isMobile?] → MobileDashboard
          └── Desktop Dashboard
              ├── BackgroundLayer
              │   ├── Background Image (absolute, full-bleed)
              │   └── Gradient Overlay (blur + color tint)
              ├── ThemeToggle (fixed, top-left)
              ├── SettingsPanel (fixed, bottom-left button → modal)
              ├── BackgroundSelector (fixed, bottom-right button → popover)
              ├── KeyboardShortcuts (fixed, top-right → modal)
              ├── WeatherWidget (top-right)
              │
              ├── Hero Section (center, flex column)
              │   ├── Greeting
              │   ├── Clock
              │   └── FocusInput
              │
              ├── QuoteSection (bottom-left)
              ├── QuickShortcuts Dock (bottom-center)
              │
              ├── Right Side Panel (fixed, right-8, scrollable)
              │   ├── TodoList
              │   ├── CalendarWidget
              │   └── HabitTracker
              │
              ├── Left Side Panel (fixed, left-8)
              │   ├── PomodoroTimer
              │   └── MusicPlayer
              │
              └── AISidebar (fixed, right side trigger → slide-out)
```

## 5.2. Component Rendering Rules

1. **BackgroundLayer** renders first (behind everything, `z-0`)
2. **Hero Section** renders at `z-10` (main content layer)
3. **Side panels** render at `z-20` (over content, under modals)
4. **Modals/panels** render at `z-30+` (settings, AI sidebar, onboarding)
5. **Floating buttons** render at `z-20` with `position: fixed`

---

# 6. State Management Architecture

## 6.1. Zustand Store Design

Each domain has its own Zustand store. Stores are small, focused, and independent.

### preferencesStore

```ts
interface PreferencesState {
  theme: 'dark' | 'light' | 'system';
  accentColor: string;
  backgroundMode: 'image' | 'video' | 'gradient';
  currentBackground: string;
  blurIntensity: number;
  overlayOpacity: number;
  vignetteEnabled: boolean;
  widgetVisibility: {
    weather: boolean;
    quotes: boolean;
    calendar: boolean;
    music: boolean;
    habits: boolean;
    pomodoro: boolean;
  };
  reducedMotion: boolean;
  userName: string;

  // Actions
  setTheme: (theme: 'dark' | 'light' | 'system') => void;
  setBackground: (url: string) => void;
  setUserName: (name: string) => void;
  toggleWidget: (widget: string) => void;
  resetAll: () => void;
}
```

### focusStore

```ts
interface FocusState {
  activeTask: string;
  isCompleted: boolean;
  isRunning: boolean;
  startedAt: number | null;
  duration: number;          // in seconds (default: 1500 = 25 min)
  remainingTime: number;     // in seconds
  mode: 'focus' | 'break';

  // Actions
  setFocusTask: (task: string) => void;
  toggleComplete: () => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  tick: () => void;
}
```

### taskStore

```ts
interface TaskState {
  tasks: Task[];

  // Actions
  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  reorderTasks: (fromIndex: number, toIndex: number) => void;
}
```

### shortcutStore

```ts
interface ShortcutState {
  shortcuts: Shortcut[];

  // Actions
  addShortcut: (title: string, url: string, icon?: string) => void;
  updateShortcut: (id: string, data: Partial<Shortcut>) => void;
  deleteShortcut: (id: string) => void;
  reorderShortcuts: (fromIndex: number, toIndex: number) => void;
}
```

### audioStore

```ts
interface AudioState {
  isPlaying: boolean;
  volume: number;
  selectedSound: string;
  muted: boolean;

  // Actions
  play: () => void;
  pause: () => void;
  setVolume: (volume: number) => void;
  selectSound: (sound: string) => void;
  toggleMute: () => void;
}
```

## 6.2. State Persistence Strategy

Each Zustand store uses a **middleware** that syncs to `chrome.storage.local`:

```text
User Action
  → Zustand store updates (instant, synchronous feel)
  → Debounced write to chrome.storage.local (300ms debounce)
  → On next tab open, store hydrates from chrome.storage.local
```

**Implementation Pattern:**
```ts
// Example: Zustand persist middleware with Chrome Storage
const useTaskStore = create<TaskState>()(
  persist(
    (set, get) => ({
      tasks: [],
      addTask: (title) => set((state) => ({
        tasks: [...state.tasks, { id: generateId(), title, completed: false, createdAt: Date.now(), order: state.tasks.length }]
      })),
      // ... other actions
    }),
    {
      name: 'aether.tasks',
      storage: createChromeStorage(), // Custom adapter for chrome.storage.local
    }
  )
);
```

## 6.3. Local Component State

Use React local state (`useState`, `useReducer`) for:
* Input field values
* Hover/focus states
* Temporary animation states
* Panel open/closed toggles
* Transient UI states that don't need persistence

**Rule:** Keep state as close to the component as possible. Only lift to Zustand when state needs to be shared across components or persisted.

---

# 7. Persistence Layer

## 7.1. Chrome Storage API

Primary storage: `chrome.storage.local`

### Storage Namespaces

| Key                  | Data                                |
| -------------------- | ----------------------------------- |
| `aether.preferences` | Theme, background, widget visibility, user name |
| `aether.tasks`       | Task list array                     |
| `aether.focus`       | Focus session state                 |
| `aether.shortcuts`   | Shortcut dock items                 |
| `aether.widgets`     | Weather cache, quote cache          |
| `aether.background`  | Background image preferences        |
| `aether.audio`       | Volume, selected sound, mute state  |

### Storage Service API

```ts
// services/storageService.ts

async function getItem<T>(key: string): Promise<T | null>;
async function setItem<T>(key: string, value: T): Promise<void>;
async function removeItem(key: string): Promise<void>;
async function clearAll(): Promise<void>;
```

### Persistence Rules

**Required:**
* Auto-save on every meaningful state change
* Debounce writes for frequently-updating state (timer ticks, drag reordering)
* Handle corrupted/missing storage gracefully → fall back to defaults
* Hydrate stores on startup BEFORE first render

**Forbidden:**
* Writing to storage on every timer tick (debounce to every 5 seconds for timer)
* Blocking UI thread during storage operations
* Storing large image blobs in chrome.storage (store URLs only)
* Saving transient animation/hover state

## 7.2. Data Lifecycle

### Startup Flow
```text
New Tab Opened
  → chrome.storage.local.get(['aether.preferences', 'aether.tasks', ...])
  → Hydrate all Zustand stores with stored data
  → If no data → use defaults from constants/defaults.ts
  → Render dashboard with hydrated state
  → Fetch weather/quotes in background (non-blocking)
```

### Shutdown / State Save Flow
```text
User Interaction
  → Zustand store updated synchronously
  → UI re-renders immediately
  → Debounced write queued (300ms)
  → chrome.storage.local.set() called
```

---

# 8. Background System Architecture

The background is the most visually impactful layer and must be handled carefully.

## 8.1. Rendering Layers

```text
Layer 0: Background Image (absolute, full-bleed, bg-cover bg-center)
Layer 1: Gradient Overlay (from-slate-900/60 via-slate-900/40 to-indigo-900/50)
Layer 2: Backdrop Blur (backdrop-blur-sm on the overlay)
Layer 3: Content (z-10+)
```

## 8.2. Loading Strategy

1. On first render, show cached/default background immediately (no flash of white)
2. If a remote URL is selected, load it asynchronously via `new Image()` preloading
3. Once loaded, transition with a 700ms fade
4. Cache the URL (not the image data) in Chrome Storage

## 8.3. Default Backgrounds

Three curated Unsplash nature images:
1. Misty mountains landscape
2. Snowy peaks
3. Valley village

Store URLs in `constants/backgrounds.ts` as an array. Include a bundled fallback WebP for truly offline scenarios.

---

# 9. Animation Architecture

## 9.1. Motion Library

Use **Framer Motion** (imported as `motion` from the `motion` package, v12+) for all animations.

## 9.2. Standard Animation Patterns

| Pattern          | Config                                                         | Use Case                |
| ---------------- | -------------------------------------------------------------- | ----------------------- |
| Fade In          | `initial={{ opacity: 0 }} animate={{ opacity: 1 }} duration: 0.8` | Component mount         |
| Slide Up         | `initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}` | Cards, quotes           |
| Slide From Right | `initial={{ x: 400 }} animate={{ x: 0 }} exit={{ x: 400 }}`   | Sidebars, panels        |
| Scale            | `initial={{ scale: 0 }} animate={{ scale: 1 }} spring`        | Buttons, badges         |
| Staggered        | Parent: `staggerChildren: 0.1` / Children: `variants`         | Lists, dock icons       |

## 9.3. Animation Rules

**Required:**
* All animations use Framer Motion (not raw CSS transitions) for consistency
* Spring physics for natural motion feel (damping: 25, stiffness: 300)
* Exit animations via `AnimatePresence`
* `reducedMotion` preference must be respected

**Forbidden:**
* Heavy animation chains (>3 sequential animations)
* Layout-thrashing animations (avoid animating `width`/`height`)
* Animations that block user interaction
* Flashy/bouncy/gamified motion

---

# 10. External Service Integration

| Service         | Endpoint / Method               | Cache Duration | Fallback                |
| --------------- | ------------------------------- | -------------- | ----------------------- |
| OpenWeather API | `api.openweathermap.org/data/2.5/weather` | 30 min         | Show cached or "—"      |
| Quotes          | Embedded JSON array (MVP)       | 24 hours       | Cycle through embedded  |
| Unsplash        | Direct image URLs               | N/A            | Bundled fallback image  |
| Gemini API      | Future scope                    | N/A            | UI shell only           |

### API Integration Rules

**Required:**
* All external calls are async and non-blocking
* Timeout of 5 seconds on all HTTP requests
* Cache responses in Chrome Storage
* Graceful fallback for offline/error states

**Forbidden:**
* Blocking dashboard render on API response
* Polling more frequently than every 30 minutes
* Making API calls without checking cache first
* Exposing API keys in client-side code (use Plasmo env vars)

---

# 11. Performance Architecture

## 11.1. Bundle Size Targets

* Total extension bundle: < 500KB (excluding images/sounds)
* Initial JS payload: < 200KB gzipped
* No single dependency > 50KB

## 11.2. Render Priority

```text
Priority 1 (Immediate):  Background + Clock + Greeting + FocusInput
Priority 2 (Fast):       ThemeToggle + Floating buttons
Priority 3 (Progressive): TodoList + Pomodoro + MusicPlayer
Priority 4 (Lazy):       CalendarWidget + HabitTracker + Weather + Quotes
Priority 5 (Deferred):   AISidebar (render trigger button, lazy-load panel)
```

## 11.3. Optimization Strategies

* **Code splitting** via React.lazy() for side panels (Settings, AI, Onboarding)
* **Memoization** with React.memo() for static widgets (Clock, Greeting)
* **Debouncing** for storage writes and input events
* **Image preloading** for background transitions
* **GPU-friendly animations** (transform + opacity only)

---

# 12. Chrome Extension Specifics

## 12.1. Manifest Permissions (Minimal)

```json
{
  "permissions": ["storage"],
  "optional_permissions": ["geolocation"]
}
```

* `storage` — Required for chrome.storage.local
* `geolocation` — Optional, for weather location (can fallback to manual city input)

## 12.2. Chrome Extension Constraints

* New Tab Override replaces `chrome://newtab`
* Must load fast — users open new tabs frequently
* Must work in incognito mode (with storage limitations)
* Must handle chrome.storage quota limits (5MB for `local`, 100KB for `sync`)
* No content scripts needed
* No background service worker needed for MVP (optional for timer persistence)

---

# 13. Offline Support

| Feature          | Offline? | Notes                               |
| ---------------- | -------- | ----------------------------------- |
| Clock            | ✅ Yes   | Uses system time                    |
| Greeting         | ✅ Yes   | Uses system time + stored name      |
| Focus Input      | ✅ Yes   | Stored locally                      |
| Todo List        | ✅ Yes   | Stored locally                      |
| Pomodoro Timer   | ✅ Yes   | Stored locally                      |
| Habit Tracker    | ✅ Yes   | Stored locally                      |
| Shortcuts Dock   | ✅ Yes   | Stored locally                      |
| Theme Toggle     | ✅ Yes   | Stored locally                      |
| Settings         | ✅ Yes   | Stored locally                      |
| Weather Widget   | ⚠️ Partial | Shows cached data or placeholder  |
| Quotes           | ✅ Yes   | Uses embedded quote array           |
| Dynamic Backgrounds | ⚠️ Partial | Shows cached URL or bundled fallback |
| AI Assistant     | ❌ No    | Requires API (future scope)         |
| Music Player     | ⚠️ Partial | Bundled sounds work offline; streaming doesn't |

---

# 14. Security & Privacy

## Required

* Store minimal user data (name, preferences, tasks — all local)
* Local-first persistence (no cloud by default)
* Transparent permissions (only `storage`, optionally `geolocation`)
* No hidden telemetry, analytics, or tracking

## Forbidden

* Selling or transmitting user data
* Collecting browsing history
* Background processes that track user activity
* Requesting unnecessary Chrome permissions
* Storing sensitive data (passwords, tokens) in chrome.storage

---

# 15. Error Handling Strategy

All errors should be handled gracefully without disrupting the calm UX:

| Error Type             | Handling                                              |
| ---------------------- | ----------------------------------------------------- |
| Storage read failure   | Fall back to default values                           |
| Storage write failure  | Retry once, then silently fail (state still in memory) |
| Weather API failure    | Show cached data or hide widget gracefully            |
| Quote API failure      | Show embedded fallback quote                          |
| Background load failure | Show bundled fallback or solid gradient               |
| Audio playback blocked | Show muted state, no error popup                      |
| Network offline        | All local features work normally                      |

**Never show:** Error modals, red banners, stack traces, or aggressive retry dialogs.

---

# 16. Future Architecture Scope (NOT MVP)

* Cross-device sync via `chrome.storage.sync`
* AI assistant sidebar (Gemini API integration)
* Cloud backup to Supabase
* Smart scheduling / focus recommendations
* Team focus rooms
* Google Calendar integration
* Spotify Connect for real music playback
* Widget drag-and-drop customization
