# Momentum Dashboard - Component Library

A comprehensive collection of premium productivity components built with React, Motion, and Tailwind CSS.

## Design System

### Core Principles
- **Glassmorphism**: Frosted glass effects with backdrop blur
- **24px Border Radius**: Consistent rounded corners across all cards
- **Smooth Animations**: Motion-powered transitions and micro-interactions
- **Depth Layering**: Strategic use of shadows and transparency
- **Responsive Design**: Mobile-first approach with breakpoints

### Color Palette

#### Dark Mode (Default)
- Deep Navy: `from-slate-900`
- Midnight Black: `bg-slate-900`
- Soft Blue: `from-cyan-500`
- Purple Gradients: `from-purple-500 to-pink-500`
- White Typography: `text-white/90`, `text-white/70`, `text-white/50`
- Accent Cyan Glow: `bg-cyan-500/80`

#### Light Mode
- Soft Blue Background: `bg-blue-50`
- Clean White Cards: `bg-white/90`
- Dark Text: `text-slate-900`
- Gradient Overlays: `from-blue-100 to-purple-100`

### Typography
- Font: System fonts (similar to Inter / SF Pro Display)
- Large Clock: `text-8xl font-light`
- Headings: `text-4xl font-light`
- Body: `text-sm` to `text-lg`
- Tracking: `tracking-tight`, `tracking-wide`

## Component Library

### 1. Clock Component
**File**: `src/app/components/Clock.tsx`

Large, centered live clock displaying hours and minutes with date.

**Features**:
- Real-time updates every second
- Fade-in animation on mount
- Displays formatted date below time
- Responsive text sizing

**Usage**:
```tsx
import { Clock } from './components/Clock';

<Clock />
```

---

### 2. Greeting Component
**File**: `src/app/components/Greeting.tsx`

Personalized greeting based on time of day.

**Props**:
- `name?: string` - User's name (default: "Emma")

**Features**:
- Dynamic greeting (Morning/Afternoon/Evening)
- Smooth fade-in animation
- Responsive typography

**Usage**:
```tsx
import { Greeting } from './components/Greeting';

<Greeting name="Alex" />
```

---

### 3. Focus Task Input
**File**: `src/app/components/FocusTask.tsx`

Central input for user's main daily focus with completion toggle.

**Features**:
- Glassmorphic input field
- Completion checkbox with animation
- Centered layout with max width
- Smooth hover states

**Usage**:
```tsx
import { FocusTask } from './components/FocusTask';

<FocusTask />
```

---

### 4. Weather Widget
**File**: `src/app/components/WeatherWidget.tsx`

Minimalist weather display with temperature and conditions.

**Features**:
- Current temperature display
- Weather condition with icon
- High/Low temperatures
- Glassmorphic card design
- Slide-in animation from right

**Usage**:
```tsx
import { WeatherWidget } from './components/WeatherWidget';

<WeatherWidget />
```

---

### 5. Quote Section
**File**: `src/app/components/QuoteSection.tsx`

Inspirational daily quote with author attribution.

**Features**:
- Glassmorphic card with sparkle icon
- Italic quote styling
- Slide-up animation
- Hover effect

**Usage**:
```tsx
import { QuoteSection } from './components/QuoteSection';

<QuoteSection />
```

---

### 6. Todo List
**File**: `src/app/components/TodoList.tsx`

Interactive task management panel.

**Features**:
- Add new tasks with Enter key
- Check/uncheck completion
- Delete tasks with hover
- Animated list items
- Custom scrollbar
- Glassmorphic design

**Usage**:
```tsx
import { TodoList } from './components/TodoList';

<TodoList />
```

---

### 7. Quick Shortcuts Dock
**File**: `src/app/components/QuickShortcuts.tsx`

App launcher dock with colorful icons.

**Features**:
- 6 customizable shortcuts
- Gradient icon backgrounds
- Staggered animations
- Scale-on-hover effect
- Bottom-center positioning

**Usage**:
```tsx
import { QuickShortcuts } from './components/QuickShortcuts';

<QuickShortcuts />
```

---

### 8. Music Player
**File**: `src/app/components/MusicPlayer.tsx`

Ambient music player widget.

**Features**:
- Play/Pause controls
- Skip forward/backward buttons
- Progress bar animation
- Gradient album art
- Track information display

**Usage**:
```tsx
import { MusicPlayer } from './components/MusicPlayer';

<MusicPlayer />
```

---

### 9. Calendar Widget
**File**: `src/app/components/CalendarWidget.tsx`

Compact monthly calendar with event markers.

**Features**:
- Current month view
- Today highlighting with cyan accent
- Event dots for scheduled items
- Upcoming events list
- Interactive date buttons

**Usage**:
```tsx
import { CalendarWidget } from './components/CalendarWidget';

<CalendarWidget />
```

---

### 10. Habit Tracker
**File**: `src/app/components/HabitTracker.tsx`

Daily habit tracking with colorful cards.

**Features**:
- 4 customizable habits
- Toggle completion state
- Gradient backgrounds per habit
- Check mark animation
- Grid layout (2x2)

**Usage**:
```tsx
import { HabitTracker } from './components/HabitTracker';

<HabitTracker />
```

---

### 11. Pomodoro Timer
**File**: `src/app/components/PomodoroTimer.tsx`

Focus timer with circular progress indicator.

**Features**:
- 25-minute countdown
- Circular SVG progress ring
- Play/Pause controls
- Reset functionality
- Gradient progress stroke

**Usage**:
```tsx
import { PomodoroTimer } from './components/PomodoroTimer';

<PomodoroTimer />
```

---

### 12. AI Sidebar
**File**: `src/app/components/AISidebar.tsx`

Slide-out assistant panel.

**Features**:
- Floating trigger button
- Slide-in animation from right
- Message input
- Gradient branding
- Backdrop blur overlay

**Usage**:
```tsx
import { AISidebar } from './components/AISidebar';

<AISidebar />
```

---

### 13. Theme Toggle
**File**: `src/app/components/ThemeToggle.tsx`

Light/Dark mode switcher.

**Features**:
- Sun/Moon icon toggle
- Top-left positioning
- Smooth theme transitions
- LocalStorage persistence

**Usage**:
```tsx
import { ThemeToggle } from './components/ThemeToggle';

<ThemeToggle />
```

---

### 14. Onboarding Flow
**File**: `src/app/components/Onboarding.tsx`

Three-step welcome experience.

**Props**:
- `onComplete: (name: string) => void` - Callback with user's name

**Features**:
- 3 animated steps
- Name input on final step
- Progress dots
- Gradient icons per step
- Full-screen overlay

**Usage**:
```tsx
import { Onboarding } from './components/Onboarding';

<Onboarding onComplete={(name) => console.log(name)} />
```

---

### 15. Mobile Dashboard
**File**: `src/app/components/MobileDashboard.tsx`

Responsive mobile layout.

**Props**:
- `userName: string` - User's display name

**Features**:
- Hamburger menu
- Slide-out todo panel
- Stacked widget layout
- Touch-optimized spacing
- Scaled clock for mobile

**Usage**:
```tsx
import { MobileDashboard } from './components/MobileDashboard';

<MobileDashboard userName="Alex" />
```

---

### 16. Settings Panel
**File**: `src/app/components/SettingsPanel.tsx`

User preferences modal.

**Features**:
- Profile name editing
- Dark mode toggle
- Reset dashboard option
- Centered modal
- Backdrop blur

**Usage**:
```tsx
import { SettingsPanel } from './components/SettingsPanel';

<SettingsPanel />
```

---

### 17. Background Selector
**File**: `src/app/components/BackgroundSelector.tsx`

Image background chooser.

**Props**:
- `currentBackground: string` - Active background URL
- `onSelect: (url: string) => void` - Selection callback

**Features**:
- 3 preset backgrounds
- Thumbnail grid
- Check mark on active
- Bottom-right popover

**Usage**:
```tsx
import { BackgroundSelector } from './components/BackgroundSelector';

<BackgroundSelector 
  currentBackground={bgUrl} 
  onSelect={(url) => setBg(url)} 
/>
```

---

## Hooks

### useTheme Hook
**File**: `src/app/hooks/useTheme.tsx`

Theme management with localStorage persistence.

**API**:
```tsx
const { theme, toggleTheme, setTheme } = useTheme();
// theme: 'light' | 'dark'
// toggleTheme: () => void
// setTheme: (theme: 'light' | 'dark') => void
```

**Provider Setup**:
```tsx
import { ThemeProvider } from './hooks/useTheme';

<ThemeProvider>
  <App />
</ThemeProvider>
```

---

## Animation Patterns

### Fade In
```tsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.8 }}
/>
```

### Slide Up
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.5, duration: 0.6 }}
/>
```

### Scale
```tsx
<motion.div
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{ type: 'spring', stiffness: 200 }}
/>
```

### Slide In (Sidebar)
```tsx
<motion.div
  initial={{ x: 400 }}
  animate={{ x: 0 }}
  exit={{ x: 400 }}
  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
/>
```

---

## Glassmorphism Recipe

Standard card styling:
```tsx
className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 hover:bg-white/15 transition-all duration-300"
```

Light mode variant:
```tsx
className="bg-white/80 backdrop-blur-xl border border-slate-200 rounded-3xl p-6 hover:bg-white/90 transition-all duration-300"
```

---

## Responsive Breakpoints

- Mobile: `< 1024px` (lg breakpoint)
- Tablet: `1024px - 1280px` (lg to xl)
- Desktop: `> 1280px` (xl+)

Hide on mobile:
```tsx
className="hidden lg:block"
```

Show only on mobile:
```tsx
className="lg:hidden"
```

---

## Custom Scrollbar

```css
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
```

---

## Best Practices

1. **Always use Motion** for animations instead of CSS transitions
2. **Stagger animations** for lists using `delay` prop
3. **Use backdrop-blur-xl** for glassmorphism
4. **24px rounded corners** for all cards (`rounded-3xl`)
5. **White text with opacity** for hierarchy (`text-white/90`, `/70`, `/50`)
6. **Hover states** on all interactive elements
7. **LocalStorage** for user preferences
8. **Responsive design** - hide complex widgets on mobile
9. **Semantic HTML** - proper headings and landmarks
10. **Accessible colors** - ensure sufficient contrast

---

## Color Utilities

### Glassmorphic Backgrounds
- `bg-white/10` - Very subtle
- `bg-white/15` - Hover state
- `bg-white/20` - Prominent elements

### Text Hierarchy
- `text-white/90` - Primary text
- `text-white/70` - Secondary text
- `text-white/50` - Tertiary text
- `text-white/40` - Placeholder text

### Borders
- `border-white/20` - Subtle borders
- `border-white/30` - Focus state

---

## Gradients

### Purple to Pink
```tsx
className="bg-gradient-to-br from-purple-500 to-pink-500"
```

### Cyan to Blue
```tsx
className="bg-gradient-to-br from-cyan-500 to-blue-500"
```

### Background Overlay
```tsx
className="bg-gradient-to-br from-slate-900/60 via-slate-900/40 to-indigo-900/50"
```

---

Built with ❤️ for productivity and peace of mind.
