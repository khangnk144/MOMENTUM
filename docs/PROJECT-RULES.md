# AETHER — Project Rules & Coding Conventions

> **Last Updated:** May 15, 2026

---

# 1. Coding Philosophy (CRITICAL)

## Calm Simplicity First

The product must feel lightweight, peaceful, and intentional. Code should reflect that:

* Simple and predictable
* Easy to read, maintain, and extend
* Minimal abstraction layers
* Direct logic over clever patterns

**Guiding Principle:** If the code feels complex, simplify it. Complexity is a bug.

## Readability Over Cleverness

Write code that a junior developer can understand on first read.

**Prefer:**
* Explicit logic and clear naming
* Small, focused functions
* Predictable file/folder structure

**Avoid:**
* Over-engineering and premature abstraction
* Clever one-liners that sacrifice clarity
* Deep nesting and complex control flow
* "Senior developer ego code"

## KISS (Keep It Simple)

Do not build systems for hypothetical future problems.

**Bad:** Abstract factories, deep inheritance, complex state machines, saga patterns

**Good:** Small reusable components, focused hooks, simple utility functions, flat state

## Performance Is a Core Feature

This is a Chrome Extension that opens on every new tab. Every unnecessary render, animation, dependency, and API call directly impacts UX.

**Always optimize for:**
* Fast startup (< 200ms to first paint)
* Smooth 60fps interactions
* Low memory usage
* Minimal bundle size (< 500KB total)

---

# 2. TypeScript Rules

## Strict Mode

`tsconfig.json` must have `"strict": true`. No exceptions.

## Type Safety

* **NEVER use `any`**. Use `unknown` + type guards if the type is truly unknown.
* **NEVER use `@ts-ignore`** or `@ts-expect-error` without a comment explaining why.
* Use explicit return types for all service functions and hooks.
* Use `as const` for constant arrays and objects.
* Prefer `type` over `interface` (unless extending is needed).

```ts
// GOOD
type Theme = 'dark' | 'light' | 'system';

function getGreeting(hour: number): string {
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
}

// BAD
function getGreeting(hour: any): any { ... }
```

## Type Organization

* All shared types live in `src/types/` directory
* One file per domain: `task.ts`, `focus.ts`, `preferences.ts`, etc.
* Component-specific types can live in the component file
* Re-export all types from `src/types/index.ts`

---

# 3. Naming Conventions

## Files & Folders

| Type              | Convention   | Example                     |
| ----------------- | ------------ | --------------------------- |
| React Components  | PascalCase   | `FocusTimer.tsx`, `WeatherWidget.tsx` |
| Hooks             | camelCase    | `usePomodoro.ts`, `useClock.ts` |
| Services          | camelCase    | `storageService.ts`, `weatherService.ts` |
| Utilities         | camelCase    | `formatTime.ts`, `generateId.ts` |
| Constants         | camelCase    | `defaults.ts`, `storageKeys.ts` |
| Type Files        | camelCase    | `task.ts`, `preferences.ts` |
| Store Files       | camelCase    | `taskStore.ts`, `focusStore.ts` |
| Folders           | kebab-case   | `components/`, `widgets/`, `ui/` |

## Variables & Functions

Use **camelCase** with descriptive, intention-revealing names.

```ts
// GOOD
const calculateGreeting = (hour: number): string => { ... };
const saveUserPreferences = async (prefs: UserPreferences): Promise<void> => { ... };
const toggleFocusMode = (): void => { ... };
const isTimerRunning = true;
const remainingSeconds = 1200;

// BAD
const doStuff = () => { ... };
const handleData = () => { ... };
const x = true;
const n = 1200;
```

## Constants

Use **UPPER_SNAKE_CASE** for true constants:

```ts
const DEFAULT_FOCUS_DURATION = 1500;       // 25 minutes in seconds
const MAX_TASK_COUNT = 50;
const WEATHER_CACHE_DURATION = 1_800_000;  // 30 minutes in ms
const STORAGE_DEBOUNCE_MS = 300;
```

## Types & Interfaces

Use **PascalCase**. Do NOT prefix with `I`:

```ts
// GOOD
type UserPreferences = { ... };
type FocusSession = { ... };
type Task = { ... };

// BAD
interface IUserPreferences { ... }
interface IFocusSession { ... }
```

## React Component Names

* Component name MUST match file name: `FocusTimer.tsx` → `export function FocusTimer()`
* Use named exports, NOT default exports (except for page entry points)

---

# 4. Code Style & Formatting

## Quotes & Semicolons

* **Single quotes** for TypeScript/JavaScript strings
* **Double quotes** for JSX attributes
* **Always use semicolons**

```tsx
// GOOD
const name = 'Emma';
return <div className="container">{name}</div>;

// BAD
const name = "Emma"
return <div className='container'>{name}</div>
```

## Indentation

**2 spaces only.** No tabs.

## Import Order

Maintain consistent import ordering:

```ts
// 1. React / framework imports
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// 2. Third-party libraries
import { format } from 'date-fns';
import { Cloud, Sun } from 'lucide-react';

// 3. Internal components
import { GlassCard } from '../ui/GlassCard';
import { FloatingButton } from '../ui/FloatingButton';

// 4. Hooks and stores
import { useTheme } from '../../hooks/useTheme';
import { useTaskStore } from '../../stores/taskStore';

// 5. Services and utilities
import { storageService } from '../../services/storageService';
import { formatTime } from '../../utils/formatTime';

// 6. Types
import type { Task, FocusSession } from '../../types';

// 7. Constants
import { DEFAULT_FOCUS_DURATION } from '../../constants/defaults';
```

## Comments

Explain the **WHY**, not the **WHAT**:

```ts
// BAD — states the obvious
// Update the timer
setRemainingTime(remaining);

// GOOD — explains the reasoning
// Use timestamp delta instead of decrementing to prevent timer drift when tab is inactive
const elapsed = Math.floor((Date.now() - startedAt) / 1000);
const remaining = Math.max(0, duration - elapsed);
```

Avoid excessive comments for self-explanatory code.

---

# 5. Component Architecture

## Functional Components Only

* Use functional React components with hooks
* NEVER use class components
* NEVER use legacy React patterns (componentDidMount, etc.)

## Component File Structure

Every component file should follow this order:

```tsx
// 1. Imports
import { useState } from 'react';
import { motion } from 'motion/react';

// 2. Types (component-specific only)
type TimerProps = {
  duration: number;
  onComplete: () => void;
};

// 3. Constants (component-specific only)
const TIMER_RADIUS = 80;

// 4. Component function
export function PomodoroTimer({ duration, onComplete }: TimerProps) {
  // 4a. Hooks (state, context, custom hooks)
  const [isRunning, setIsRunning] = useState(false);

  // 4b. Derived state / computed values
  const progress = remainingTime / duration;

  // 4c. Event handlers
  const handleStart = () => { ... };
  const handlePause = () => { ... };

  // 4d. Effects
  useEffect(() => { ... }, []);

  // 4e. Early returns / guard clauses
  if (!isVisible) return null;

  // 4f. Render
  return (
    <motion.div ...>
      ...
    </motion.div>
  );
}
```

## Component Size Rules

* **Max ~150 lines per component.** If larger, extract sub-components.
* **Max ~5 props.** If more, consider composition or a configuration object.
* **Single responsibility.** Each component does one thing well.

## Component Composition

```tsx
// GOOD — composed from focused sub-components
<DashboardPage>
  <BackgroundLayer />
  <HeroSection>
    <Greeting name={userName} />
    <Clock />
    <FocusInput />
  </HeroSection>
  <WidgetContainer>
    <TodoList />
    <CalendarWidget />
  </WidgetContainer>
</DashboardPage>

// BAD — everything in one giant component
<Dashboard>
  {/* 500 lines of mixed clock, weather, todo, timer logic */}
</Dashboard>
```

---

# 6. State Management Rules

## When to Use Zustand (Global State)

* State that **multiple components** need to read
* State that must **persist** across tab closes
* State that represents **core domain data** (tasks, focus session, preferences)

## When to Use Local State (useState)

* Input field values
* Open/closed state for panels and modals
* Hover / focus states
* Temporary animation triggers
* Any state that doesn't need to survive a re-mount

## Zustand Store Rules

* **One store per domain:** `taskStore`, `focusStore`, `preferencesStore`, etc.
* **Flat state shape:** Avoid nested objects deeper than 2 levels
* **Immutable updates:** Always use spread operator or Immer
* **No derived state in stores:** Compute in components or selectors
* **Actions inside the store:** Don't have components call storage directly

```ts
// GOOD — action encapsulated in store
const useTaskStore = create<TaskState>()((set) => ({
  tasks: [],
  addTask: (title: string) =>
    set((state) => ({
      tasks: [...state.tasks, createTask(title)],
    })),
}));

// BAD — component directly manipulates storage
function TodoList() {
  const addTask = async (title: string) => {
    const tasks = await chrome.storage.local.get('tasks');
    // Don't do this — use the store action
  };
}
```

## Async Handling

**Always use `async/await` + `try/catch`:**

```ts
// GOOD
async function fetchWeather(): Promise<WeatherData | null> {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return mapWeatherData(data);
  } catch (error) {
    console.warn('Weather fetch failed:', error);
    return null;
  }
}

// BAD
function fetchWeather() {
  return fetch(url)
    .then(res => res.json())
    .then(data => mapWeatherData(data))
    .catch(err => null);
}
```

---

# 7. UI & Design Rules

## Design Priority

The extension must feel: **Premium → Calm → Airy → Cinematic → Minimal**

**NOT:** Corporate, busy, cluttered, gamified, or aggressive.

## Visual Hierarchy (MUST MAINTAIN)

1. **Clock** — Always the largest, most prominent element
2. **Greeting** — Directly above or near the clock
3. **Focus Input** — Below the clock, primary interaction
4. **Core Widgets** — Side panels (todo, timer, music)
5. **Secondary Utilities** — Weather, quotes, shortcuts

## Glassmorphism Rules

**Standard glassmorphic card (dark mode):**
```css
background: rgba(255, 255, 255, 0.10);
backdrop-filter: blur(24px);
border: 1px solid rgba(255, 255, 255, 0.20);
border-radius: 24px;
padding: 24px;
```

**Tailwind equivalent:**
```tsx
className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6"
```

**Hover state:**
```tsx
className="hover:bg-white/15 transition-all duration-300"
```

**Light mode variant:**
```tsx
className="bg-white/80 backdrop-blur-xl border border-slate-200 rounded-3xl p-6 hover:bg-white/90"
```

### Glassmorphism Constraints

**Allowed:** Soft blur, transparent layers, subtle borders, gentle shadows
**Forbidden:** Heavy blur overload, neon/cyberpunk visuals, excessive transparency layers

## Typography Rules

| Element          | Tailwind Class              | Notes                    |
| ---------------- | --------------------------- | ------------------------ |
| Clock            | `text-8xl font-light`       | Largest element on page  |
| Greeting         | `text-4xl font-light`       | Below/above clock        |
| Widget Titles    | `text-lg font-medium`       | Card headings            |
| Body Text        | `text-sm` to `text-base`    | General content          |
| Labels           | `text-xs text-white/50`     | Small secondary text     |
| Placeholder      | `text-white/40`             | Input placeholders       |

**Fonts:** Inter (primary), SF Pro Display (fallback), system-ui
**Rules:**
* Large readable headings
* Minimal font weights (light/normal/medium only)
* Excellent readability on both light and dark backgrounds
* `tracking-tight` for headings, `tracking-wide` for labels

## Text Opacity Hierarchy (Dark Mode)

```tsx
text-white/90  // Primary text — main content
text-white/70  // Secondary text — descriptions, subtitles
text-white/50  // Tertiary text — labels, timestamps
text-white/40  // Placeholder text — input hints
```

## Spacing Rules

* Use generous spacing — whitespace is part of the design language
* Cards: `p-6` (24px padding)
* Between cards: `gap-6` (24px gap)
* Page padding: `p-4 md:p-8`
* Never use cramped layouts

## Border Radius Standards

| Element        | Radius         | Tailwind       |
| -------------- | -------------- | -------------- |
| Cards          | 24px           | `rounded-3xl`  |
| Buttons        | 16px           | `rounded-2xl`  |
| Inputs         | 16px           | `rounded-2xl`  |
| Small elements | 12px           | `rounded-xl`   |
| Badges/dots    | 9999px         | `rounded-full` |

## Color Palette

### Dark Mode (Default)

| Role          | Color                              | Tailwind                     |
| ------------- | ---------------------------------- | ---------------------------- |
| Background    | Deep navy / slate-900              | `bg-slate-900`               |
| Card BG       | White 10% opacity                  | `bg-white/10`                |
| Primary Text  | White 90%                          | `text-white/90`              |
| Accent 1      | Cyan                               | `text-cyan-500`, `bg-cyan-500/80` |
| Accent 2      | Purple                             | `text-purple-500`            |
| Gradient      | Cyan → Purple                      | `from-cyan-500 to-purple-500` |
| Success       | Emerald                            | `text-emerald-500`           |
| Overlay       | slate-900/60 → indigo-900/50       | Gradient overlay on background |

### Light Mode

| Role          | Color                              | Tailwind                     |
| ------------- | ---------------------------------- | ---------------------------- |
| Background    | Soft blue                          | `bg-blue-50`                 |
| Card BG       | White 80–90%                       | `bg-white/80`                |
| Primary Text  | Dark slate                         | `text-slate-900`             |
| Borders       | Slate 200                          | `border-slate-200`           |
| Overlay       | blue-100/80 → purple-100/60       | Light gradient overlay       |

### Color Rules

* **Avoid** oversaturated colors, harsh contrast, pure black backgrounds (#000)
* **Maintain** visual softness at all times
* **Use** gradients subtly, not as primary backgrounds

---

# 8. Animation Rules

## Motion Library

Use **Framer Motion** (imported from `motion/react` in v12+) for all animations.

## Standard Animation Catalog

### Fade In (Mount)
```tsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.8 }}
/>
```

### Slide Up (Cards)
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.5, duration: 0.6 }}
/>
```

### Slide From Right (Sidebars)
```tsx
<motion.div
  initial={{ x: 400 }}
  animate={{ x: 0 }}
  exit={{ x: 400 }}
  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
/>
```

### Scale (Buttons, Badges)
```tsx
<motion.div
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{ type: 'spring', stiffness: 200 }}
/>
```

### Staggered Children (Lists, Docks)
```tsx
<motion.div
  initial="hidden"
  animate="visible"
  variants={{
    visible: { transition: { staggerChildren: 0.1 } },
  }}
>
  {items.map(item => (
    <motion.div
      key={item.id}
      variants={{
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 },
      }}
    />
  ))}
</motion.div>
```

## Animation Rules

**Animations should feel:** Soft, calm, intentional, premium

**Required:**
* Use `AnimatePresence` for exit animations
* Respect `reducedMotion` preference from user settings
* Spring physics for natural motion feel
* `transform` and `opacity` only (GPU-friendly)

**Forbidden:**
* Aggressive bouncing or overshooting
* Excessive motion on every interaction
* Flashy/gamified transitions
* Layout-thrashing animations (width, height, top, left)
* Animation chains longer than 3 steps

---

# 9. Responsive Design Rules

## Breakpoints

| Name    | Width           | Tailwind Prefix | Layout                    |
| ------- | --------------- | --------------- | ------------------------- |
| Mobile  | < 1024px        | (default)       | Dedicated MobileDashboard |
| Tablet  | 1024–1280px     | `lg:`           | Hero only, panels hidden  |
| Desktop | ≥ 1280px        | `xl:`           | Full dashboard + panels   |

## Mobile vs Desktop Detection

```ts
const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

useEffect(() => {
  const handler = () => setIsMobile(window.innerWidth < 1024);
  window.addEventListener('resize', handler);
  return () => window.removeEventListener('resize', handler);
}, []);
```

If mobile → render `<MobileDashboard />` instead of the desktop layout.

## Responsive Visibility Patterns

```tsx
// Desktop only
className="hidden xl:flex"

// Desktop + Tablet (no mobile)
className="hidden lg:block"

// Mobile only
className="lg:hidden"
```

---

# 10. Performance Rules (CRITICAL)

## Required

* **Lazy load** non-critical features: Settings panel, AI sidebar, Onboarding
* **Code split** via `React.lazy()` for overlay panels
* **Memoize** static components with `React.memo()`
* **Debounce** storage writes and input events
* **Preload** background images before transition
* **Use `transform`/`opacity`** for all animations (GPU-friendly)

## Forbidden

* Massive animation libraries beyond Framer Motion
* Heavy chart/visualization libraries
* Unnecessary third-party dependencies
* Giant state objects in a single Zustand store
* Infinite rendering loops / excessive re-renders
* Blocking API calls on dashboard startup
* Unoptimized timer intervals (1ms, 10ms)

## Re-render Prevention

Use memoization ONLY when profiling shows a measurable benefit:

```tsx
// Use when component receives stable props but parent re-renders often
const MemoizedClock = React.memo(Clock);

// Use useMemo for expensive computations
const sortedTasks = useMemo(() =>
  tasks.sort((a, b) => a.order - b.order),
  [tasks]
);

// Use useCallback for handler props
const handleToggle = useCallback((id: string) => {
  toggleTask(id);
}, [toggleTask]);
```

**Do NOT prematurely optimize.** Only memoize when you've identified a real performance issue.

---

# 11. Accessibility Rules

## Required

* Keyboard navigation: all interactive elements focusable via Tab
* Proper contrast: WCAG AA compliant (4.5:1 for text, 3:1 for large text)
* Semantic HTML: proper `<main>`, `<nav>`, `<button>`, `<input>` elements
* Focus states: visible focus rings on all interactive elements
* Screen-reader labels: `aria-label` on icon-only buttons
* `role` attributes where semantic HTML isn't sufficient

## Example

```tsx
// GOOD — accessible icon button
<button
  onClick={toggleTheme}
  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
  className="focus:ring-2 focus:ring-cyan-500 focus:outline-none rounded-2xl"
>
  {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
</button>

// BAD — no label, no focus state
<div onClick={toggleTheme}>
  <Sun />
</div>
```

---

# 12. Storage Rules

* Use Chrome Storage API (`chrome.storage.local`) as the primary persistence layer
* All keys namespaced with `aether.` prefix
* Debounce frequent writes (see DATABASE.md for debounce table)
* Handle corrupted data gracefully — reset to defaults
* Never store binary data (images, audio files) — store URLs/paths only
* Storage operations must never block the UI thread

---

# 13. Testing Requirements

## Test Framework

* **Jest** for unit tests
* **React Testing Library** for component tests

## What to Test

* **Service functions:** Storage reads/writes, data transformations, timer logic
* **Custom hooks:** State transitions, effect behavior
* **Utility functions:** formatTime, generateId, date calculations
* **Critical business logic:** Timer drift prevention, daily reset, onboarding flow

## What NOT to Test

* Individual CSS classes or Tailwind values
* Animation timing/easing values
* Third-party library internals
* Simple pass-through components

## Test File Location

Co-locate test files with source:

```
src/
├── services/
│   ├── storageService.ts
│   └── storageService.test.ts
├── hooks/
│   ├── usePomodoro.ts
│   └── usePomodoro.test.ts
└── utils/
    ├── formatTime.ts
    └── formatTime.test.ts
```

---

# 14. Linting & Formatting

## Tools

* **ESLint** — Code quality
* **Prettier** — Code formatting
* **TypeScript strict mode** — Type safety

## ESLint Rules (Critical)

* No unused variables (`@typescript-eslint/no-unused-vars`)
* No `any` type (`@typescript-eslint/no-explicit-any`)
* No console.log in production (warning for console.warn/error allowed)
* React hooks rules (`react-hooks/rules-of-hooks`, `react-hooks/exhaustive-deps`)

## Prettier Config

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "bracketSpacing": true,
  "jsxSingleQuote": false
}
```

## Generated code must NOT contain:

* Unused variables or imports
* Missing hook dependencies
* Unhandled async errors
* Dead/unreachable code
* `any` types
* `@ts-ignore` without explanation
* Console.log statements (use console.warn/error only for error paths)

---

# 15. The "NEVER DO" List

| Rule                                  | Reason                                  |
| ------------------------------------- | --------------------------------------- |
| NEVER add UI clutter                  | Every element must justify its existence |
| NEVER break the calm atmosphere       | No loud colors, harsh shadows, spam     |
| NEVER use inline styles               | Use Tailwind only                       |
| NEVER use `any` type                  | Strict TypeScript                       |
| NEVER autoplay audio                  | User consent required                   |
| NEVER use class components            | Functional only                         |
| NEVER introduce heavy architecture    | This is a lightweight extension         |
| NEVER use `.then().catch()`           | Use async/await + try/catch             |
| NEVER store binary data in storage    | Store URLs/paths only                   |
| NEVER block render on API calls       | All external calls are non-blocking     |
| NEVER use `!important` in CSS         | Fix specificity instead                 |
| NEVER duplicate Zustand store logic   | Extract shared logic into services      |

---

# 16. Git & Workflow Conventions

## Commit Messages

Use conventional commits:

```
feat: add pomodoro timer component
fix: prevent timer drift on inactive tab
style: update glassmorphism card hover state
refactor: extract storage service from task store
docs: update API specification
chore: add ESLint configuration
```

## Branch Naming

```
feature/pomodoro-timer
fix/timer-drift
refactor/storage-service
```
