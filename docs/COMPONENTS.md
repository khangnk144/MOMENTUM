# AETHER — Component Specification

> **Last Updated:** May 15, 2026

This document provides exact implementation specifications for every component in the dashboard. Each entry includes props, behavior, styling, animations, and accessibility requirements.

---

# 1. Clock

**File:** `src/components/dashboard/Clock.tsx`

### Purpose
Large, centered live clock — the primary visual anchor of the dashboard.

### Props
None (self-contained).

### Behavior
* Updates every second via `setInterval` (or `requestAnimationFrame`)
* Displays time in 24-hour format: `HH:mm`
* Displays date below: `"Thursday, May 15"` (formatted via `date-fns`)
* Uses system time

### Styling
```tsx
// Clock text
className="text-8xl font-light tracking-tight text-white/90"

// Date text
className="text-lg text-white/50 mt-2 tracking-wide"

// Responsive scaling
// Mobile: text-6xl (via MobileDashboard, 75% scale)
// Tablet: text-7xl
// Desktop: text-8xl
```

### Animation
```tsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.8 }}
>
```

### Accessibility
* `role="timer"` on the clock container
* `aria-label="Current time"` or `aria-live="polite"` for screen readers

---

# 2. Greeting

**File:** `src/components/dashboard/Greeting.tsx`

### Purpose
Personalized time-of-day greeting displayed above the clock.

### Props
```ts
type GreetingProps = {
  name: string;    // User's display name
};
```

### Behavior
* Calculates greeting based on current hour:
  * 0–11: "Good Morning"
  * 12–17: "Good Afternoon"
  * 18–23: "Good Evening"
* Displays: `"Good Morning, {name}."`
* Updates when the time-of-day period changes (check on minute interval, not second)

### Styling
```tsx
className="text-4xl font-light text-white/70 mb-4"
```

### Animation
```tsx
<motion.div
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
```

---

# 3. FocusInput (Focus Task)

**File:** `src/components/focus/FocusInput.tsx`

### Purpose
Central input for the user's main daily focus — the primary interaction point.

### Props
None (reads from `focusStore`).

### Behavior
* Glassmorphic input field with placeholder: `"What is your main focus for today?"`
* Right side: checkmark button to toggle completion
* On completion: text gets a line-through, checkmark turns emerald green
* Focus task text persists in `aether.focus.activeTask`
* Debounce input saves (500ms)

### Styling
```tsx
// Container
className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-6 py-4 w-full max-w-xl mx-auto"

// Input
className="bg-transparent text-white/90 text-lg placeholder:text-white/40 outline-none w-full"

// Completed state
className="line-through text-white/50"

// Checkmark button (incomplete)
className="text-white/50 hover:text-white/70"

// Checkmark button (complete)
className="text-emerald-500"
```

### Animation
* Completion toggle: scale spring on checkmark
* Input focus: subtle border glow (`border-white/30`)

---

# 4. TodoList

**File:** `src/components/tasks/TodoList.tsx`

### Purpose
Interactive task management panel accessed via the right edge floating button.

### Sub-components
* `TodoItem` — Individual task row
* `AddTaskInput` — Input + add button at top

### Behavior
* Add task: Enter key or plus (+) button
* Toggle complete: Checkbox on left side → line-through text
* Delete task: Hover reveals X button (right side, fade-in)
* Reorder: Drag-and-drop (react-dnd)
* Auto-scroll: Custom scrollbar if items overflow
* Initial data: 3 example tasks on first load (from defaults)
* Max display: scrollable container, no max task limit on display

### Styling
```tsx
// Container
className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 w-[280px]"

// Task item
className="flex items-center gap-3 py-2 group"

// Completed task text
className="line-through text-white/40"

// Delete button (shown on hover)
className="opacity-0 group-hover:opacity-100 transition-opacity text-white/40 hover:text-red-400"

// Custom scrollbar (see scrollbar.css)
className="max-h-[300px] overflow-y-auto custom-scrollbar"
```

### Animation
```tsx
// List item enter
<motion.div
  initial={{ opacity: 0, x: -20 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: 20 }}
  transition={{ duration: 0.3 }}
/>
```

---

# 5. PomodoroTimer

**File:** `src/components/widgets/PomodoroTimer.tsx`

### Purpose
25-minute focus timer with circular SVG progress ring.

### Behavior
* Default: 25 minutes (1500 seconds)
* Controls: Play/Pause toggle, Reset button
* Display: `MM:SS` countdown inside circular ring
* Progress: SVG circle with `strokeDasharray`/`strokeDashoffset` animation
* Gradient stroke: cyan → purple
* Timer logic: uses `usePomodoro` hook (timestamp-delta based, NOT naive decrement)
* On complete: mode switches to `'break'` (5 min)

### Styling
```tsx
// Container
className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 w-[280px]"

// SVG ring
// Radius: 80px, stroke-width: 6px
// Background ring: stroke="rgba(255,255,255,0.1)"
// Progress ring: stroke gradient from cyan-500 to purple-500

// Timer text
className="text-3xl font-light text-white/90"

// Control buttons
className="bg-white/10 rounded-2xl p-3 hover:bg-white/20 transition-all"
```

### SVG Progress Ring
```tsx
const circumference = 2 * Math.PI * 80; // radius = 80
const progress = remainingTime / duration;
const offset = circumference * (1 - progress);

<circle
  r="80"
  cx="90"
  cy="90"
  fill="none"
  stroke="url(#progressGradient)"
  strokeWidth="6"
  strokeDasharray={circumference}
  strokeDashoffset={offset}
  strokeLinecap="round"
  transform="rotate(-90 90 90)"
/>
```

---

# 6. WeatherWidget

**File:** `src/components/widgets/WeatherWidget.tsx`

### Purpose
Minimal weather display in the top-right corner.

### Behavior
* Shows: temperature (large), condition text, high/low temps, weather icon
* Data: from `useWeather` hook → `weatherService`
* Fallback: mock data or "—" if offline with no cache

### Styling
```tsx
// Container
className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-4"

// Temperature
className="text-5xl font-light text-white/90"

// Condition
className="text-sm text-white/50"

// High/Low
className="text-xs text-white/40"
```

### Animation
```tsx
// Slide in from right
<motion.div
  initial={{ opacity: 0, x: 30 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ delay: 0.6, duration: 0.5 }}
/>
```

---

# 7. QuoteSection

**File:** `src/components/widgets/QuoteWidget.tsx`

### Purpose
Daily inspirational quote displayed bottom-left.

### Behavior
* Shows one quote per day (deterministic rotation based on day-of-year)
* Displays: sparkle icon, italic quote text, author attribution
* Data: from embedded `constants/quotes.ts`

### Styling
```tsx
// Container
className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 max-w-sm"

// Quote text
className="italic text-white/70 text-sm leading-relaxed"

// Author
className="text-white/50 text-xs mt-2"

// Sparkle icon
className="text-cyan-400 mb-2"
```

### Animation
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.8, duration: 0.6 }}
/>
```

---

# 8. QuickShortcuts (Dock)

**File:** `src/components/layout/ShortcutDock.tsx`

### Purpose
App launcher dock at the bottom left — quick access to favorite sites.

### Behavior
* Displays 6 shortcut icons in a horizontal row
* Each icon: gradient background, Lucide icon, label below
* Click: opens URL in current tab (`window.location.href`) or new tab
* Hover: scale to 110%, brightness increase

### Styling
```tsx
// Dock container
className="flex items-center gap-4 bg-white/5 backdrop-blur-xl rounded-3xl px-6 py-3"

// Individual shortcut
className="flex flex-col items-center gap-1 cursor-pointer"

// Icon circle
className="w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center"
// Each shortcut gets unique gradient: from-blue-500 to-blue-600, from-purple-500, etc.

// Label
className="text-xs text-white/50"
```

### Animation
```tsx
// Staggered entry
// Parent: staggerChildren: 0.1
// Each item: initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}

// Hover
whileHover={{ scale: 1.1 }}
whileTap={{ scale: 0.95 }}
```

---

# 9. MusicPlayer

**File:** `src/components/widgets/MusicPlayer.tsx`

### Purpose
Ambient music player widget accessed via the top-left toggle.

### Behavior
* Controls: Play/Pause, Skip Forward, Skip Back
* Display: Track title, artist, album, gradient album art
* Progress bar: animated gradient fill
* Audio: HTML5 Audio API, singleton audio instance
* **CRITICAL: Requires user click to start. Never autoplay.**

### Styling
```tsx
// Container
className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 w-[280px]"

// Album art placeholder
className="w-full h-32 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 mb-4"

// Track info
className="text-white/90 text-sm font-medium" // title
className="text-white/50 text-xs" // artist

// Progress bar container
className="h-1 bg-white/10 rounded-full mt-4"

// Progress bar fill
className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"

// Control buttons
className="flex items-center justify-center gap-4 mt-4"
```

---

# 10. CalendarWidget

**File:** `src/components/widgets/CalendarWidget.tsx`

### Purpose
Compact monthly calendar view with event markers.

### Behavior
* Shows current month in a standard 7-column grid
* Today's date: highlighted with cyan circle background
* Event days: small purple dot below date number
* Upcoming events: list of next 2 events below grid
* Interactive: hover states on all dates

### Styling
```tsx
// Container
className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 w-[280px]"

// Day cell
className="w-8 h-8 flex items-center justify-center text-xs text-white/70 rounded-full hover:bg-white/10 cursor-pointer"

// Today cell
className="bg-cyan-500/80 text-white rounded-full"

// Event dot
className="w-1.5 h-1.5 bg-purple-500 rounded-full mx-auto mt-0.5"
```

---

# 11. HabitTracker

**File:** `src/components/widgets/HabitTracker.tsx`

### Purpose
Daily habit tracking with colorful cards in a 2×2 grid.

### Behavior
* 4 default habits: Hydrate, Exercise, Read, Meditate
* Toggle: tap card to mark complete → checkmark badge appears
* Daily reset: habits reset when the date changes
* Data: persisted in `aether.habits` with date validation

### Styling
```tsx
// Container
className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 w-[280px]"

// Grid
className="grid grid-cols-2 gap-3"

// Individual habit card
className="rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer bg-gradient-to-br"
// + unique color per habit: from-blue-400 to-blue-500, from-orange-400 to-orange-500, etc.

// Completed badge
className="absolute top-1 right-1 bg-white rounded-full p-0.5"
```

### Animation
```tsx
whileTap={{ scale: 0.95 }}
// On complete: spring scale animation on checkmark badge
```

---

# 12. AISidebar

**File:** `src/components/panels/AISidebar.tsx`

### Purpose
Slide-out AI assistant panel (UI shell only for MVP).

### Behavior
* Trigger: floating button on right side, mid-screen
* Panel: slides in from right with spring animation
* Interface: chat-style message bubbles, text input + send button
* Close: X button in top-right, or Escape key, or click outside
* **MVP: No actual AI integration.** Show UI shell with a placeholder message.
* Desktop only (hidden on mobile)

### Styling
```tsx
// Trigger button
className="fixed right-6 top-1/2 -translate-y-1/2 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-2xl p-3 shadow-lg"

// Panel
className="fixed right-0 top-0 h-full w-96 bg-slate-900/95 backdrop-blur-xl border-l border-white/10 p-6 z-50"

// Backdrop
className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"

// Message bubble
className="bg-white/10 rounded-2xl px-4 py-3 text-sm text-white/80 max-w-[80%]"

// Input
className="bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-white/90 w-full"
```

### Animation
```tsx
// Panel slide in
<motion.div
  initial={{ x: 400 }}
  animate={{ x: 0 }}
  exit={{ x: 400 }}
  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
/>
```

---

# 13. ThemeToggle

**File:** `src/components/ui/ThemeToggle.tsx`

### Purpose
Light/Dark mode toggle button, fixed top-left.

### Behavior
* Click: toggles between dark and light mode
* Icon: Sun (in dark mode, suggesting "switch to light") / Moon (in light mode)
* Persists choice to `aether.preferences.theme`
* Theme transition: 500ms duration on all affected elements

### Styling
```tsx
className="fixed top-6 left-6 z-20 bg-white/10 backdrop-blur-xl rounded-2xl p-3 hover:bg-white/15 transition-all duration-300"
```

---

# 14. SettingsPanel

**File:** `src/components/panels/SettingsPanel.tsx`

### Purpose
Modal panel for user preferences.

### Sections
1. **Profile** — Edit name input + save button
2. **Appearance** — Dark mode toggle switch
3. **Data** — Reset dashboard button (clears all storage, re-triggers onboarding)

### Trigger
Floating button, bottom-left (settings gear icon).

### Styling
```tsx
// Trigger button
className="fixed bottom-6 left-6 z-20 bg-white/10 backdrop-blur-xl rounded-2xl p-3 hover:bg-white/15"

// Modal
className="fixed inset-0 z-50 flex items-center justify-center"

// Backdrop
className="absolute inset-0 bg-black/40 backdrop-blur-sm"

// Panel
className="relative bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-3xl p-8 w-[400px] max-h-[80vh] overflow-y-auto"
```

---

# 15. BackgroundSelector

**File:** `src/components/panels/BackgroundSelector.tsx`

### Props
```ts
type BackgroundSelectorProps = {
  currentBackground: string;
  onSelect: (url: string) => void;
};
```

### Purpose
Popover for choosing dashboard background image.

### Behavior
* Trigger: floating button, bottom-right (image icon)
* Shows 3 preset thumbnails in a grid
* Active image: cyan border + checkmark overlay
* Hover: 105% scale zoom
* Selection: instant apply (no save button)
* Custom URL: input for Unsplash URLs (future enhancement)

### Styling
```tsx
// Trigger button
className="fixed bottom-6 right-6 z-20 bg-white/10 backdrop-blur-xl rounded-2xl p-3 hover:bg-white/15"

// Popover
className="absolute bottom-16 right-0 bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-3xl p-4 w-[280px]"

// Thumbnail grid
className="grid grid-cols-3 gap-2"

// Thumbnail
className="rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition-transform"

// Active indicator
className="border-2 border-cyan-500 rounded-xl"
```

---

# 16. Onboarding

**File:** `src/components/panels/Onboarding.tsx`

### Props
```ts
type OnboardingProps = {
  onComplete: (name: string) => void;
};
```

### Purpose
3-step welcome experience for first-time users.

### Steps

| Step | Icon     | Icon Gradient              | Title                           | Content                    |
| ---- | -------- | -------------------------- | ------------------------------- | -------------------------- |
| 1    | Sparkles | purple-500 → pink-500      | "Welcome to Your Focus Space"   | Introduction paragraph     |
| 2    | Target   | cyan-500 → blue-500        | "Set Your Daily Focus"          | Feature explanation        |
| 3    | Zap      | emerald-500 → teal-500     | "Build Better Habits"           | Name input + Get Started   |

### Behavior
* Full-screen overlay with gradient background
* Progress dots at bottom (3 dots, active = filled)
* Continue button with right arrow + animation
* Step 3: name input field, Enter key or button to complete
* On complete: saves name, sets `onboarding.completed = true`

### Styling
```tsx
// Full screen container
className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900"

// Step card
className="text-center max-w-md"

// Icon container
className="w-20 h-20 rounded-3xl bg-gradient-to-br flex items-center justify-center mx-auto mb-8"

// Title
className="text-3xl font-light text-white/90 mb-4"

// Description
className="text-white/50 text-sm leading-relaxed mb-8"

// Continue button
className="bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl px-8 py-3 text-white font-medium"

// Progress dots
className="flex gap-2 justify-center mt-8"
// Active dot: className="w-2 h-2 rounded-full bg-cyan-500"
// Inactive dot: className="w-2 h-2 rounded-full bg-white/20"
```

---

# 17. WelcomeBack

**File:** `src/components/panels/WelcomeBack.tsx`

### Props
```ts
type WelcomeBackProps = {
  userName: string;
  onComplete: () => void;
};
```

### Behavior
* Shows when returning after 4+ hours
* Full-screen with gradient background
* Displays: giant clock (9xl), greeting, date
* Auto-dismisses after 2.5 seconds → calls `onComplete()`
* Fade in/out animation
* Shown once per session

---

# 18. MobileDashboard

**File:** `src/components/layout/MobileDashboard.tsx`

### Props
```ts
type MobileDashboardProps = {
  userName: string;
};
```

### Purpose
Dedicated mobile layout (< 1024px) replacing the desktop dashboard.

### Layout
* Top bar: ThemeToggle (left), Hamburger menu button (right)
* Center: Greeting, Clock (scaled to 75%), FocusInput
* Bottom: Quick Shortcuts (simplified)
* Menu panel: slide-out from right, contains TodoList + CalendarWidget
* Touch-optimized: larger tap targets (min 44px)

---

# 19. KeyboardShortcuts

**File:** `src/components/panels/KeyboardShortcuts.tsx`

### Purpose
Modal displaying available keyboard shortcuts.

### Shortcuts Table

| Key       | Action                |
| --------- | --------------------- |
| `⌘ /`     | Toggle shortcuts panel |
| `Escape`  | Close all panels      |
| `⌘ T`     | Toggle theme          |
| `⌘ ,`     | Open settings         |
| `⌘ K`     | Open AI assistant     |

### Styling
* Centered modal with backdrop blur
* Each shortcut: key combo (styled `<kbd>`) + description
* Desktop only

---

# 20. Shared UI Primitives

### GlassCard

```tsx
// src/components/ui/GlassCard.tsx
type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
};

// Renders a glassmorphic container with standard styles
<div className={cn(
  "bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6",
  "hover:bg-white/15 transition-all duration-300",
  className
)}>
  {children}
</div>
```

### FloatingButton

```tsx
// src/components/ui/FloatingButton.tsx
type FloatingButtonProps = {
  icon: React.ReactNode;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  onClick: () => void;
  ariaLabel: string;
};
```

### IconButton

```tsx
// src/components/ui/IconButton.tsx
type IconButtonProps = {
  icon: React.ReactNode;
  onClick: () => void;
  ariaLabel: string;
  variant?: 'ghost' | 'glass';
  size?: 'sm' | 'md' | 'lg';
};
```
