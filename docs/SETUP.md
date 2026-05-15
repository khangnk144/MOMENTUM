# AETHER — Setup & Implementation Guide

> **Last Updated:** May 15, 2026

This document provides step-by-step instructions for setting up the development environment and implementing the Aether Chrome Extension from scratch.

---

# 1. Prerequisites

| Tool          | Version    | Purpose                          |
| ------------- | ---------- | -------------------------------- |
| Node.js       | 18+ LTS    | Runtime                          |
| npm           | 9+         | Package manager                  |
| Chrome        | 120+       | Testing & deployment             |
| VS Code       | Latest     | IDE (recommended)                |
| Git           | Latest     | Version control                  |

---

# 2. Project Initialization

## 2.1. Create Plasmo Project

```bash
# Create new Plasmo extension project
npx -y plasmo init aether --with-src

# Navigate to project
cd aether
```

## 2.2. Install Core Dependencies

```bash
# UI & State
npm install react@19 react-dom@19 zustand framer-motion lucide-react date-fns

# Drag & Drop
npm install react-dnd react-dnd-html5-backend @react-dnd/asap

# Dev Dependencies
npm install -D tailwindcss@4 @tailwindcss/vite typescript @types/react @types/react-dom
npm install -D eslint prettier jest @testing-library/react @testing-library/jest-dom
```

## 2.3. Configure TypeScript

`tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["DOM", "DOM.Iterable", "ES2022"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "resolveJsonModule": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "paths": {
      "~/*": ["./src/*"]
    }
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", ".plasmo"]
}
```

## 2.4. Configure Tailwind v4

Tailwind v4 uses CSS-first configuration. Create `src/styles/globals.css`:

```css
@import "tailwindcss";

/* Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap');

/* Custom base styles */
@layer base {
  * {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  }
}

/* Custom scrollbar */
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.4);
}
```

## 2.5. Configure Prettier

`.prettierrc`:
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

## 2.6. Environment Variables

Create `.env` file:
```env
# Weather API (OpenWeather free tier)
PLASMO_PUBLIC_WEATHER_API_KEY=your_openweather_api_key_here

# Future: Gemini API
# PLASMO_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

---

# 3. Chrome Extension Configuration

## 3.1. Plasmo Manifest

Plasmo auto-generates `manifest.json` from `package.json` fields. Add to `package.json`:

```json
{
  "name": "Aether",
  "displayName": "Aether — Calm Productivity Dashboard",
  "version": "0.1.0",
  "description": "A beautiful, distraction-free productivity dashboard for your new tab.",
  "manifest": {
    "permissions": ["storage"],
    "optional_permissions": ["geolocation"]
  }
}
```

## 3.2. New Tab Override

Plasmo uses file-based routing. The file `src/newtab.tsx` automatically becomes the new tab page:

```tsx
// src/newtab.tsx
import '~/styles/globals.css';
import App from '~/app/App';

export default function NewTab() {
  return <App />;
}
```

---

# 4. Implementation Order

Follow this sequence for an organized, buildable implementation:

## Phase 1: Foundation (Day 1)

| Step | Task                                | Files                                      |
| ---- | ----------------------------------- | ------------------------------------------ |
| 1.1  | Create project structure            | All directories under `src/`               |
| 1.2  | Define all TypeScript types         | `src/types/*.ts`                           |
| 1.3  | Create constants & defaults         | `src/constants/*.ts`                       |
| 1.4  | Implement storage service           | `src/services/storageService.ts`           |
| 1.5  | Create cn() utility                 | `src/utils/cn.ts`                          |
| 1.6  | Set up global styles                | `src/styles/globals.css`                   |

## Phase 2: State Layer (Day 1–2)

| Step | Task                                | Files                                      |
| ---- | ----------------------------------- | ------------------------------------------ |
| 2.1  | Create preferences store            | `src/stores/preferencesStore.ts`           |
| 2.2  | Create task store                   | `src/stores/taskStore.ts`                  |
| 2.3  | Create focus store                  | `src/stores/focusStore.ts`                 |
| 2.4  | Create shortcut store               | `src/stores/shortcutStore.ts`              |
| 2.5  | Create audio store                  | `src/stores/audioStore.ts`                 |

## Phase 3: Core Components (Day 2–3)

| Step | Task                                | Files                                      |
| ---- | ----------------------------------- | ------------------------------------------ |
| 3.1  | Build GlassCard UI primitive        | `src/components/ui/GlassCard.tsx`          |
| 3.2  | Build FloatingButton primitive      | `src/components/ui/FloatingButton.tsx`     |
| 3.3  | Build Clock component               | `src/components/dashboard/Clock.tsx`       |
| 3.4  | Build Greeting component            | `src/components/dashboard/Greeting.tsx`    |
| 3.5  | Build FocusInput component          | `src/components/focus/FocusInput.tsx`      |
| 3.6  | Build BackgroundLayer               | `src/components/dashboard/BackgroundLayer.tsx` |
| 3.7  | Build HeroSection                   | `src/components/dashboard/HeroSection.tsx` |
| 3.8  | Assemble DashboardPage              | `src/components/dashboard/DashboardPage.tsx` |
| 3.9  | Create App entry point              | `src/app/App.tsx`                          |

## Phase 4: Widgets (Day 3–4)

| Step | Task                                | Files                                      |
| ---- | ----------------------------------- | ------------------------------------------ |
| 4.1  | Build TodoList + TodoItem           | `src/components/tasks/TodoList.tsx`        |
| 4.2  | Build PomodoroTimer                 | `src/components/widgets/PomodoroTimer.tsx` |
| 4.3  | Build WeatherWidget                 | `src/components/widgets/WeatherWidget.tsx` |
| 4.4  | Build QuoteWidget                   | `src/components/widgets/QuoteWidget.tsx`   |
| 4.5  | Build MusicPlayer                   | `src/components/widgets/MusicPlayer.tsx`   |
| 4.6  | Build CalendarWidget                | `src/components/widgets/CalendarWidget.tsx` |
| 4.7  | Build HabitTracker                  | `src/components/widgets/HabitTracker.tsx`  |
| 4.8  | Build ShortcutDock                  | `src/components/layout/ShortcutDock.tsx`   |

## Phase 5: Panels & Overlays (Day 4–5)

| Step | Task                                | Files                                      |
| ---- | ----------------------------------- | ------------------------------------------ |
| 5.1  | Build ThemeToggle + useTheme hook   | `src/components/ui/ThemeToggle.tsx`, `src/hooks/useTheme.ts` |
| 5.2  | Build SettingsPanel                 | `src/components/panels/SettingsPanel.tsx`   |
| 5.3  | Build BackgroundSelector            | `src/components/panels/BackgroundSelector.tsx` |
| 5.4  | Build Onboarding                    | `src/components/panels/Onboarding.tsx`     |
| 5.5  | Build WelcomeBack                   | `src/components/panels/WelcomeBack.tsx`    |
| 5.6  | Build AISidebar (shell only)        | `src/components/panels/AISidebar.tsx`      |
| 5.7  | Build KeyboardShortcuts             | `src/components/panels/KeyboardShortcuts.tsx` |

## Phase 6: Mobile & Polish (Day 5–6)

| Step | Task                                | Files                                      |
| ---- | ----------------------------------- | ------------------------------------------ |
| 6.1  | Build MobileDashboard               | `src/components/layout/MobileDashboard.tsx` |
| 6.2  | Add responsive breakpoint logic     | App.tsx, layout components                 |
| 6.3  | Add accessibility attributes        | All interactive components                 |
| 6.4  | Add keyboard shortcut listeners     | `src/hooks/useKeyboardShortcuts.ts`        |
| 6.5  | Test & fix light mode               | All themed components                      |
| 6.6  | Performance optimization            | Lazy loading, memoization                  |

## Phase 7: Services & Integration (Day 6–7)

| Step | Task                                | Files                                      |
| ---- | ----------------------------------- | ------------------------------------------ |
| 7.1  | Implement weather service           | `src/services/weatherService.ts`           |
| 7.2  | Implement quote service             | `src/services/quoteService.ts`             |
| 7.3  | Implement audio service             | `src/services/audioService.ts`             |
| 7.4  | Implement background service        | `src/services/backgroundService.ts`        |
| 7.5  | Add Chrome Storage persistence      | Zustand persist middleware                 |
| 7.6  | Add sound assets                    | `assets/sounds/*.mp3`                      |

## Phase 8: Testing & Deployment (Day 7)

| Step | Task                                | Files                                      |
| ---- | ----------------------------------- | ------------------------------------------ |
| 8.1  | Write unit tests for services       | `*.test.ts` files                          |
| 8.2  | Write hook tests                    | `*.test.ts` files                          |
| 8.3  | Build extension bundle              | `npm run build`                            |
| 8.4  | Load unpacked in Chrome             | `chrome://extensions` → Developer mode     |
| 8.5  | Full manual testing                 | All features, both themes, mobile          |

---

# 5. Development Workflow

## Running in Development

```bash
# Start Plasmo dev server (hot reload in Chrome)
npm run dev

# Load extension in Chrome:
# 1. Go to chrome://extensions
# 2. Enable "Developer mode"
# 3. Click "Load unpacked"
# 4. Select the `build/chrome-mv3-dev` directory
```

## Building for Production

```bash
npm run build
# Output: build/chrome-mv3-prod/
# This folder can be submitted to Chrome Web Store
```

## Testing

```bash
npm test               # Run all tests
npm test -- --watch    # Watch mode
```

---

# 6. Key Implementation Patterns

## 6.1. Chrome Storage Adapter for Zustand

```ts
// src/services/chromeStorageAdapter.ts
import type { StateStorage } from 'zustand/middleware';

export const chromeStorage: StateStorage = {
  getItem: async (name: string): Promise<string | null> => {
    try {
      const result = await chrome.storage.local.get(name);
      return result[name] ?? null;
    } catch {
      // Fallback for development outside extension context
      return localStorage.getItem(name);
    }
  },
  setItem: async (name: string, value: string): Promise<void> => {
    try {
      await chrome.storage.local.set({ [name]: value });
    } catch {
      localStorage.setItem(name, value);
    }
  },
  removeItem: async (name: string): Promise<void> => {
    try {
      await chrome.storage.local.remove(name);
    } catch {
      localStorage.removeItem(name);
    }
  },
};
```

## 6.2. Zustand Store with Persistence

```ts
// Example: src/stores/taskStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { chromeStorage } from '~/services/chromeStorageAdapter';
import type { Task } from '~/types/task';
import { DEFAULT_TASKS } from '~/constants/defaults';

interface TaskState {
  tasks: Task[];
  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  reorderTasks: (fromIndex: number, toIndex: number) => void;
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: DEFAULT_TASKS,

      addTask: (title) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: crypto.randomUUID(),
              title,
              completed: false,
              createdAt: Date.now(),
              order: state.tasks.length,
            },
          ],
        })),

      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks
            .filter((t) => t.id !== id)
            .map((t, i) => ({ ...t, order: i })),
        })),

      reorderTasks: (fromIndex, toIndex) =>
        set((state) => {
          const tasks = [...state.tasks];
          const [moved] = tasks.splice(fromIndex, 1);
          tasks.splice(toIndex, 0, moved);
          return { tasks: tasks.map((t, i) => ({ ...t, order: i })) };
        }),
    }),
    {
      name: 'aether.tasks',
      storage: createJSONStorage(() => chromeStorage),
    }
  )
);
```

## 6.3. usePomodoro Hook (Drift-Free Timer)

```ts
// src/hooks/usePomodoro.ts
import { useEffect, useRef } from 'react';
import { useFocusStore } from '~/stores/focusStore';

export function usePomodoro() {
  const { isRunning, startedAt, duration, tick, completeSession } = useFocusStore();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning && startedAt) {
      intervalRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startedAt) / 1000);
        const remaining = Math.max(0, duration - elapsed);

        if (remaining === 0) {
          completeSession();
          if (intervalRef.current) clearInterval(intervalRef.current);
        } else {
          tick(remaining);
        }
      }, 1000);

      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
      };
    }
  }, [isRunning, startedAt, duration]);

  // Recover timer state on mount
  useEffect(() => {
    if (isRunning && startedAt) {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      const remaining = Math.max(0, duration - elapsed);
      if (remaining === 0) {
        completeSession();
      } else {
        tick(remaining);
      }
    }
  }, []); // Run once on mount
}
```

## 6.4. cn() Utility

```ts
// src/utils/cn.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**Note:** Install `clsx` and `tailwind-merge`:
```bash
npm install clsx tailwind-merge
```

---

# 7. Verification Checklist

After implementation, verify each item:

### Core Features
- [ ] Clock displays correct time, updates every second
- [ ] Greeting shows correct time-of-day message with user name
- [ ] Focus input saves and persists across tab closes
- [ ] Focus task completion toggle works with animation
- [ ] Todo list: add, complete, delete, reorder all work
- [ ] Pomodoro timer counts down accurately (no drift)
- [ ] Pomodoro timer recovers state after tab close/reopen
- [ ] Weather widget shows data (mock or API)
- [ ] Quote rotates daily (same quote all day)
- [ ] Shortcut dock renders 6 items with correct icons
- [ ] Music player controls work (play/pause, no autoplay)
- [ ] Calendar shows current month with today highlighted
- [ ] Habit tracker toggles completion, resets daily

### Panels & Overlays
- [ ] Onboarding shows on first install (3 steps)
- [ ] Onboarding saves name and completes correctly
- [ ] Welcome Back shows after 4+ hour absence
- [ ] Welcome Back auto-dismisses after 2.5 seconds
- [ ] Settings panel: edit name, toggle theme, reset dashboard
- [ ] Background selector: 3 presets, instant apply, active indicator
- [ ] AI sidebar: trigger button visible, panel slides in/out
- [ ] Keyboard shortcuts modal displays correctly

### Design & UX
- [ ] Dark mode renders correctly (all glassmorphism, text opacities)
- [ ] Light mode renders correctly (white cards, dark text)
- [ ] Theme transition is smooth (500ms)
- [ ] Background transition is smooth (700ms)
- [ ] All animations feel soft and calm (no bouncing/jarring)
- [ ] Glassmorphic cards have correct blur, border, radius
- [ ] Typography hierarchy is correct (clock > greeting > focus > widgets)
- [ ] Spacing is generous and consistent

### Responsive
- [ ] Desktop (≥1280px): full layout with all side panels
- [ ] Tablet (1024–1280px): hero only, panels hidden
- [ ] Mobile (<1024px): MobileDashboard renders, hamburger menu works

### Persistence
- [ ] All state survives browser restart
- [ ] Corrupted storage falls back to defaults gracefully
- [ ] Reset dashboard clears all data and re-shows onboarding

### Performance
- [ ] New tab opens with no perceivable delay
- [ ] No layout shift during load
- [ ] Animations maintain 60fps
- [ ] Bundle size < 500KB (excluding sounds)

### Accessibility
- [ ] All buttons have aria-labels
- [ ] Tab navigation works through all interactive elements
- [ ] Focus indicators are visible
- [ ] Color contrast meets WCAG AA

---

# 8. Document Reference Map

| Document                                                              | Purpose                                    |
| --------------------------------------------------------------------- | ------------------------------------------ |
| [CONTEXT.md](./CONTEXT.md)         | Project overview, features, MVP scope      |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Tech stack, file structure, state design   |
| [API_SPEC.md](./API_SPEC.md)       | Service layer contracts, function signatures |
| [DATABASE.md](./DATABASE.md)       | Data models, storage keys, persistence rules |
| [COMPONENTS.md](./COMPONENTS.md)   | Per-component specs: props, behavior, styling |
| [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) | Colors, typography, spacing, animations |
| [PROJECT-RULES.md](./PROJECT-RULES.md) | Coding conventions, naming, best practices |
| [SETUP.md](./SETUP.md) (this file) | Setup instructions, implementation order   |
