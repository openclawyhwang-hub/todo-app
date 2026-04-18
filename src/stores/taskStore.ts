import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Task, FilterState, Category } from '../types/task'

interface TaskStore {
  // State
  tasks: Task[]
  filters: FilterState
  selectedTaskId?: string
  
  // Actions
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  toggleComplete: (id: string) => void
  setFilters: (filters: Partial<FilterState>) => void
  clearFilters: () => void
  setSelectedTask: (id: string | undefined) => void
  
  // Computed
  filteredTasks: () => Task[]
  getTaskById: (id: string) => Task | undefined
  getCategoryCounts: () => Record<Category, number>
  getCompletedCount: () => number
  getTotalCount: () => number
}

const defaultFilters: FilterState = {
  status: 'all',
  search: '',
  sortBy: 'dueDate',
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [],
      filters: defaultFilters,
      selectedTaskId: undefined,
      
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
        filters: { ...state.filters, ...defaultFilters }
      })),
      
      setSelectedTask: (id) => set({ selectedTaskId: id }),
      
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
            if (!a.dueDate && !b.dueDate) return 0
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
        const counts: Record<Category, number> = {
          work: 0,
          personal: 0,
          shopping: 0,
          health: 0,
          finance: 0,
        }
        tasks.forEach(task => {
          counts[task.category]++
        })
        return counts
      },
      
      getCompletedCount: () => get().tasks.filter(t => t.completed).length,
      
      getTotalCount: () => get().tasks.length,
    }),
    {
      name: 'todo-app-storage',
      partialize: (state) => ({ tasks: state.tasks }),
    }
  )
)
