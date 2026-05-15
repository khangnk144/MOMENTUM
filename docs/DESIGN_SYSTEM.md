# AETHER — Design System Specification

> **Last Updated:** May 15, 2026

This document defines the exact visual design language for the Aether dashboard. It serves as the definitive reference for all styling decisions.

---

# 1. Design Philosophy

The visual design combines:

* **Apple-level polish** — Premium feel, attention to detail
* **Arc Browser atmosphere** — Modern, spacious, cinematic
* **Linear minimalism** — Clean lines, flat hierarchy
* **Scandinavian simplicity** — Breathing room, warmth
* **Glassmorphism depth** — Frosted glass layers, soft blur
* **Cinematic calmness** — Nature backgrounds, soft lighting

The interface should feel: **Airy, Spacious, Soft, Elegant, Intentional**

---

# 2. Color System

## 2.1. Dark Mode (Default)

### Backgrounds

| Token               | Value                        | Tailwind                     | Usage                     |
| -------------------- | ---------------------------- | ---------------------------- | ------------------------- |
| Background Base      | `#0f172a` (slate-900)        | `bg-slate-900`               | Page background           |
| Card Glass           | `rgba(255,255,255,0.10)`     | `bg-white/10`                | Glassmorphic cards        |
| Card Glass Hover     | `rgba(255,255,255,0.15)`     | `bg-white/15`                | Card hover state          |
| Card Glass Active    | `rgba(255,255,255,0.20)`     | `bg-white/20`                | Active/pressed state      |
| Overlay              | Multi-stop gradient          | `from-slate-900/60 via-slate-900/40 to-indigo-900/50` | Background overlay |

### Text

| Token               | Value                        | Tailwind                     | Usage                     |
| -------------------- | ---------------------------- | ---------------------------- | ------------------------- |
| Primary Text         | `rgba(255,255,255,0.90)`     | `text-white/90`              | Headings, main content    |
| Secondary Text       | `rgba(255,255,255,0.70)`     | `text-white/70`              | Descriptions, subtitles   |
| Tertiary Text        | `rgba(255,255,255,0.50)`     | `text-white/50`              | Labels, metadata          |
| Placeholder          | `rgba(255,255,255,0.40)`     | `text-white/40`              | Input placeholders        |
| Disabled Text        | `rgba(255,255,255,0.30)`     | `text-white/30`              | Disabled state            |

### Accent Colors

| Token               | Value               | Tailwind              | Usage                          |
| -------------------- | -------------------- | --------------------- | ------------------------------ |
| Accent Cyan          | `#06b6d4`           | `text-cyan-500`       | Primary accent, today marker   |
| Accent Cyan Glow     | `rgba(6,182,212,0.8)` | `bg-cyan-500/80`    | Highlighted elements           |
| Accent Purple        | `#a855f7`           | `text-purple-500`     | Secondary accent, event dots   |
| Success Green        | `#10b981`           | `text-emerald-500`    | Completion states              |
| Error Red            | `#ef4444`           | `text-red-400`        | Delete hover (subtle)          |

### Borders

| Token               | Value                        | Tailwind              | Usage                     |
| -------------------- | ---------------------------- | --------------------- | ------------------------- |
| Border Default       | `rgba(255,255,255,0.20)`     | `border-white/20`     | Card borders              |
| Border Focus         | `rgba(255,255,255,0.30)`     | `border-white/30`     | Focus state               |
| Border Subtle        | `rgba(255,255,255,0.10)`     | `border-white/10`     | Dividers, separators      |

### Gradients

| Name                | Value                                          | Usage                          |
| ------------------- | ---------------------------------------------- | ------------------------------ |
| Cyan → Purple       | `from-cyan-500 to-purple-500`                  | Primary gradient (buttons, progress) |
| Purple → Pink       | `from-purple-500 to-pink-500`                  | Album art, AI badge            |
| Cyan → Blue         | `from-cyan-500 to-blue-500`                    | Onboarding step 2 icon         |
| Emerald → Teal      | `from-emerald-500 to-teal-500`                 | Onboarding step 3 icon         |
| Background Overlay  | `from-slate-900/60 via-slate-900/40 to-indigo-900/50` | Background tint        |

---

## 2.2. Light Mode

### Backgrounds

| Token               | Value                        | Tailwind              | Usage                     |
| -------------------- | ---------------------------- | --------------------- | ------------------------- |
| Background Base      | `#eff6ff` (blue-50)          | `bg-blue-50`          | Page background           |
| Card Glass           | `rgba(255,255,255,0.80)`     | `bg-white/80`         | Glassmorphic cards        |
| Card Glass Hover     | `rgba(255,255,255,0.90)`     | `bg-white/90`         | Card hover state          |
| Overlay              | Multi-stop gradient          | `from-blue-100/80 via-indigo-100/70 to-purple-100/60` | Background overlay |

### Text

| Token               | Value               | Tailwind              | Usage                     |
| -------------------- | -------------------- | --------------------- | ------------------------- |
| Primary Text         | `#0f172a`           | `text-slate-900`      | Headings, main content    |
| Secondary Text       | `#475569`           | `text-slate-600`      | Descriptions              |
| Tertiary Text        | `#94a3b8`           | `text-slate-400`      | Labels, metadata          |

### Borders

| Token               | Value               | Tailwind              | Usage                     |
| -------------------- | -------------------- | --------------------- | ------------------------- |
| Border Default       | `#e2e8f0`           | `border-slate-200`    | Card borders              |

---

## 2.3. Color Rules

* **AVOID:** Oversaturated colors, harsh contrast, pure black (`#000`) backgrounds
* **AVOID:** Neon colors, high-chroma accents that vibrate visually
* **MAINTAIN:** Visual softness and warmth at all times
* **USE:** Gradients subtly — they accent, not dominate

---

# 3. Typography

## 3.1. Font Stack

```css
font-family: 'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
```

**Load Inter from Google Fonts** (weights: 300, 400, 500):

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
```

## 3.2. Type Scale

| Element              | Size       | Weight     | Tailwind                    | Tracking       |
| -------------------- | ---------- | ---------- | --------------------------- | -------------- |
| Clock                | 8xl (96px) | Light (300) | `text-8xl font-light`      | `tracking-tight` |
| Welcome Clock        | 9xl (128px)| Light (300) | `text-9xl font-light`      | `tracking-tight` |
| Greeting             | 4xl (36px) | Light (300) | `text-4xl font-light`      | `tracking-tight` |
| Widget Title         | lg (18px)  | Medium (500)| `text-lg font-medium`      | —              |
| Body                 | sm–base    | Normal (400)| `text-sm` / `text-base`    | —              |
| Label                | xs (12px)  | Normal (400)| `text-xs`                   | `tracking-wide` |
| Button               | sm (14px)  | Medium (500)| `text-sm font-medium`      | —              |

## 3.3. Typography Rules

* **Large, readable headings** — the clock is always the dominant text element
* **Minimal font weights** — only use Light (300), Normal (400), Medium (500)
* **Never use Bold (700+)** — it conflicts with the calm aesthetic
* **Generous line height** — use `leading-relaxed` for body text
* **No tiny text** — minimum readable size is 12px (`text-xs`)

---

# 4. Spacing System

## 4.1. Spacing Scale

Use Tailwind's default spacing scale. Key values:

| Token  | Size  | Usage                          |
| ------ | ----- | ------------------------------ |
| `p-3`  | 12px  | Buttons, small elements        |
| `p-4`  | 16px  | Compact cards, mobile padding  |
| `p-6`  | 24px  | Standard card padding          |
| `p-8`  | 32px  | Desktop page padding           |
| `gap-3`| 12px  | Tight element spacing          |
| `gap-4`| 16px  | Standard element spacing       |
| `gap-6`| 24px  | Card/panel spacing             |
| `mb-4` | 16px  | Standard vertical separation   |
| `mb-8` | 32px  | Section separation             |

## 4.2. Spacing Rules

* **Whitespace is a design element.** Use generous spacing.
* **Never create cramped layouts.** When in doubt, add more space.
* **Consistent gaps** between sibling cards (use `gap-6` / 24px standard)
* **Page padding** on desktop: `p-8` (32px); mobile: `p-4` (16px)

---

# 5. Border Radius

| Element        | Radius  | Tailwind       | Pixel Value |
| -------------- | ------- | -------------- | ----------- |
| Cards          | 3xl     | `rounded-3xl`  | 24px        |
| Buttons        | 2xl     | `rounded-2xl`  | 16px        |
| Inputs         | 2xl     | `rounded-2xl`  | 16px        |
| Small Elements | xl      | `rounded-xl`   | 12px        |
| Badges/Dots    | full    | `rounded-full` | 9999px      |
| Thumbnails     | xl      | `rounded-xl`   | 12px        |

**Rule:** 24px radius on cards is a non-negotiable design token. It creates the premium feel.

---

# 6. Glassmorphism Recipe

## 6.1. Standard Card (Dark Mode)

```tsx
className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 hover:bg-white/15 transition-all duration-300"
```

CSS equivalent:
```css
.glass-card {
  background: rgba(255, 255, 255, 0.10);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.20);
  border-radius: 24px;
  padding: 24px;
  transition: all 300ms ease;
}

.glass-card:hover {
  background: rgba(255, 255, 255, 0.15);
}
```

## 6.2. Standard Card (Light Mode)

```tsx
className="bg-white/80 backdrop-blur-xl border border-slate-200 rounded-3xl p-6 hover:bg-white/90 transition-all duration-300"
```

## 6.3. Elevated Card

For modals and important panels:
```tsx
className="bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl"
```

## 6.4. Glassmorphism Rules

**DO:**
* Use soft blur (`backdrop-blur-xl` = 24px)
* Use subtle borders (`border-white/20`)
* Layer cards over vibrant backgrounds for maximum effect
* Use gentle hover state transitions (300ms)

**DON'T:**
* Stack multiple blur layers (performance issue)
* Use blur > 24px (diminishing returns)
* Use glassmorphism on elements that aren't cards/panels
* Over-use transparency (keep glass subtle)

---

# 7. Shadow System

Shadows should be minimal and soft. This isn't a Material Design app.

| Level    | Tailwind        | Usage                          |
| -------- | --------------- | ------------------------------ |
| None     | (no shadow)     | Default for glass cards        |
| Subtle   | `shadow-lg`     | Floating buttons               |
| Elevated | `shadow-2xl`    | Modals, overlays               |

**Rule:** Glass cards generally don't need shadows — the blur and border provide depth. Only use shadows on floating elements.

---

# 8. Animation Tokens

## 8.1. Duration Scale

| Token    | Duration | Usage                          |
| -------- | -------- | ------------------------------ |
| Fast     | 200ms    | Button states, hover           |
| Normal   | 300ms    | Card transitions, toggles      |
| Medium   | 500ms    | Theme transitions              |
| Slow     | 600ms    | Page element mount              |
| Cinematic| 700ms    | Background transitions         |
| Extended | 800ms    | Hero section mount             |

## 8.2. Easing

| Type     | Value                         | Usage                     |
| -------- | ----------------------------- | ------------------------- |
| Ease Out | `ease-out` / `easeOut`        | Mount animations          |
| Spring   | `type: 'spring', damping: 25, stiffness: 300` | Sidebars, panels |
| Gentle   | `ease-in-out`                 | Hover states              |

## 8.3. Standard Motion Values

```ts
// Mount fade
const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.8 },
};

// Mount slide up
const slideUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.5, duration: 0.6 },
};

// Sidebar slide
const slideRight = {
  initial: { x: 400 },
  animate: { x: 0 },
  exit: { x: 400 },
  transition: { type: 'spring', damping: 25, stiffness: 300 },
};

// Hover scale
const hoverScale = {
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.95 },
};

// Stagger parent
const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

// Stagger child
const staggerItem = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};
```

---

# 9. Icon System

## 9.1. Library

**Lucide React** — consistent, minimal, open-source icon set.

```tsx
import { Sun, Moon, Cloud, Play, Pause, Plus, X, Check, Settings, Image, Command } from 'lucide-react';
```

## 9.2. Icon Sizes

| Context        | Size Prop | Pixel Size |
| -------------- | --------- | ---------- |
| Nav buttons    | `size={20}` | 20px     |
| Card icons     | `size={18}` | 18px     |
| Large badges   | `size={24}` | 24px     |
| Hero icons     | `size={32}` | 32px     |
| Onboarding     | `size={40}` | 40px     |

## 9.3. Icon Styling

Icons inherit text color. Use the same opacity hierarchy as text:

```tsx
// Primary icon
<Sun size={20} className="text-white/90" />

// Secondary icon
<Settings size={20} className="text-white/50" />

// Accent icon
<Sparkles size={18} className="text-cyan-400" />
```

---

# 10. Custom Scrollbar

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

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.4);
}
```

Apply to any scrollable container:
```tsx
className="overflow-y-auto custom-scrollbar"
```

---

# 11. Responsive Breakpoints

| Name    | Width        | Tailwind Prefix | Layout Behavior              |
| ------- | ------------ | --------------- | ---------------------------- |
| Mobile  | < 1024px     | (default)       | MobileDashboard component    |
| Tablet  | 1024–1280px  | `lg:`           | Hero only, side panels hidden |
| Desktop | ≥ 1280px     | `xl:`           | Full dashboard with all panels |

### Responsive Visibility Classes

```tsx
// Show only on desktop
className="hidden xl:flex"

// Show on desktop + tablet
className="hidden lg:block"

// Show only on mobile
className="lg:hidden"

// Hide on mobile
className="hidden lg:flex"
```

---

# 12. Z-Index Layer Map

| Layer                | Z-Index  | Elements                               |
| -------------------- | -------- | -------------------------------------- |
| Background           | `z-0`    | Background image + overlay             |
| Content              | `z-10`   | Hero section, main dashboard content   |
| Floating Buttons     | `z-20`   | Theme toggle, settings, BG selector    |
| Side Panels          | `z-20`   | Todo list, Pomodoro, Music             |
| Backdrop             | `z-40`   | Semi-transparent overlay behind modals |
| Modals/Panels        | `z-50`   | Settings, AI sidebar, Onboarding       |

---

# 13. Background Image Overlay

The background overlay is critical for text readability over any background image.

### Dark Mode Overlay
```tsx
className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-slate-900/40 to-indigo-900/50 backdrop-blur-sm"
```

### Light Mode Overlay
```tsx
className="absolute inset-0 bg-gradient-to-br from-blue-100/80 via-indigo-100/70 to-purple-100/60 backdrop-blur-sm"
```

### Transition
```tsx
className="transition-colors duration-500"
```

Theme changes smoothly transition the overlay color (500ms).

---

# 14. Interactive States

## Hover States

All interactive elements must have visible hover feedback:

```tsx
// Glass button hover
className="hover:bg-white/15 transition-all duration-300"

// Scale hover (dock items)
whileHover={{ scale: 1.1 }}

// Text hover
className="hover:text-white/90 transition-colors"
```

## Focus States

All focusable elements must have visible focus indicators:

```tsx
className="focus:ring-2 focus:ring-cyan-500/50 focus:outline-none"
```

## Active/Pressed States

```tsx
whileTap={{ scale: 0.95 }}
```

## Disabled States

```tsx
className="opacity-50 cursor-not-allowed pointer-events-none"
```

---

# 15. Shortcut Dock Gradient Colors

Each dock shortcut has a unique gradient:

| Shortcut  | Gradient                               |
| --------- | -------------------------------------- |
| Mail      | `from-blue-500 to-blue-600`           |
| Calendar  | `from-purple-500 to-purple-600`       |
| Notes     | `from-emerald-500 to-emerald-600`     |
| Music     | `from-pink-500 to-pink-600`           |
| GitHub    | `from-slate-500 to-slate-600`         |
| Settings  | `from-gray-500 to-gray-600`           |

---

# 16. Habit Tracker Colors

| Habit     | Gradient                               | Icon |
| --------- | -------------------------------------- | ---- |
| Hydrate   | `from-blue-400 to-blue-500`           | 💧   |
| Exercise  | `from-orange-400 to-orange-500`       | 🏋️   |
| Read      | `from-emerald-400 to-emerald-500`     | 📖   |
| Meditate  | `from-purple-400 to-purple-500`       | 🌙   |
