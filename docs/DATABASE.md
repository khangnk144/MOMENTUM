# AETHER — Data Models & Persistence Specification

> **Last Updated:** May 15, 2026

---

# 1. Overview

AETHER uses a **local-first persistence architecture** powered by `chrome.storage.local`. There is no backend database for the MVP.

**Key Characteristics:**

* No SQL, no ORM, no database server
* All data stored as JSON in Chrome Storage
* Namespaced keys prevent collisions
* Zustand stores hydrate from Chrome Storage on startup
* State changes persist via debounced writes

---

# 2. Storage Architecture

```text
Chrome Extension
    │
    ├── React Component Layer
    │     └── Reads from Zustand stores (synchronous, reactive)
    │
    ├── Zustand Store Layer
    │     └── In-memory state with persist middleware
    │
    ├── Storage Service Layer
    │     └── Abstracts chrome.storage.local API
    │
    └── chrome.storage.local
          └── Namespaced JSON key-value pairs
```

### Data Flow

```text
WRITE: User Action → Zustand .set() → Persist Middleware → Debounce (300ms) → chrome.storage.local.set()
READ:  Tab Open → chrome.storage.local.get() → Hydrate Zustand stores → React renders from stores
```

---

# 3. Storage Keys

All keys are namespaced with `aether.` prefix to avoid collisions with other extensions.

| Key                    | Type                   | Description                          |
| ---------------------- | ---------------------- | ------------------------------------ |
| `aether.preferences`  | `UserPreferences`      | Theme, user name, widget visibility  |
| `aether.tasks`        | `Task[]`               | Todo list items                      |
| `aether.focus`        | `FocusSession`         | Focus task + Pomodoro timer state    |
| `aether.shortcuts`    | `Shortcut[]`           | Quick shortcuts dock items           |
| `aether.background`   | `BackgroundPreferences`| Background image configuration       |
| `aether.audio`        | `AudioPreferences`     | Music player settings                |
| `aether.weather`      | `WeatherCache`         | Cached weather API response          |
| `aether.quote`        | `QuoteCache`           | Cached daily quote                   |
| `aether.habits`       | `HabitDay`             | Today's habit completion state       |
| `aether.onboarding`   | `OnboardingState`      | Onboarding completion flag           |
| `aether.lastVisit`    | `number`               | Timestamp for welcome-back logic     |

---

# 4. Data Model: UserPreferences

Stores global dashboard configuration.

### TypeScript Definition

```ts
type UserPreferences = {
  theme: 'dark' | 'light' | 'system';
  accentColor: string;                    // CSS color, e.g., '#06b6d4'
  backgroundMode: 'image' | 'video' | 'gradient';
  blurIntensity: number;                  // 0–20 (backdrop-blur px value)
  widgetVisibility: {
    weather: boolean;
    quotes: boolean;
    calendar: boolean;
    music: boolean;
    habits: boolean;
    pomodoro: boolean;
  };
  reducedMotion: boolean;
  userName: string;                       // User's display name
};
```

### Field Reference

| Field              | Type      | Default              | Constraints                      |
| ------------------ | --------- | -------------------- | -------------------------------- |
| `theme`            | Enum      | `'dark'`             | `'dark' \| 'light' \| 'system'` |
| `accentColor`      | String    | `'#06b6d4'`          | Valid CSS color                  |
| `backgroundMode`   | Enum      | `'image'`            | `'image' \| 'video' \| 'gradient'` |
| `blurIntensity`    | Number    | `4`                  | 0–20                            |
| `widgetVisibility` | Object    | All `true`           | Boolean per widget               |
| `reducedMotion`    | Boolean   | `false`              | Respects `prefers-reduced-motion` |
| `userName`         | String    | `'User'`             | Max 50 characters                |

### Default Values

```ts
const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'dark',
  accentColor: '#06b6d4',
  backgroundMode: 'image',
  blurIntensity: 4,
  widgetVisibility: {
    weather: true,
    quotes: true,
    calendar: true,
    music: true,
    habits: true,
    pomodoro: true,
  },
  reducedMotion: false,
  userName: 'User',
};
```

---

# 5. Data Model: Task

Simple lightweight todo item.

### TypeScript Definition

```ts
type Task = {
  id: string;              // UUID v4
  title: string;           // Task text content
  completed: boolean;      // Completion state
  createdAt: number;       // Unix timestamp (milliseconds)
  order: number;           // 0-based position for drag-and-drop
};
```

### Field Reference

| Field       | Type      | Default      | Constraints                     |
| ----------- | --------- | ------------ | ------------------------------- |
| `id`        | String    | Generated    | UUID v4 via `crypto.randomUUID()` |
| `title`     | String    | —            | Required, max 200 characters    |
| `completed` | Boolean   | `false`      | —                               |
| `createdAt` | Number    | `Date.now()` | Unix timestamp ms               |
| `order`     | Number    | Auto         | 0-based, no gaps                |

### Default Data (First Load)

```ts
const DEFAULT_TASKS: Task[] = [
  { id: crypto.randomUUID(), title: 'Welcome to Aether ✨', completed: false, createdAt: Date.now(), order: 0 },
  { id: crypto.randomUUID(), title: 'Set your daily focus above', completed: false, createdAt: Date.now(), order: 1 },
  { id: crypto.randomUUID(), title: 'Explore the dashboard widgets', completed: false, createdAt: Date.now(), order: 2 },
];
```

### Business Rules

* Maximum 50 tasks (soft limit — show warning, don't block)
* Completing a task does NOT remove it from the list
* Deleting a task removes it permanently
* Reordering updates the `order` field for all affected tasks
* Tasks persist across tab closes / browser restarts

---

# 6. Data Model: FocusSession

Tracks the active productivity session and Pomodoro timer.

### TypeScript Definition

```ts
type FocusSession = {
  activeTask: string;            // User's main focus text
  isCompleted: boolean;          // Whether focus task is marked done
  isRunning: boolean;            // Timer actively counting down
  startedAt: number | null;      // Unix timestamp ms when started/resumed
  duration: number;              // Total session in seconds
  remainingTime: number;         // Seconds remaining
  mode: 'focus' | 'break';      // Current phase
  completedSessions: number;     // Count of completed focus sessions today
};
```

### Field Reference

| Field               | Type      | Default    | Constraints                        |
| ------------------- | --------- | ---------- | ---------------------------------- |
| `activeTask`        | String    | `''`       | Max 200 characters                 |
| `isCompleted`       | Boolean   | `false`    | —                                  |
| `isRunning`         | Boolean   | `false`    | —                                  |
| `startedAt`         | Number?   | `null`     | Unix timestamp ms or null          |
| `duration`          | Number    | `1500`     | Seconds (1500 = 25 min)            |
| `remainingTime`     | Number    | `1500`     | Seconds, 0 ≤ remaining ≤ duration  |
| `mode`              | Enum      | `'focus'`  | `'focus' \| 'break'`              |
| `completedSessions` | Number    | `0`        | Resets daily                       |

### Default Values

```ts
const DEFAULT_FOCUS: FocusSession = {
  activeTask: '',
  isCompleted: false,
  isRunning: false,
  startedAt: null,
  duration: 1500,
  remainingTime: 1500,
  mode: 'focus',
  completedSessions: 0,
};
```

### Timer State Recovery

On tab reopen, if `isRunning === true` and `startedAt !== null`:

```ts
const elapsed = Math.floor((Date.now() - startedAt) / 1000);
const remaining = Math.max(0, duration - elapsed);

if (remaining === 0) {
  // Timer completed while tab was closed
  isRunning = false;
  completedSessions += 1;
  mode = 'break';
  remainingTime = 300; // 5-minute break
} else {
  remainingTime = remaining;
  // Timer continues from where it should be
}
```

---

# 7. Data Model: Shortcut

Stores quick-access website shortcuts for the dock.

### TypeScript Definition

```ts
type Shortcut = {
  id: string;           // UUID
  title: string;        // Display label
  url: string;          // Destination URL
  icon: string;         // Lucide icon name
  color: string;        // Tailwind gradient classes
  order: number;        // Dock position (0-based)
};
```

### Field Reference

| Field   | Type   | Default   | Constraints                           |
| ------- | ------ | --------- | ------------------------------------- |
| `id`    | String | Generated | UUID                                  |
| `title` | String | —         | Required, max 20 characters           |
| `url`   | String | —         | Required, valid URL or `#settings`    |
| `icon`  | String | `'link'`  | Lucide React icon name                |
| `color` | String | —         | Tailwind gradient class string        |
| `order` | Number | Auto      | 0-based                               |

### Default Shortcuts

```ts
const DEFAULT_SHORTCUTS: Shortcut[] = [
  { id: '1', title: 'Mail',     url: 'https://mail.google.com',      icon: 'mail',        color: 'from-blue-500 to-blue-600',    order: 0 },
  { id: '2', title: 'Calendar', url: 'https://calendar.google.com',  icon: 'calendar',    color: 'from-purple-500 to-purple-600', order: 1 },
  { id: '3', title: 'Notes',    url: 'https://keep.google.com',      icon: 'sticky-note', color: 'from-emerald-500 to-emerald-600', order: 2 },
  { id: '4', title: 'Music',    url: 'https://music.youtube.com',    icon: 'music',       color: 'from-pink-500 to-pink-600',    order: 3 },
  { id: '5', title: 'GitHub',   url: 'https://github.com',           icon: 'github',      color: 'from-slate-500 to-slate-600',  order: 4 },
  { id: '6', title: 'Settings', url: '#settings',                    icon: 'settings',    color: 'from-gray-500 to-gray-600',    order: 5 },
];
```

---

# 8. Data Model: BackgroundPreferences

Controls the dashboard background visual layer.

### TypeScript Definition

```ts
type BackgroundPreferences = {
  sourceType: 'preset' | 'custom';
  currentUrl: string;
  overlayOpacity: number;
  blurEnabled: boolean;
  vignetteEnabled: boolean;
};
```

### Field Reference

| Field            | Type    | Default                    | Constraints         |
| ---------------- | ------- | -------------------------- | ------------------- |
| `sourceType`     | Enum    | `'preset'`                 | `'preset' \| 'custom'` |
| `currentUrl`     | String  | First preset URL           | Valid image URL      |
| `overlayOpacity` | Number  | `0.5`                      | 0.0–1.0             |
| `blurEnabled`    | Boolean | `true`                     | —                   |
| `vignetteEnabled`| Boolean | `true`                     | —                   |

### Preset Backgrounds

Three curated Unsplash nature images (URLs stored in `constants/backgrounds.ts`):

1. **Misty Mountains** — Cinematic mountain landscape at sunrise
2. **Snowy Peaks** — Snow-covered mountain range
3. **Valley Village** — Peaceful village nestled in a green valley

---

# 9. Data Model: AudioPreferences

Stores ambient music settings.

### TypeScript Definition

```ts
type AudioPreferences = {
  volume: number;              // 0.0 – 1.0
  selectedSound: string;      // Sound ID from AMBIENT_SOUNDS
  autoplayEnabled: false;     // ALWAYS false — literal type, never changeable
  muted: boolean;
};
```

### Field Reference

| Field             | Type    | Default    | Constraints                     |
| ----------------- | ------- | ---------- | ------------------------------- |
| `volume`          | Number  | `0.5`      | 0.0–1.0                        |
| `selectedSound`   | String  | `'lofi'`   | Must match AMBIENT_SOUNDS id   |
| `autoplayEnabled` | Literal | `false`    | **ALWAYS false. Never change.** |
| `muted`           | Boolean | `false`    | —                               |

### Available Sounds

| ID       | Label           | File Path                    |
| -------- | --------------- | ---------------------------- |
| `lofi`   | Lo-Fi Beats     | `/assets/sounds/lofi.mp3`    |
| `rain`   | Rain            | `/assets/sounds/rain.mp3`    |
| `nature` | Nature Sounds   | `/assets/sounds/nature.mp3`  |

---

# 10. Data Model: WeatherCache

Caches weather API responses to minimize API calls.

### TypeScript Definition

```ts
type WeatherCache = {
  data: {
    temperature: number;         // Fahrenheit
    temperatureCelsius: number;  // Celsius
    condition: string;           // "Partly Cloudy", "Sunny", etc.
    icon: string;                // OpenWeather icon code
    high: number;                // Fahrenheit
    low: number;                 // Fahrenheit
    location: string;            // City name
  };
  cachedAt: number;              // Unix timestamp ms
};
```

### Cache Rules

* Cache duration: **30 minutes** (1,800,000 ms)
* Before fetching, check: `Date.now() - cachedAt < 1_800_000`
* If cache is fresh, return cached data without API call
* If cache is stale, fetch new data, update cache
* If fetch fails, return stale cache (better than nothing)
* If no cache exists and fetch fails, return `null` (widget shows placeholder)

---

# 11. Data Model: QuoteCache

Stores the currently displayed quote.

### TypeScript Definition

```ts
type QuoteCache = {
  text: string;
  author: string;
  cachedAt: number;      // Unix timestamp ms
  dayOfYear: number;     // 1–366, used for daily rotation
};
```

### Rotation Rule

* One quote per calendar day
* Use day-of-year as index into the embedded quotes array
* `dayOfYear % QUOTES.length` ensures cycling
* Cache the quote with its `dayOfYear` — only refresh when day changes

---

# 12. Data Model: HabitDay

Tracks today's habit completions.

### TypeScript Definition

```ts
type Habit = {
  id: string;
  label: string;
  icon: string;           // Emoji or Lucide icon name
  color: string;          // Tailwind gradient classes
  completed: boolean;
};

type HabitDay = {
  date: string;           // ISO date string: "2026-05-15"
  habits: Habit[];
};
```

### Default Habits

```ts
const DEFAULT_HABITS: Habit[] = [
  { id: 'hydrate',  label: 'Hydrate',  icon: '💧', color: 'from-blue-400 to-blue-500',    completed: false },
  { id: 'exercise', label: 'Exercise', icon: '🏋️', color: 'from-orange-400 to-orange-500', completed: false },
  { id: 'read',     label: 'Read',     icon: '📖', color: 'from-emerald-400 to-emerald-500', completed: false },
  { id: 'meditate', label: 'Meditate', icon: '🌙', color: 'from-purple-400 to-purple-500',  completed: false },
];
```

### Daily Reset Logic

```ts
function getOrCreateHabitDay(): HabitDay {
  const today = new Date().toISOString().split('T')[0]; // "2026-05-15"
  const stored = await storageService.get<HabitDay>('aether.habits');

  if (stored && stored.date === today) {
    return stored; // Same day — return existing state
  }

  // New day — reset all habits
  return {
    date: today,
    habits: DEFAULT_HABITS.map(h => ({ ...h, completed: false })),
  };
}
```

---

# 13. Data Model: OnboardingState

Tracks onboarding completion.

### TypeScript Definition

```ts
type OnboardingState = {
  completed: boolean;
  completedAt: number | null;    // Unix timestamp ms
};
```

### Business Logic

* On first install: `completed = false` → show onboarding
* After completing step 3 (name entry): `completed = true`, store timestamp
* On reset dashboard: set `completed = false` → re-show onboarding

---

# 14. Chrome Storage Quota

`chrome.storage.local` has a default limit of **5 MB** (can be increased with `unlimitedStorage` permission, but avoid for MVP).

### Estimated Storage Usage

| Key                   | Estimated Size | Notes                      |
| --------------------- | -------------- | -------------------------- |
| `aether.preferences`  | ~500 bytes     | Small JSON object          |
| `aether.tasks`        | ~5 KB          | 50 tasks × ~100 bytes      |
| `aether.focus`        | ~200 bytes     | Small JSON object          |
| `aether.shortcuts`    | ~1 KB          | 6 shortcuts × ~150 bytes   |
| `aether.background`   | ~300 bytes     | URL strings only           |
| `aether.audio`        | ~100 bytes     | Small JSON object          |
| `aether.weather`      | ~500 bytes     | Cached API response        |
| `aether.quote`        | ~300 bytes     | Single quote + metadata    |
| `aether.habits`       | ~500 bytes     | 4 habits + date            |
| `aether.onboarding`   | ~50 bytes      | Boolean + timestamp        |
| `aether.lastVisit`    | ~20 bytes      | Single number              |
| **Total**             | **~8.5 KB**    | Well within 5 MB limit     |

---

# 15. Persistence Rules

## Required

### Auto-Save
All meaningful state changes must persist automatically. The user never clicks a "Save" button for regular interactions.

### Debounced Writes
Frequently-updated state must use debouncing to prevent excessive chrome.storage writes:

| State Type        | Debounce Delay | Reason                           |
| ----------------- | -------------- | -------------------------------- |
| Timer tick        | 5,000 ms       | Ticks every second; batch writes |
| Task reorder      | 300 ms         | Rapid drag-and-drop              |
| Preference change | 300 ms         | Slider/toggle changes            |
| Task add/delete   | 300 ms         | Rapid actions                    |
| Focus task text   | 500 ms         | Typing input                     |

### Corruption Recovery
If stored data fails validation (wrong shape, missing fields):
1. Log a warning (not an error modal)
2. Reset that key to its default value
3. Continue app operation normally
4. Preserve other keys that are valid

## Forbidden

* Storing massive serialized state in a single key
* Saving transient animation or hover state
* Writing to storage on every keystroke (debounce!)
* Blocking UI rendering during storage operations
* Storing image/audio binary data (store URLs/paths only)

---

# 16. Data Validation

### Validation Strategy

Each Zustand store's persist middleware should validate data on hydration:

```ts
// Example validation for tasks
function validateTasks(data: unknown): Task[] {
  if (!Array.isArray(data)) return DEFAULT_TASKS;

  return data.filter((item): item is Task =>
    typeof item === 'object' &&
    item !== null &&
    typeof item.id === 'string' &&
    typeof item.title === 'string' &&
    typeof item.completed === 'boolean' &&
    typeof item.createdAt === 'number' &&
    typeof item.order === 'number'
  );
}
```

### Validation Rules

* Always validate data shape on read from Chrome Storage
* Missing fields → merge with defaults (don't discard entire object)
* Extra fields → ignore (forward compatibility)
* Invalid types → fall back to default value for that field
* Empty/null → use full default object

---

# 17. Migration Strategy

For future schema changes:

```ts
// Store a version number with preferences
type StorageWrapper<T> = {
  version: number;
  data: T;
};

// On hydration, check version and migrate if needed
function migrate(stored: StorageWrapper<unknown>): StorageWrapper<UserPreferences> {
  if (stored.version === 1) {
    // Migration logic from v1 → v2
  }
  return stored as StorageWrapper<UserPreferences>;
}
```

### Current Version: `1`

No migrations needed for MVP. This pattern is documented for future use.
