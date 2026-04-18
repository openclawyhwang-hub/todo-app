export type Category = 'work' | 'personal' | 'shopping' | 'health' | 'finance'
export type Priority = 'high' | 'medium' | 'low'

export interface Task {
  id: string
  title: string
  description: string
  completed: boolean
  category: Category
  priority: Priority
  dueDate?: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface FilterState {
  category?: Category
  status: 'all' | 'active' | 'completed'
  search: string
  sortBy: 'dueDate' | 'priority' | 'createdAt'
}

export interface CategoryConfig {
  id: Category
  label: string
  color: string
  bgColor: string
  icon: string
}

export const CATEGORY_CONFIG: Record<Category, CategoryConfig> = {
  work: {
    id: 'work',
    label: '工作',
    color: '#3b82f6',
    bgColor: 'rgba(59, 130, 246, 0.1)',
    icon: 'briefcase',
  },
  personal: {
    id: 'personal',
    label: '個人',
    color: '#10b981',
    bgColor: 'rgba(16, 185, 129, 0.1)',
    icon: 'user',
  },
  shopping: {
    id: 'shopping',
    label: '購物',
    color: '#f97316',
    bgColor: 'rgba(249, 115, 22, 0.1)',
    icon: 'shopping-cart',
  },
  health: {
    id: 'health',
    label: '健康',
    color: '#8b5cf6',
    bgColor: 'rgba(139, 92, 246, 0.1)',
    icon: 'heart',
  },
  finance: {
    id: 'finance',
    label: '財務',
    color: '#eab308',
    bgColor: 'rgba(234, 179, 8, 0.1)',
    icon: 'dollar-sign',
  },
}
