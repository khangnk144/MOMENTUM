# Momentum Dashboard

A beautiful, peaceful productivity dashboard inspired by Momentum Dashboard, built with React, Motion, and Tailwind CSS.

![Dashboard Preview](https://images.unsplash.com/photo-1776490131077-66650176062c?w=1200&q=80)

## ✨ Features

### Core Experience
- **Live Clock** - Large, elegant time display with date
- **Personal Greeting** - Dynamic messages based on time of day
- **Focus Task** - Set your main priority for the day
- **Weather Widget** - Minimalist weather information
- **Inspirational Quotes** - Daily motivation and mantras

### Productivity Tools
- **Todo List** - Beautiful task management with completion tracking
- **Pomodoro Timer** - 25-minute focus sessions with circular progress
- **Habit Tracker** - Daily habit cards with colorful icons
- **Calendar** - Monthly view with event markers
- **Quick Shortcuts** - App launcher dock

### Premium Features
- **AI Assistant** - Slide-out sidebar for intelligent help
- **Music Player** - Ambient focus music controls
- **Theme Toggle** - Light and dark mode support
- **Background Selector** - Choose from curated nature images
- **Settings Panel** - Customize your experience
- **Onboarding Flow** - Beautiful 3-step welcome experience

### Design & UX
- **Glassmorphism UI** - Frosted glass cards with backdrop blur
- **Smooth Animations** - Motion-powered micro-interactions
- **Responsive Design** - Optimized for desktop, tablet, and mobile
- **Apple-level Aesthetics** - Premium, cinematic design language
- **Accessibility** - Semantic HTML and keyboard navigation

## 🎨 Design System

### Visual Style
- **Calm & Minimalist** - Peaceful focus space aesthetic
- **24px Border Radius** - Consistent rounded corners
- **Soft Shadows** - Elegant depth layering
- **Smooth Gradients** - Purple, cyan, and blue accents
- **Warm Ambient Lighting** - Comfortable for extended use

### Color Palette

**Dark Mode (Default)**
- Deep Navy & Midnight Black backgrounds
- White typography with opacity variants
- Cyan & Purple gradient accents
- Glassmorphic white overlays

**Light Mode**
- Soft Blue & Indigo backgrounds
- Dark slate typography
- Clean white cards
- Subtle gradient overlays

### Typography
- System fonts similar to Inter / SF Pro Display
- Light font weights for elegance
- Responsive text sizing
- Careful spacing and tracking

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and pnpm installed
- Modern browser with ES6+ support

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
# Note: Server is already running in Figma Make environment
```

### First Use

1. **Onboarding** - Complete the 3-step welcome flow
2. **Enter Your Name** - Personalize your dashboard
3. **Set Your Focus** - Add your main task for the day
4. **Explore Widgets** - Interact with all productivity tools
5. **Customize** - Change theme, background, and settings

## 📱 Responsive Behavior

### Desktop (1280px+)
- Full dashboard with all widgets visible
- Side panels for Todo, Calendar, Habits
- Pomodoro and Music on left side
- AI Assistant sidebar
- Bottom shortcuts dock

### Tablet (1024-1280px)
- Central focus on clock and main task
- Hide side panels
- Maintain core functionality
- Responsive grid layouts

### Mobile (<1024px)
- Dedicated mobile dashboard layout
- Hamburger menu for todo list
- Stacked widget cards
- Scaled clock display
- Touch-optimized interactions

## 🧩 Component Library

Full component documentation available in [COMPONENTS.md](./COMPONENTS.md)

### Key Components
- `<Clock />` - Live time display
- `<Greeting name="..." />` - Personal greeting
- `<FocusTask />` - Main task input
- `<TodoList />` - Task management
- `<PomodoroTimer />` - Focus timer
- `<HabitTracker />` - Daily habits
- `<CalendarWidget />` - Monthly calendar
- `<MusicPlayer />` - Ambient music
- `<AISidebar />` - AI assistant
- `<Onboarding />` - Welcome flow
- `<SettingsPanel />` - User preferences
- `<BackgroundSelector />` - Image chooser

### Hooks
- `useTheme()` - Theme management with persistence

## 🎯 Usage Examples

### Basic Setup
```tsx
import { ThemeProvider } from './hooks/useTheme';
import App from './App';

function Root() {
  return (
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
}
```

### Using Components
```tsx
import { Clock } from './components/Clock';
import { Greeting } from './components/Greeting';
import { FocusTask } from './components/FocusTask';

function Dashboard() {
  return (
    <div>
      <Greeting name="Alex" />
      <Clock />
      <FocusTask />
    </div>
  );
}
```

### Theme Management
```tsx
import { useTheme } from './hooks/useTheme';

function ThemeButton() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
}
```

## 🎨 Customization

### Change Background
1. Click the image icon (bottom right)
2. Select from preset backgrounds
3. Or add your own Unsplash URL

### Edit Your Name
1. Click settings icon (bottom left)
2. Update profile name
3. Save changes

### Reset Dashboard
1. Open settings panel
2. Click "Reset Dashboard"
3. Complete onboarding again

## 🛠️ Built With

- **React 18.3.1** - UI framework
- **Motion 12** - Animation library
- **Tailwind CSS 4** - Utility-first styling
- **date-fns** - Date formatting
- **Lucide React** - Icon system
- **Vite 6** - Build tool

## 📦 Project Structure

```
src/
├── app/
│   ├── components/          # All React components
│   │   ├── Clock.tsx
│   │   ├── Greeting.tsx
│   │   ├── FocusTask.tsx
│   │   ├── TodoList.tsx
│   │   ├── PomodoroTimer.tsx
│   │   ├── HabitTracker.tsx
│   │   ├── CalendarWidget.tsx
│   │   ├── MusicPlayer.tsx
│   │   ├── WeatherWidget.tsx
│   │   ├── QuoteSection.tsx
│   │   ├── QuickShortcuts.tsx
│   │   ├── AISidebar.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── Onboarding.tsx
│   │   ├── MobileDashboard.tsx
│   │   ├── SettingsPanel.tsx
│   │   └── BackgroundSelector.tsx
│   ├── hooks/              # Custom React hooks
│   │   └── useTheme.tsx
│   └── App.tsx             # Main application
├── styles/
│   ├── theme.css           # Theme variables
│   └── fonts.css           # Font imports
└── imports/                # Static assets
```

## 🌟 Best Practices

### Performance
- Lazy load images
- Debounce user inputs
- Optimize re-renders
- Use production builds

### Accessibility
- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation
- Sufficient color contrast

### Code Quality
- TypeScript for type safety
- Component composition
- Custom hooks for logic
- Consistent naming

## 🎭 Animation Philosophy

All animations use Motion for:
- **Smooth 60fps** performance
- **Spring physics** for natural feel
- **Staggered delays** for visual hierarchy
- **Exit animations** for seamless transitions

Common patterns:
- Fade in: `initial={{ opacity: 0 }}`
- Slide up: `initial={{ y: 20 }}`
- Scale: `initial={{ scale: 0.9 }}`
- Slide from right: `initial={{ x: 400 }}`

## 🚦 LocalStorage Keys

The app uses these localStorage keys:
- `dashboard-user-name` - User's display name
- `dashboard-onboarding-complete` - Onboarding status
- `dashboard-theme` - Theme preference ('light' or 'dark')
- `dashboard-background` - Selected background URL

## 🌈 Mood & Inspiration

**References:**
- Momentum Dashboard - Daily inspiration
- Notion Calendar - Clean calendar UI
- Arc Browser - Modern aesthetics
- Linear - Smooth interactions
- Raycast - Command palette
- Apple UI - Premium polish
- Scandinavian Design - Minimalism

**Emotional Goals:**
- Peaceful morning routine
- Focused work sessions
- Inspiring productivity
- Calming visual experience
- Emotionally uplifting

## 📄 License

This project is built for educational and portfolio purposes.

## 🙏 Credits

- **Background Images** - Unsplash photographers
- **Icons** - Lucide React
- **Design Inspiration** - Momentum Dashboard team
- **Built with** - Figma Make

---

**Start each day with intention. Stay focused. Build better habits.**

*A calm, beautiful space for productivity and peace of mind.* ✨
