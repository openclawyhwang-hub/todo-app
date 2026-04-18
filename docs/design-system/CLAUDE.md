# CLAUDE.md - Todo App AI Development Guide

## Project Overview

**Project:** Todo App - Personal Task Manager  
**Stack:** React + TypeScript + Tailwind CSS + Zustand  
**Design System:** "The Curated Canvas" (Editorial Indigo)  
**Stitch Project:** 1979206247148658535

---

## Design Philosophy

### The Curated Canvas

This is NOT a typical productivity tool. We're building an **editorial experience** that feels like a high-end magazine, not a spreadsheet.

**Core Principles:**
1. **Tonal Layering Over Borders** - Never use 1px solid borders. Define boundaries through background color shifts.
2. **Editorial Typography** - Use extreme scale contrast. Display sizes for heroes, label sizes for metadata.
3. **Ample Negative Space** - Embrace whitespace as a functional tool. Minimum 24px inside cards, 32px between sections.
4. **Glassmorphism & Gradients** - Apply subtle glassmorphism to floating elements (70% opacity + 20px backdrop-blur).

---

## Color Palette

```typescript
// Primary Colors
const colors = {
  primary: '#3525cd',           // Deep indigo for actions
  primaryContainer: '#4f46e5',  // Hero elements
  secondary: '#006c49',         // Success/completion
  secondaryContainer: '#6cf8bb',
  
  // Surfaces
  background: '#f7f9fb',
  surface: '#f7f9fb',
  surfaceLow: '#f2f4f6',
  surfaceHigh: '#e6e8ea',
  surfaceLowest: '#ffffff',     // Cards
  
  // Text
  onSurface: '#191c1e',         // Primary text (NOT black!)
  onSurfaceVariant: '#464555',  // Secondary text
}
```

**Category Colors:**
- Work: Blue (`rgba(59, 130, 246, 0.1)`)
- Personal: Green (`rgba(16, 185, 129, 0.1)`)
- Shopping: Orange (`rgba(249, 115, 22, 0.1)`)
- Health: Purple (`rgba(139, 92, 246, 0.1)`)
- Finance: Gold (`rgba(234, 179, 8, 0.1)`)

---

## Typography (Manrope)

```css
/* Typography Scale */
.display-lg {
  font-size: 3.5rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.headline-md {
  font-size: 1.75rem;
  font-weight: 700;
}

.title-md {
  font-size: 1.125rem;
  font-weight: 600;
}

.body-md {
  font-size: 0.875rem;
  font-weight: 400;
}

.label-md {
  font-size: 0.75rem;
  font-weight: 600;
}
```

---

## Component Guidelines

### ✅ DO

```tsx
// Task Card - Correct
<Card className="bg-surface-lowest rounded-lg p-4 mb-3">
  <div className="flex items-start gap-3">
    <Checkbox />
    <div className="flex-1">
      <h3 className="text-title-md text-onSurface">Task Title</h3>
      <p className="text-body-md text-onSurfaceVariant mt-1">
        Description text here
      </p>
      <div className="flex gap-2 mt-3">
        <Chip variant="work">Work</Chip>
        <span className="text-label-md text-onSurfaceVariant">Due Tomorrow</span>
      </div>
    </div>
  </div>
</Card>

// Button - Correct
<Button 
  variant="primary"
  className="bg-primary text-white rounded-md px-4 py-2 
             bg-gradient-to-br from-primaryContainer to-primary"
>
  Add Task
</Button>

// Input - Correct
<Input 
  className="bg-surface-highest rounded-md px-4 py-3 
             focus:bg-surface-highest focus:ring-2 focus:ring-primary"
  placeholder="Search tasks..."
/>
```

### ❌ DON'T

```tsx
// ❌ Using borders for separation
<Card className="border border-gray-200"> {/* NO! */}

// ❌ Using pure black
<h1 className="text-black"> {/* NO! Use text-onSurface */}

// ❌ Using standard shadows
<div className="shadow-lg"> {/* NO! Use tonal layering */}

// ❌ Using dividers between list items
<div className="border-b border-gray-200"> {/* NO! Use whitespace */}

// ❌ Crowding the layout
<Card className="p-2"> {/* NO! Minimum p-4 (16px), prefer p-6 (24px) */}
```

---

## State Management (Zustand)

```typescript
// stores/taskStore.ts
import { create } from 'zustand'

interface Task {
  id: string
  title: string
  description: string
  completed: boolean
  category: 'work' | 'personal' | 'shopping' | 'health' | 'finance'
  priority: 'high' | 'medium' | 'low'
  dueDate?: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

interface FilterState {
  category?: string
  status: 'all' | 'active' | 'completed'
  search: string
  sortBy: 'dueDate' | 'priority' | 'createdAt'
}

interface TaskStore {
  // State
  tasks: Task[]
  filters: FilterState
  
  // Actions
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  toggleComplete: (id: string) => void
  setFilters: (filters: Partial<FilterState>) => void
  clearFilters: () => void
  
  // Computed
  filteredTasks: () => Task[]
  getTaskById: (id: string) => Task | undefined
  getCategoryCounts: () => Record<string, number>
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  filters: {
    status: 'all',
    search: '',
    sortBy: 'dueDate',
  },
  
  addTask: (task) => set((state) => ({
    tasks: [...state.tasks, {
      ...task,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }]
  })),
  
  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map(t => 
      t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
    )
  })),
  
  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter(t => t.id !== id)
  })),
  
  toggleComplete: (id) => set((state) => ({
    tasks: state.tasks.map(t => 
      t.id === id ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() } : t
    )
  })),
  
  setFilters: (filters) => set((state) => ({
    filters: { ...state.filters, ...filters }
  })),
  
  clearFilters: () => set((state) => ({
    filters: { ...state.filters, category: undefined, status: 'all', search: '' }
  })),
  
  filteredTasks: () => {
    const { tasks, filters } = get()
    return tasks.filter(task => {
      if (filters.category && task.category !== filters.category) return false
      if (filters.status === 'active' && task.completed) return false
      if (filters.status === 'completed' && !task.completed) return false
      if (filters.search) {
        const search = filters.search.toLowerCase()
        return task.title.toLowerCase().includes(search) ||
               task.description.toLowerCase().includes(search)
      }
      return true
    }).sort((a, b) => {
      if (filters.sortBy === 'dueDate') {
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      }
      if (filters.sortBy === 'priority') {
        const priorityOrder = { high: 0, medium: 1, low: 2 }
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })
  },
  
  getTaskById: (id) => get().tasks.find(t => t.id === id),
  
  getCategoryCounts: () => {
    const { tasks } = get()
    return tasks.reduce((acc, task) => {
      acc[task.category] = (acc[task.category] || 0) + 1
      return acc
    }, {} as Record<string, number>)
  },
}))
```

---

## Component Architecture

### File Structure

```
src/
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Checkbox.tsx
│   │   ├── Chip.tsx
│   │   ├── Input.tsx
│   │   └── GlassPanel.tsx
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── TopBar.tsx
│   │   ├── BottomNav.tsx
│   │   └── MainLayout.tsx
│   └── tasks/
│       ├── TaskList.tsx
│       ├── TaskCard.tsx
│       ├── TaskDetailPanel.tsx
│       ├── TaskFilters.tsx
│       ├── TaskForm.tsx
│       └── PriorityIndicator.tsx
├── hooks/
│   ├── useTasks.ts
│   ├── useFilters.ts
│   └── useMediaQuery.ts
├── stores/
│   └── taskStore.ts
├── types/
│   └── task.ts
├── utils/
│   ├── date.ts
│   └── priority.ts
└── styles/
    └── globals.css
```

### Key Components

#### GlassPanel (Signature Component)

```tsx
// components/ui/GlassPanel.tsx
interface GlassPanelProps {
  children: React.ReactNode
  className?: string
  blur?: number
  opacity?: number
}

export function GlassPanel({ 
  children, 
  className = '',
  blur = 24,
  opacity = 0.85
}: GlassPanelProps) {
  return (
    <div 
      className={`backdrop-blur-[${blur}px] bg-surface-lowest/${opacity} ${className}`}
      style={{
        backdropFilter: `blur(${blur}px)`,
        WebkitBackdropFilter: `blur(${blur}px)`,
      }}
    >
      {children}
    </div>
  )
}
```

#### TaskCard

```tsx
// components/tasks/TaskCard.tsx
interface TaskCardProps {
  task: Task
  onToggle: (id: string) => void
  onClick: (id: string) => void
}

export function TaskCard({ task, onToggle, onClick }: TaskCardProps) {
  const priorityColors = {
    high: 'border-l-error',
    medium: 'border-l-tertiary',
    low: 'border-l-outline',
  }
  
  return (
    <Card 
      className={`
        bg-surface-lowest rounded-lg p-4 mb-3
        border-l-4 ${priorityColors[task.priority]}
        hover:bg-surface-high transition-colors
        ${task.completed ? 'opacity-60' : ''}
      `}
      onClick={() => onClick(task.id)}
    >
      <div className="flex items-start gap-3">
        <Checkbox 
          checked={task.completed}
          onCheckedChange={() => onToggle(task.id)}
        />
        <div className="flex-1">
          <h3 className={`
            text-title-md 
            ${task.completed ? 'line-through text-onSurfaceVariant' : 'text-onSurface'}
          `}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-body-md text-onSurfaceVariant mt-1">
              {task.description}
            </p>
          )}
          <div className="flex items-center gap-2 mt-3">
            <Chip variant={task.category}>{task.category}</Chip>
            {task.dueDate && (
              <span className="text-label-md text-onSurfaceVariant">
                {formatDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
```

---

## Tailwind Configuration

```javascript
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3525cd',
          container: '#4f46e5',
          fixed: '#e2dfff',
          fixedDim: '#c3c0ff',
        },
        secondary: {
          DEFAULT: '#006c49',
          container: '#6cf8bb',
          fixed: '#6ffbbe',
          fixedDim: '#4edea3',
        },
        error: {
          DEFAULT: '#ba1a1a',
          container: '#ffdad6',
        },
        tertiary: {
          DEFAULT: '#7e3000',
          container: '#a44100',
        },
        outline: {
          DEFAULT: '#777587',
          variant: '#c7c4d8',
        },
        surface: {
          DEFAULT: '#f7f9fb',
          bright: '#f7f9fb',
          dim: '#d8dadc',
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
      fontSize: {
        'display-lg': ['3.5rem', { letterSpacing: '-0.02em', fontWeight: '800' }],
        'headline-md': ['1.75rem', { letterSpacing: '-0.01em', fontWeight: '700' }],
        'title-md': ['1.125rem', { fontWeight: '600' }],
        'body-md': ['0.875rem', { fontWeight: '400' }],
        'label-md': ['0.75rem', { fontWeight: '600', letterSpacing: '0.05em' }],
      },
      borderRadius: {
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      backdropBlur: {
        'glass': '24px',
        'drawer': '32px',
      },
      boxShadow: {
        'ambient': '0px 20px 40px rgba(25, 28, 30, 0.04)',
        'ambient-lg': '0px 32px 64px rgba(25, 28, 30, 0.06)',
      },
    },
  },
  plugins: [],
}
```

---

## Global Styles

```css
/* styles/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap');

@layer base {
  * {
    @apply border-border;
  }
  
  body {
    @apply bg-surface text-onSurface font-sans antialiased;
  }
  
  /* Smooth scrolling */
  html {
    scroll-behavior: smooth;
  }
  
  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  
  ::-webkit-scrollbar-track {
    @apply bg-surface-container-low;
  }
  
  ::-webkit-scrollbar-thumb {
    @apply bg-outline/30 rounded-full;
  }
  
  ::-webkit-scrollbar-thumb:hover {
    @apply bg-outline/50;
  }
}

@layer components {
  /* Editorial Card */
  .card-editorial {
    @apply bg-surface-lowest rounded-lg p-6;
    @apply transition-all duration-200;
    @apply hover:shadow-ambient;
  }
  
  /* Glass Panel */
  .glass-panel {
    @apply bg-surface-lowest/85 backdrop-blur-glass;
    @apply border border-outline/15;
  }
  
  /* Priority Edge Accent */
  .priority-high {
    @apply border-l-4 border-l-error;
  }
  
  .priority-medium {
    @apply border-l-4 border-l-tertiary;
  }
  
  .priority-low {
    @apply border-l-4 border-l-outline;
  }
}

@layer utilities {
  /* Text truncation */
  .text-truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  
  /* Smooth fade */
  .fade-in {
    animation: fadeIn 0.2s ease-in-out;
  }
  
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: translateY(0); }
  }
}
```

---

## Testing Guidelines

### Unit Tests

```typescript
// __tests__/taskStore.test.ts
import { useTaskStore } from '../stores/taskStore'

describe('Task Store', () => {
  it('should add a new task', () => {
    const { addTask, tasks } = useTaskStore.getState()
    
    addTask({
      title: 'Test Task',
      description: 'Test Description',
      category: 'work',
      priority: 'high',
      completed: false,
      tags: [],
    })
    
    const newTasks = useTaskStore.getState().tasks
    expect(newTasks.length).toBe(tasks.length + 1)
    expect(newTasks[newTasks.length - 1].title).toBe('Test Task')
  })
  
  it('should filter tasks by status', () => {
    const { setFilters, filteredTasks } = useTaskStore.getState()
    
    setFilters({ status: 'active' })
    const activeTasks = filteredTasks()
    
    activeTasks.forEach(task => {
      expect(task.completed).toBe(false)
    })
  })
})
```

### Component Tests

```typescript
// __tests__/TaskCard.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { TaskCard } from '../components/tasks/TaskCard'

describe('TaskCard', () => {
  const mockTask = {
    id: '1',
    title: 'Test Task',
    description: 'Test Description',
    completed: false,
    category: 'work',
    priority: 'high',
    tags: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  
  it('should render task title and description', () => {
    render(<TaskCard task={mockTask} onToggle={() => {}} onClick={() => {}} />)
    
    expect(screen.getByText('Test Task')).toBeInTheDocument()
    expect(screen.getByText('Test Description')).toBeInTheDocument()
  })
  
  it('should call onToggle when checkbox is clicked', () => {
    const onToggle = vi.fn()
    render(<TaskCard task={mockTask} onToggle={onToggle} onClick={() => {}} />)
    
    fireEvent.click(screen.getByRole('checkbox'))
    expect(onToggle).toHaveBeenCalledWith('1')
  })
  
  it('should show priority indicator', () => {
    render(<TaskCard task={mockTask} onToggle={() => {}} onClick={() => {}} />)
    
    expect(screen.getByRole('article')).toHaveClass('border-l-error')
  })
})
```

---

## Performance Tips

1. **Virtual Scrolling:** Use `@tanstack/react-virtual` for lists with 100+ tasks
2. **Memoization:** Wrap expensive computations with `useMemo`
3. **Debouncing:** Debounce search input (300ms)
4. **Code Splitting:** Lazy load non-critical components
5. **Image Optimization:** Use next/image or lazy loading for attachments

```tsx
// Example: Virtual scrolling for large task lists
import { useVirtualizer } from '@tanstack/react-virtual'

function TaskList({ tasks }: { tasks: Task[] }) {
  const parentRef = useRef<HTMLDivElement>(null)
  
  const virtualizer = useVirtualizer({
    count: tasks.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 100, // Estimated height per task
    overscan: 5,
  })
  
  return (
    <div ref={parentRef} className="h-[600px] overflow-auto">
      <div style={{ height: `${virtualizer.getTotalSize()}px` }}>
        {virtualizer.getVirtualItems().map((virtualRow) => (
          <TaskCard
            key={tasks[virtualRow.index].id}
            task={tasks[virtualRow.index]}
            style={{
              transform: `translateY(${virtualRow.start}px)`,
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
            }}
          />
        ))}
      </div>
    </div>
  )
}
```

---

## Accessibility Checklist

- [ ] All interactive elements have focus states
- [ ] Color contrast meets WCAG AA (4.5:1)
- [ ] Keyboard navigation works for all features
- [ ] Screen reader announcements for task updates
- [ ] Touch targets are 44x44px minimum
- [ ] Form inputs have proper labels
- [ ] Error messages are clear and actionable

---

## Development Workflow

1. **Create Branch:** `git checkout -b feature/task-form`
2. **Develop Component:** Build with design system guidelines
3. **Write Tests:** Unit + component tests
4. **Review Design:** Compare against Stitch screenshots
5. **Accessibility Check:** Run axe-core or similar
6. **Performance Check:** Lighthouse score > 90
7. **Submit PR:** Request review from team

---

## Resources

- **Design System:** [DESIGN.md](./DESIGN.md)
- **Stitch Project:** https://stitch.withgoogle.com/projects/1979206247148658535
- **Figma Files:** Available in project docs
- **Component Library:** Follow Radix UI primitives

---

_Last Updated: 2026-04-18_  
_Version: 1.0_
