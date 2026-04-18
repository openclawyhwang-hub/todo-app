# Todo App - Visual Design

> **Personal Task Manager** - React + TypeScript + Tailwind CSS + Zustand

---

## 📋 Overview

This is the visual design repository for the Todo App, a modern personal task management application built with an editorial-first approach. The design follows **"The Curated Canvas"** philosophy, treating task management as a form of mental clarity rather than mere utility.

**Stitch Project:** [Todo App - Personal Task Manager](https://stitch.withgoogle.com/projects/1979206247148658535)

---

## 🎨 Design System

### Philosophy: The Curated Canvas

Most productivity tools feel like spreadsheets—rigid, cold, and utilitarian. We're moving in the opposite direction:

- **Editorial Environment** - Feels like a high-end magazine, not software
- **Intentional Asymmetry** - Dynamic layouts that guide the eye
- **Tonal Depth** - Background color shifts instead of borders
- **Generous Whitespace** - Reduces cognitive load
- **Sophisticated Glassmorphism** - Floating elements with backdrop blur

### Color Palette

| Role | Color | Usage |
|------|-------|-------|
| **Primary** | `#3525cd` | Actions, focus states |
| **Primary Container** | `#4f46e5` | Hero elements |
| **Secondary** | `#006c49` | Success, completion |
| **Background** | `#f7f9fb` | Base canvas |
| **Surface** | `#ffffff` | Cards, panels |
| **Text** | `#191c1e` | Primary text (never pure black) |

### Typography

**Font:** Manrope (Google Fonts)

- **Display LG:** 3.5rem / 800 weight - Hero welcomes
- **Headline MD:** 1.75rem / 700 weight - Section headers
- **Title MD:** 1.125rem / 600 weight - Task titles
- **Body MD:** 0.875rem / 400 weight - Descriptions
- **Label MD:** 0.75rem / 600 weight - Tags, metadata

---

## 📱 Screens

### 1. Editorial Dashboard (Desktop)

![Dashboard](./screenshots/01-dashboard.png)

**Key Features:**
- Left sidebar with category navigation
- Top bar with search and add task CTA
- Filter chips: All, Active, Completed
- Task cards with priority indicators
- Progress ring showing completion rate

**Resolution:** 2560x2208  
**Stitch Screen ID:** e47603da466e47a5bcd85c4a8b02fffd

---

### 2. Task Detail Panel (Desktop)

![Task Detail](./screenshots/02-task-detail.png)

**Key Features:**
- Glassmorphism side panel (85% opacity + 32px blur)
- Task title and description inputs
- Category dropdown and due date picker
- Priority selector (High/Medium/Low)
- Tags input with pill display
- Save/Cancel actions

**Resolution:** 2560x2048  
**Stitch Screen ID:** 7fbf44dac422402daa37778131266a8a

---

### 3. Mobile Interface

![Mobile](./screenshots/03-mobile.png)

**Key Features:**
- Touch-optimized layout (390x844)
- Bottom navigation: Tasks, Calendar, Profile
- Horizontal scrollable category chips
- Swipe-to-complete gestures
- Hamburger menu for sidebar

**Resolution:** 390x844  
**Stitch Screen ID:** c5c33f0a46d343bc8de0ab5a40aa5b6a

---

## 📁 File Structure

```
docs/design-system/
├── DESIGN.md              # Complete design system documentation
├── CLAUDE.md              # AI development guide
├── README.md              # This file
└── screenshots/
    ├── 01-dashboard.png   # Desktop dashboard
    ├── 02-task-detail.png # Task detail panel
    └── 03-mobile.png      # Mobile interface
```

---

## 🛠️ Tech Stack

- **Frontend Framework:** React 18
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 3
- **State Management:** Zustand
- **Fonts:** Manrope (Google Fonts)
- **Icons:** Lucide React or Heroicons

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd todo-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

### 4. Open in Browser

Navigate to `http://localhost:3000`

---

## 📖 Documentation

- **[DESIGN.md](./DESIGN.md)** - Complete design system specification
  - Color system
  - Typography
  - Components
  - Do's and Don'ts
  - Implementation guide

- **[CLAUDE.md](./CLAUDE.md)** - AI-assisted development guide
  - Component patterns
  - State management examples
  - Testing guidelines
  - Performance tips

---

## ✅ Features

### Core Functionality

- [x] Add, edit, delete tasks
- [x] Mark tasks complete/incomplete
- [x] Categories (Work, Personal, Shopping, Health, Finance)
- [x] Custom colored tags
- [x] Due date setting
- [x] Filters (All, Active, Completed)
- [x] Search functionality
- [x] Priority levels (High, Medium, Low)

### Design Features

- [x] Editorial typography
- [x] Tonal layering (no borders)
- [x] Glassmorphism effects
- [x] Priority edge accents
- [x] Category color coding
- [x] Responsive design (Desktop + Mobile)
- [x] Smooth animations

---

## 🎯 Design Principles

### The "No-Line" Rule

**Never use 1px solid borders for sectioning.** Define boundaries through:

1. Background color shifts
2. Tonal transitions
3. Negative space (minimum 12px gaps)

### The Layering Principle

Treat the UI as physical layers:

```
Base Layer:      background (#f7f9fb)
Section Layer:   surface-container-low (#f2f4f6)
Active Layer:    surface-container-lowest (#ffffff)
```

### Ambient Shadows

Use shadows sparingly, only for floating elements:

```css
box-shadow: 0px 20px 40px rgba(25, 28, 30, 0.04);
```

### The Ghost Border Fallback

If accessibility requires a stroke:

```css
border: 1px solid rgba(199, 196, 216, 0.15); /* outline-variant at 15% */
```

---

## 🧪 Testing

### Run Tests

```bash
npm test
```

### Accessibility Audit

```bash
npm run axe
```

### Performance Check

```bash
npm run lighthouse
```

---

## 📊 Performance Targets

- **Lighthouse Score:** > 90
- **First Contentful Paint:** < 1.5s
- **Time to Interactive:** < 3.5s
- **Bundle Size:** < 200KB (gzipped)

---

## ♿ Accessibility

- ✅ WCAG AA contrast ratios (4.5:1 minimum)
- ✅ Keyboard navigation for all features
- ✅ Screen reader support with ARIA labels
- ✅ Focus indicators on all interactive elements
- ✅ Touch targets 44x44px minimum

---

## 🎨 Design Tools

- **Google Stitch:** Visual design and prototyping
- **Figma:** Component library (optional)
- **Tailwind CSS:** Implementation
- **axe-core:** Accessibility testing

---

## 📝 Development Workflow

1. **Design Review:** Study Stitch screenshots
2. **Component Development:** Build with design system
3. **Write Tests:** Unit + component tests
4. **Accessibility Check:** Run axe-core
5. **Performance Check:** Lighthouse
6. **Code Review:** Submit PR

---

## 🔗 Resources

- **Stitch Project:** https://stitch.withgoogle.com/projects/1979206247148658535
- **Tailwind CSS:** https://tailwindcss.com
- **Zustand:** https://zustand-demo.pmnd.rs
- **Manrope Font:** https://fonts.google.com/specimen/Manrope

---

## 📄 License

This project is private and proprietary.

---

**Last Updated:** 2026-04-18  
**Version:** 1.0.0  
**Design System:** The Curated Canvas v1.0
