# AETHER — API & Service Layer Specification

> **Last Updated:** May 15, 2026
> **Status:** MVP Implementation Specification

---

# 1. Architecture Overview

AETHER is a **local-first Chrome Extension**. There is no traditional REST API backend for the MVP. Instead, the "API" is an internal **service layer** that abstracts:

1. **Chrome Storage** read/write operations
2. **External HTTP API** calls (weather, quotes)
3. **HTML5 Audio API** controls
4. **Browser APIs** (geolocation, timers)

```text
UI Components
  → Zustand Stores (reactive state)
  → Service Layer (business logic + I/O)
  → Chrome Storage API / External HTTP APIs
```

All service functions are **async** and follow a consistent response pattern.

---

# 2. Internal Response Format

All service functions return typed values directly. Error handling is done via try/catch at the call site.

### Success Pattern

```ts
// Services return data directly
const tasks: Task[] = await taskService.getTasks();
const weather: WeatherData | null = await weatherService.fetch();
```

### Error Pattern

```ts
// Errors are caught and handled gracefully
try {
  const weather = await weatherService.fetch();
} catch (error) {
  // Fall back to cached data or null
  console.warn('Weather fetch failed:', error);
  return cachedWeather ?? null;
}
```

**Rule:** Services should NEVER throw errors that crash the UI. All public methods must handle failures internally and return sensible defaults.

---

# 3. Storage Service

**File:** `src/services/storageService.ts`

The foundational service that wraps `chrome.storage.local` with type safety, error handling, and convenience methods.

### API

```ts
// Generic typed storage operations
async function get<T>(key: string): Promise<T | null>;
async function set<T>(key: string, value: T): Promise<void>;
async function remove(key: string): Promise<void>;
async function clearAll(): Promise<void>;

// Batch operations
async function getMultiple(keys: string[]): Promise<Record<string, unknown>>;
async function setMultiple(items: Record<string, unknown>): Promise<void>;
```

### Storage Key Constants

**File:** `src/constants/storageKeys.ts`

```ts
export const STORAGE_KEYS = {
  PREFERENCES: 'aether.preferences',
  TASKS: 'aether.tasks',
  FOCUS: 'aether.focus',
  SHORTCUTS: 'aether.shortcuts',
  WIDGETS: 'aether.widgets',
  BACKGROUND: 'aether.background',
  AUDIO: 'aether.audio',
} as const;
```

### Implementation Notes

* Use `chrome.storage.local.get()` and `chrome.storage.local.set()` under the hood
* Wrap in try/catch; return `null` on read failure, silently retry once on write failure
* All operations are non-blocking (async/await)
* For development outside Chrome Extension context, provide a localStorage fallback adapter

---

# 4. Preferences Service

**File:** `src/services/preferencesService.ts`

Manages dashboard customization and user settings.

### API

```ts
async function getPreferences(): Promise<UserPreferences>;
async function savePreferences(prefs: Partial<UserPreferences>): Promise<void>;
async function resetPreferences(): Promise<void>;
```

### UserPreferences Type

```ts
type UserPreferences = {
  theme: 'dark' | 'light' | 'system';
  accentColor: string;                    // CSS color value
  backgroundMode: 'image' | 'video' | 'gradient';
  blurIntensity: number;                  // 0–20 (CSS blur px)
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
};
```

### Default Values

```ts
const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'dark',
  accentColor: '#06b6d4',                // Cyan-500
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

# 5. Task Service

**File:** `src/services/taskService.ts`

Lightweight local task management.

### API

```ts
async function getTasks(): Promise<Task[]>;
async function createTask(title: string): Promise<Task>;
async function updateTask(id: string, updates: Partial<Task>): Promise<Task>;
async function deleteTask(id: string): Promise<void>;
async function reorderTasks(orderedIds: string[]): Promise<void>;
async function clearCompleted(): Promise<void>;
```

### Task Type

```ts
type Task = {
  id: string;           // UUID v4
  title: string;        // Max 200 characters
  completed: boolean;
  createdAt: number;     // Unix timestamp ms
  order: number;         // 0-based position
};
```

### Default Tasks (First Load)

```ts
const DEFAULT_TASKS: Task[] = [
  { id: '1', title: 'Welcome to Aether ✨', completed: false, createdAt: Date.now(), order: 0 },
  { id: '2', title: 'Set your daily focus above', completed: false, createdAt: Date.now(), order: 1 },
  { id: '3', title: 'Explore the dashboard widgets', completed: false, createdAt: Date.now(), order: 2 },
];
```

### Business Rules

* Tasks are stored as a flat array in `aether.tasks`
* Maximum 50 tasks (soft limit; warn user, don't enforce hard block)
* Task creation generates a UUID via `crypto.randomUUID()` or a helper
* `reorderTasks` receives the full ordered ID array and re-assigns `order` values
* Debounce storage writes for rapid add/delete operations (300ms)

---

# 6. Focus Service

**File:** `src/services/focusService.ts`

Handles Pomodoro timer sessions and daily focus goal.

### API

```ts
async function getFocusState(): Promise<FocusSession>;
async function setFocusTask(task: string): Promise<void>;
async function toggleFocusComplete(): Promise<void>;
async function startTimer(duration?: number): Promise<void>;
async function pauseTimer(): Promise<void>;
async function resumeTimer(): Promise<void>;
async function resetTimer(): Promise<void>;
async function tickTimer(): Promise<FocusSession>;
```

### FocusSession Type

```ts
type FocusSession = {
  activeTask: string;         // The user's main focus text
  isCompleted: boolean;       // Whether the focus task is marked done
  isRunning: boolean;         // Timer actively counting down
  startedAt: number | null;   // Unix timestamp when started/resumed
  duration: number;           // Total session in seconds (default: 1500)
  remainingTime: number;      // Seconds remaining
  mode: 'focus' | 'break';   // Current phase
};
```

### Default Values

```ts
const DEFAULT_FOCUS: FocusSession = {
  activeTask: '',
  isCompleted: false,
  isRunning: false,
  startedAt: null,
  duration: 1500,           // 25 minutes
  remainingTime: 1500,
  mode: 'focus',
};
```

### Timer Implementation Notes

**Critical: Timer Drift Prevention**

Do NOT use naive `setInterval` counting. Instead:

```ts
// CORRECT: Calculate elapsed time from timestamps
const tick = () => {
  const now = Date.now();
  const elapsed = Math.floor((now - startedAt) / 1000);
  const remaining = Math.max(0, duration - elapsed);
  setRemainingTime(remaining);
};

// Run tick every second for display, but use timestamp delta for accuracy
```

* Persist `startedAt` and `duration` to Chrome Storage
* On tab reopen: recalculate `remainingTime` from `Date.now() - startedAt`
* If timer expired while tab was closed: show completion state
* Debounce storage writes for timer state (every 5 seconds, not every tick)

### Break Mode

When a focus session completes:
1. `mode` transitions from `'focus'` to `'break'`
2. `remainingTime` resets to break duration (default: 5 minutes / 300 seconds)
3. User manually starts the break timer
4. After break completes, reset to focus mode

---

# 7. Shortcut Service

**File:** `src/services/shortcutService.ts`

Manages the quick-access dock links.

### API

```ts
async function getShortcuts(): Promise<Shortcut[]>;
async function createShortcut(data: Omit<Shortcut, 'id' | 'order'>): Promise<Shortcut>;
async function updateShortcut(id: string, data: Partial<Shortcut>): Promise<Shortcut>;
async function deleteShortcut(id: string): Promise<void>;
async function reorderShortcuts(orderedIds: string[]): Promise<void>;
```

### Shortcut Type

```ts
type Shortcut = {
  id: string;           // UUID
  title: string;        // Display label (e.g., "Gmail")
  url: string;          // Destination URL
  icon?: string;        // Lucide icon name (e.g., "mail", "calendar")
  color?: string;       // Gradient CSS class or color value
  order: number;        // Dock position (0-based)
};
```

### Default Shortcuts

```ts
const DEFAULT_SHORTCUTS: Shortcut[] = [
  { id: '1', title: 'Mail',     url: 'https://mail.google.com',   icon: 'mail',     color: 'from-blue-500 to-blue-600',    order: 0 },
  { id: '2', title: 'Calendar', url: 'https://calendar.google.com', icon: 'calendar', color: 'from-purple-500 to-purple-600', order: 1 },
  { id: '3', title: 'Notes',    url: 'https://keep.google.com',   icon: 'sticky-note', color: 'from-emerald-500 to-emerald-600', order: 2 },
  { id: '4', title: 'Music',    url: 'https://music.youtube.com', icon: 'music',    color: 'from-pink-500 to-pink-600',    order: 3 },
  { id: '5', title: 'GitHub',   url: 'https://github.com',        icon: 'github',   color: 'from-slate-500 to-slate-600',  order: 4 },
  { id: '6', title: 'Settings', url: '#settings',                 icon: 'settings', color: 'from-gray-500 to-gray-600',    order: 5 },
];
```

---

# 8. Background Service

**File:** `src/services/backgroundService.ts`

Controls the dashboard visual atmosphere.

### API

```ts
async function getBackground(): Promise<BackgroundPreferences>;
async function setBackground(url: string): Promise<void>;
async function preloadImage(url: string): Promise<boolean>;
function getPresetBackgrounds(): BackgroundPreset[];
```

### Types

```ts
type BackgroundPreferences = {
  sourceType: 'preset' | 'custom';
  currentUrl: string;
  overlayOpacity: number;     // 0.0 – 1.0
  blurEnabled: boolean;
  vignetteEnabled: boolean;
};

type BackgroundPreset = {
  id: string;
  url: string;
  thumbnailUrl: string;
  label: string;
};
```

### Preset Backgrounds

```ts
const PRESET_BACKGROUNDS: BackgroundPreset[] = [
  {
    id: 'misty-mountains',
    url: 'https://images.unsplash.com/photo-...?w=1920&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-...?w=200&q=60',
    label: 'Misty Mountains',
  },
  {
    id: 'snowy-peaks',
    url: 'https://images.unsplash.com/photo-...?w=1920&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-...?w=200&q=60',
    label: 'Snowy Peaks',
  },
  {
    id: 'valley-village',
    url: 'https://images.unsplash.com/photo-...?w=1920&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-...?w=200&q=60',
    label: 'Valley Village',
  },
];
```

### Image Preloading

```ts
async function preloadImage(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}
```

---

# 9. Weather Service

**File:** `src/services/weatherService.ts`

External weather data integration.

### API

```ts
async function fetchWeather(location?: string): Promise<WeatherData | null>;
async function getCachedWeather(): Promise<WeatherCache | null>;
```

### Types

```ts
type WeatherData = {
  temperature: number;        // Current temp in Fahrenheit
  temperatureCelsius: number; // Current temp in Celsius
  condition: string;          // "Partly Cloudy", "Sunny", etc.
  icon: string;               // OpenWeather icon code
  high: number;
  low: number;
  location: string;
};

type WeatherCache = {
  data: WeatherData;
  cachedAt: number;           // Unix timestamp
};
```

### Implementation Notes

* Use OpenWeather Free API: `https://api.openweathermap.org/data/2.5/weather`
* API key stored via Plasmo environment variable: `process.env.PLASMO_PUBLIC_WEATHER_API_KEY`
* Cache response in `aether.widgets.weather` for 30 minutes
* Before fetching, check cache age. If < 30 min, return cached data
* On fetch failure: return cached data if available, otherwise return `null`
* Location: use browser geolocation (with permission) or default city from settings
* Timeout: 5 seconds max

### Response Mapping

```ts
// Map OpenWeather API response to our WeatherData type
function mapOpenWeatherResponse(raw: OpenWeatherResponse): WeatherData {
  return {
    temperature: Math.round(raw.main.temp),
    temperatureCelsius: Math.round((raw.main.temp - 32) * 5 / 9),
    condition: raw.weather[0].description,
    icon: raw.weather[0].icon,
    high: Math.round(raw.main.temp_max),
    low: Math.round(raw.main.temp_min),
    location: raw.name,
  };
}
```

### MVP Fallback

For initial development without an API key, provide mock data:

```ts
const MOCK_WEATHER: WeatherData = {
  temperature: 72,
  temperatureCelsius: 22,
  condition: 'Partly Cloudy',
  icon: '02d',
  high: 78,
  low: 65,
  location: 'San Francisco',
};
```

---

# 10. Quote Service

**File:** `src/services/quoteService.ts`

Daily motivational quote management.

### API

```ts
function getDailyQuote(): Quote;
function getRandomQuote(): Quote;
function getAllQuotes(): Quote[];
```

### Quote Type

```ts
type Quote = {
  text: string;
  author: string;
};
```

### Embedded Quotes Array

**File:** `src/constants/quotes.ts`

Include at minimum 30 curated, calm, motivational quotes. Examples:

```ts
const QUOTES: Quote[] = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Small steps every day.", author: "Unknown" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "Focus on what matters. Let go of what doesn't.", author: "Unknown" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  // ... 25+ more quotes
];
```

### Daily Rotation Logic

```ts
function getDailyQuote(): Quote {
  // Use the date as a deterministic seed
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );
  const index = dayOfYear % QUOTES.length;
  return QUOTES[index];
}
```

---

# 11. Audio Service

**File:** `src/services/audioService.ts`

Controls ambient sound playback.

### API

```ts
function play(sound: string): void;
function pause(): void;
function stop(): void;
function setVolume(volume: number): void;     // 0.0 – 1.0
function getCurrentState(): AudioState;
```

### AudioPreferences Type

```ts
type AudioPreferences = {
  volume: number;              // 0.0 – 1.0
  selectedSound: string;      // Sound identifier
  autoplayEnabled: false;     // ALWAYS false — never changed
  muted: boolean;
};
```

### Available Sounds

```ts
const AMBIENT_SOUNDS = [
  { id: 'lofi',    label: 'Lo-Fi Beats',    file: '/assets/sounds/lofi.mp3' },
  { id: 'rain',    label: 'Rain',           file: '/assets/sounds/rain.mp3' },
  { id: 'nature',  label: 'Nature Sounds',  file: '/assets/sounds/nature.mp3' },
] as const;
```

### Implementation Notes

* Use HTML5 Audio API (`new Audio()`)
* Audio object should be a singleton managed by the service
* Loop: set `audio.loop = true` for ambient sounds
* **CRITICAL:** Audio playback MUST require explicit user click. Never autoplay.
* On pause: maintain current position for resume
* On stop: reset to beginning
* Volume changes apply immediately to the Audio object

---

# 12. Internal Error Codes

| Code                      | Meaning                            | Recovery Action             |
| ------------------------- | ---------------------------------- | --------------------------- |
| `STORAGE_READ_ERROR`      | Failed to read from chrome.storage | Return default values       |
| `STORAGE_WRITE_ERROR`     | Failed to write to chrome.storage  | Retry once, then silently fail |
| `INVALID_DATA`            | Data shape doesn't match type      | Reset to defaults           |
| `FOCUS_SESSION_INVALID`   | Corrupted timer state              | Reset focus session          |
| `BACKGROUND_LOAD_FAILED`  | Image URL failed to load           | Show fallback gradient      |
| `WEATHER_FETCH_FAILED`    | Weather API error/timeout          | Show cached or placeholder  |
| `WEATHER_LOCATION_DENIED` | Geolocation permission denied      | Use default city            |
| `AUDIO_PLAYBACK_DENIED`   | Browser blocked audio playback     | Show muted state            |
| `NETWORK_UNAVAILABLE`     | No internet connection             | All local features work     |
| `PERMISSION_DENIED`       | Missing Chrome permission          | Request permission or degrade |
| `STORAGE_QUOTA_EXCEEDED`  | chrome.storage limit reached       | Clear old caches            |

---

# 13. Performance Requirements

### Required

* Dashboard state restoration: < 100ms
* First meaningful paint: < 200ms
* Progressive widget loading: staggered over 500ms
* Storage reads: non-blocking, parallel
* API responses: cached when possible
* All network calls: timeout at 5 seconds

### Forbidden

* Synchronous storage operations
* Heavy startup network requests
* Large API response payloads
* Polling intervals < 30 minutes
* Blocking UI while saving

---

# 14. Security & Privacy

### Required

* API keys stored in Plasmo environment variables, not hardcoded
* All external calls over HTTPS
* Minimal Chrome permissions (`storage` only; `geolocation` optional)
* Local-first data — nothing sent to external servers except API calls
* No analytics, telemetry, or tracking

### Forbidden

* Exposing API keys in client-side bundles (use `PLASMO_PUBLIC_` prefix for safe keys only)
* Storing passwords or authentication tokens
* Hidden background data collection
* Third-party tracking scripts

---

# 15. Future Cloud API (NOT MVP)

When user accounts and cloud sync are added:

```text
Base URL: https://api.aether.app/v1

Endpoints:
  POST   /auth/register
  POST   /auth/login
  GET    /sync/pull
  POST   /sync/push
  GET    /ai/suggest
  POST   /ai/chat
```

These are intentionally **not implemented** in the MVP. The architecture should be designed so that adding a sync layer later is straightforward (service layer abstraction makes this possible).
