# Todo App - Design System Documentation

## Project Overview

**Project Name:** Todo App - Personal Task Manager  
**Stitch Project ID:** 1979206247148658535  
**Created:** 2026-04-18  
**Platform:** Web (Desktop + Mobile)  
**Tech Stack:** React + TypeScript + Tailwind CSS + Zustand

---

## Design System: "The Curated Canvas"

### Creative North Star

This design system is built upon the **"Curated Canvas"** philosophy. Most productivity tools feel like spreadsheets—rigid, cold, and utilitarian. We are moving in the opposite direction. Our goal is to create an editorial environment that feels more like a high-end magazine or a bespoke physical planner than a piece of software.

The "Curated Canvas" relies on **intentional asymmetry**, generous white space, and **tonal depth** rather than structural lines. We reject the "standard" container-based UI. Instead, we use overlapping elements, sophisticated glassmorphism, and high-contrast typography scales to guide the eye. Every interaction should feel like a deliberate movement on a premium, tactile surface.

---

## Color System

Our palette is rooted in a deep Indigo (`primary`) and a vibrant Emerald (`secondary`), supported by a sophisticated range of neutrals that provide a "paper-like" warmth.

### Core Tokens

| Token | Value | Usage |
|-------|-------|-------|
| **Primary** | `#3525cd` | Focus states, critical actions |
| **Primary Container** | `#4f46e5` | Hero elements, signature indigo |
| **Secondary** | `#006c49` | Task completion, progress states |
| **Secondary Container** | `#6cf8bb` | Success backgrounds |
| **Background** | `#f7f9fb` | Base canvas color |
| **Surface** | `#f7f9fb` | Main surface |
| **Surface Lowest** | `#ffffff` | Top layer cards (maximum pop) |
| **On Surface** | `#191c1e` | Primary text |
| **On Surface Variant** | `#464555` | Secondary text, metadata |

### Category Colors

| Category | Color | Background |
|----------|-------|------------|
| Work | Blue | `rgba(59, 130, 246, 0.1)` |
| Personal | Green | `rgba(16, 185, 129, 0.1)` |
| Shopping | Orange | `rgba(249, 115, 22, 0.1)` |
| Health | Purple | `rgba(139, 92, 246, 0.1)` |
| Finance | Gold | `rgba(234, 179, 8, 0.1)` |

### The "No-Line" Rule

**Explicit Instruction:** You are prohibited from using 1px solid borders for sectioning or containment. Boundaries must be defined solely through background color shifts. To separate a list from a sidebar, use `surface-container-low` against a `background` canvas.

### Signature Textures & Glassmorphism

To achieve a custom, high-end feel:
- **Floating Elements:** Use `surface_container_lowest` with an 80% opacity and a `24px` backdrop blur.
- **Hero CTAs:** Apply a subtle linear gradient from `primary_container` to `primary` (top-left to bottom-right) to add "soul" to the indigo.

---

## Typography: The Editorial Voice

We use **Manrope** exclusively. Its geometric yet modern construction allows for an authoritative hierarchy.

| Role | Token | Size | Weight | Intent |
|------|-------|------|--------|--------|
| **Display** | `display-lg` | 3.5rem | 800 | Impactful daily welcomes (e.g., "Good Morning") |
| **Headline** | `headline-md` | 1.75rem | 700 | Primary category headers |
| **Title** | `title-md` | 1.125rem | 600 | Task names and card titles |
| **Body** | `body-md` | 0.875rem | 400 | Notes, descriptions, and metadata |
| **Label** | `label-md` | 0.75rem | 600 | Category tags and priority indicators |

**Editorial Note:** Use `display-lg` with tight tracking (-0.02em) to create a "masthead" feel at the top of the application.

---

## Elevation & Depth

In this system, depth is biological, not mathematical. We use **Tonal Layering** to create hierarchy.

### The Layering Principle

Stack surfaces to create focus:
- **Canvas:** `background` (#f7f9fb)
- **Section:** `surface-container-low` (#f2f4f6)
- **Active Card:** `surface-container-lowest` (#ffffff)

### Ambient Shadows

Use shadows only for interactive floating elements (like a task creation FAB). Use a high blur (32px) at 4% opacity, tinted with `on-surface` (#191c1e).

**Formula:** `0px 20px 40px rgba(25, 28, 30, 0.04)`

### The Ghost Border Fallback

If accessibility requires a stroke, use `outline-variant` at **15% opacity**. Never use a fully opaque border.

---

## Components

### Buttons & Interaction

- **Primary Button:** 8px (`md`) corner radius. Uses `primary` background with `on-primary` text.
- **Secondary Button:** `secondary-container` background, no border.
- **Ghost Action:** No background, `label-md` styling. Interaction is signaled by a slight shift to `surface-container-high` on hover.

### The Editorial Task List

- **No Dividers:** Forbid the use of horizontal lines between tasks. Instead, use `12px` of vertical white space.
- **Progress Rings:** Use `secondary` (Emerald) for the stroke. The "track" of the ring should be `secondary_fixed_dim` at 20% opacity.
- **Category Tags:** Use high-chroma, low-luminance backgrounds with white text.
  - **Style:** `sm` (4px) corner radius, uppercase `label-sm` typography.

### Priority Indicators

Priority should not be a "tag," but a subtle vertical "edge accent" on the left side of a task card:
- **High:** `error` (#ba1a1a) - Red edge
- **Medium:** Tertiary (#7e3000) - Orange edge
- **Low:** `outline` (#777587) - Gray edge

### Input Fields

- **The Minimalist Input:** Standard inputs should have no visible box until focused. On focus, a `surface-container-highest` background fades in with a `md` (8px) corner radius.
- **Search Bar:** Full-width, `surface-container-low` background, subtle icon on left.

### Task Cards

- **Background:** `surface-container-lowest` (white)
- **Border Radius:** 12px
- **Padding:** 16px
- **Spacing:** 12px gap between cards
- **Hover State:** Shift to `surface-container-high` background
- **Checkbox:** 24px circle, custom styling

---

## Screen Designs

### 1. Editorial Todo Dashboard (Desktop)

**Screen ID:** e47603da466e47a5bcd85c4a8b02fffd  
**Resolution:** 2560x2208

**Layout:**
- Left sidebar with brand logo "Elon", categories with task counts
- Top bar with search input, "New Task" indigo button, user profile
- Main content with "Good Morning" heading, filter chips
- Task list with checkboxes, titles, descriptions, category tags, due dates

**Features:**
- Category sidebar (Work, Personal, Shopping, Health, Finance)
- Filter chips: All, Active, Completed
- Search functionality
- Add new task CTA
- Task count badges per category

---

### 2. Task Detail Side Panel (Desktop)

**Screen ID:** 7fbf44dac422402daa37778131266a8a  
**Resolution:** 2560x2048

**Layout:**
- Main dashboard dimmed/blurred in background
- Right side panel with glassmorphism effect
- Form fields for task editing

**Panel Content:**
- Task title input (large, clean)
- Description textarea (multi-line)
- Category dropdown
- Due date picker
- Priority selector (High/Medium/Low)
- Tags input with pill display
- Save/Cancel action buttons

**Styling:**
- Glassmorphism: 85% opacity + 32px backdrop blur
- Consistent indigo primary color
- Editorial typography

---

### 3. Mobile Todo List

**Screen ID:** c5c33f0a46d343bc8de0ab5a40aa5b6a  
**Resolution:** 390x844 (iPhone viewport)

**Layout:**
- Top bar: hamburger menu, search icon, add button
- Horizontal scrollable category chips
- Task list optimized for touch
- Bottom navigation: Tasks, Calendar, Profile

**Mobile-Specific Features:**
- Swipe-to-complete gestures
- Touch-friendly 44x44px minimum targets
- Collapsible sidebar (hamburger menu)
- Bottom sheet for task details
- Horizontal scrolling filters

---

## Do's and Don'ts

### Do

- ✅ Use asymmetrical layouts. Let a task list occupy 60% of the screen while metadata floats in the remaining 40%.
- ✅ Use `surface-bright` for hover states to create a "glow" effect.
- ✅ Prioritize "negative space" as a functional element to reduce cognitive load.
- ✅ Use whitespace to group related items.
- ✅ Apply tonal shifts for hierarchy.
- ✅ Keep touch targets 44x44px minimum.
- ✅ Use motion to explain depth (e.g., cards "sliding" onto a higher tonal layer).

### Don't

- ❌ Use 100% black (#000000). Use `on-surface` (#191c1e) for all text.
- ❌ Use standard Material shadows. They are too "heavy" for an editorial feel.
- ❌ Cram information. If a task has 5 tags, show 2 and a "+X" counter.
- ❌ Use 1px solid borders (`#CCCCCC` etc.). This breaks the "Curated Canvas" aesthetic.
- ❌ Crowd the layout. If you feel like you need a divider, you actually need more white space.

---

## Implementation Guide

### Tailwind CSS Configuration

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3525cd',
          container: '#4f46e5',
          fixed: '#e2dfff',
        },
        secondary: {
          DEFAULT: '#006c49',
          container: '#6cf8bb',
        },
        surface: {
          DEFAULT: '#f7f9fb',
          bright: '#f7f9fb',
          container: {
            low: '#f2f4f6',
            high: '#e6e8ea',
            highest: '#e0e3e5',
            lowest: '#ffffff',
          },
        },
        onSurface: {
          DEFAULT: '#191c1e',
          variant: '#464555',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      backdropBlur: {
        'glass': '24px',
      },
    },
  },
}
```

### React Component Structure

```
src/
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── Chip.tsx
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── TopBar.tsx
│   │   └── BottomNav.tsx
│   └── tasks/
│       ├── TaskList.tsx
│       ├── TaskCard.tsx
│       ├── TaskDetailPanel.tsx
│       └── TaskFilters.tsx
├── hooks/
│   ├── useTasks.ts
│   └── useFilters.ts
├── stores/
│   └── taskStore.ts (Zustand)
└── styles/
    └── globals.css
```

### Zustand Store Example

```typescript
// stores/taskStore.ts
import { create } from 'zustand'

interface Task {
  id: string
  title: string
  description: string
  completed: boolean
  category: Category
  priority: 'high' | 'medium' | 'low'
  dueDate?: string
  tags: string[]
}

interface TaskStore {
  tasks: Task[]
  filters: {
    category?: string
    status?: 'all' | 'active' | 'completed'
    search?: string
  }
  addTask: (task: Omit<Task, 'id'>) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  setFilters: (filters: Partial<TaskStore['filters']>) => void
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],
  filters: {},
  addTask: (task) => set((state) => ({
    tasks: [...state.tasks, { ...task, id: crypto.randomUUID() }]
  })),
  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, ...updates } : t)
  })),
  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter(t => t.id !== id)
  })),
  setFilters: (filters) => set((state) => ({
    filters: { ...state.filters, ...filters }
  })),
}))
```

---

## Accessibility

- **Contrast Ratios:** All text meets WCAG AA standards (4.5:1 minimum)
- **Focus States:** Clear focus indicators using primary color glow
- **Keyboard Navigation:** Full keyboard support for all interactive elements
- **Screen Readers:** Proper ARIA labels and semantic HTML
- **Touch Targets:** Minimum 44x44px for all interactive elements

---

## Performance Considerations

- **Glassmorphism:** Use `will-change: transform` for smooth backdrop-blur animations
- **Virtual Scrolling:** Implement for task lists with 100+ items
- **Image Optimization:** Lazy load any task attachments
- **Bundle Size:** Code-split by route, lazy load non-critical components

---

## Files & Assets

### Design Files
- **Dashboard Screenshot:** [Download](https://lh3.googleusercontent.com/aida/ADBb0ug6UwgohkBAxmXLMrwagrLBO6y1MJ-OBNfkF2n2Lk3fdL9GvEMAS7ewk5Lg9ughCDq0LrOfnPm64GeJKuosbVVMTJ3cRTrMvE2nfeujjYq3snqTXfZ454HUMt5wflmiPaQAdoRUbOn2R5yDanpyhjI1-yX9WiFvHTHRag-PytK1FX8mLAjB_qyBntEzNsr2m47jG3y1NU_4DOoAIe-HdjW3OYITfZ6B47WGNixI0iuUW7cvCUHdU2RPs28)
- **Task Detail Screenshot:** [Download](https://lh3.googleusercontent.com/aida/ADBb0uiTYNpbsJiYzUBfZpHR1GFbxUd-dGY2dI1-p_-JSeI9M4yPKqZfQFv3YDbs1GxMNYkFj1JASxKW8zI23_fV0AYUAA-HEN4KbqNtN2los7ztI7QASeH4-9BvoilX1Pe-SVv9f7cyPOxGuI25ejaI3KsdbOwN3rSXI5UuInXq7P9AEV-bw5Q-tvNHEAoJ-mcEIdLsgqurC4qyLq0v3SvBR87fu02xKwO2V0s_AJGJRb0ezJyYHi3QOVkMRQ)
- **Mobile Screenshot:** [Download](https://lh3.googleusercontent.com/aida/ADBb0ujZ7kn6859uTdw8PXl0WCSH6i_j58F-XmPgc_QoGc79TADPUGSV0XIUeNhmyIqkG-YrS1ZjpR0U9QaHFKIKDbNBH_x8b_diXJLtmckUoJOm2fflzMAj06jp3rX5EneuAKFP0mnxupxo2ce72M2aw8hLZrXdeSdbQnW8AGkR7D9w89DoTAMn8i2ydM6Qarvkt0a82tqV0b9LrPl1svWfEctk6O4cglRimPjU2C8DmTkHg6l8sUwgfE4BIIs)

### HTML Prototypes
- **Dashboard HTML:** Available in Stitch project files
- **Task Detail HTML:** Available in Stitch project files
- **Mobile HTML:** Available in Stitch project files

---

## Next Steps

1. **Review Design:** Share screenshots with stakeholders for feedback
2. **Component Development:** Build React components based on design system
3. **State Management:** Implement Zustand store for task management
4. **Responsive Testing:** Test on multiple devices and screen sizes
5. **Accessibility Audit:** Ensure WCAG compliance
6. **Performance Optimization:** Implement virtual scrolling and code splitting

---

_Design System Version: 1.0_  
_Last Updated: 2026-04-18_  
_Stitch Project: [Todo App - Personal Task Manager](https://stitch.withgoogle.com/projects/1979206247148658535)_
