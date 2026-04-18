import { useEffect, useState } from 'react'
import { useTaskStore } from '../../stores/taskStore'
import { Task, Category, CATEGORY_CONFIG } from '../../types/task'
import { X } from 'lucide-react'
import { Button } from '../ui/Button'
import { Chip } from '../ui/Chip'

interface TaskDetailPanelProps {
  isOpen: boolean
  onClose: () => void
  taskId?: string
}

export function TaskDetailPanel({ isOpen, onClose, taskId }: TaskDetailPanelProps) {
  const { getTaskById, addTask, updateTask } = useTaskStore()
  const existingTask = taskId && taskId !== 'new' ? getTaskById(taskId) : undefined
  
  const [formData, setFormData] = useState<Partial<Task>>({
    title: '',
    description: '',
    category: 'work',
    priority: 'medium',
    completed: false,
    tags: [],
    dueDate: '',
  })
  
  useEffect(() => {
    if (existingTask) {
      setFormData(existingTask)
    } else {
      setFormData({
        title: '',
        description: '',
        category: 'work',
        priority: 'medium',
        completed: false,
        tags: [],
        dueDate: '',
      })
    }
  }, [existingTask])
  
  const handleSubmit = () => {
    if (!formData.title?.trim()) return
    
    if (existingTask) {
      updateTask(existingTask.id, formData)
    } else {
      addTask(formData as Omit<Task, 'id' | 'createdAt' | 'updatedAt'>)
    }
    onClose()
  }
  
  if (!isOpen) return null
  
  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-onSurface/20 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      
      {/* Panel */}
      <aside className="fixed right-0 top-0 h-full w-full max-w-md bg-surface-lowest shadow-ambient-lg z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-outline/15">
          <h2 className="text-headline-md">
            {existingTask ? '編輯任務' : '新增任務'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface-container-high rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-onSurfaceVariant" />
          </button>
        </div>
        
        {/* Form */}
        <div className="flex-1 overflow-auto p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-label-md text-onSurfaceVariant mb-2">
              標題 *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full text-headline-md px-4 py-3 rounded-md bg-surface-container-highest focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="任務標題"
              autoFocus
            />
          </div>
          
          {/* Description */}
          <div>
            <label className="block text-label-md text-onSurfaceVariant mb-2">
              描述
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full text-body-md px-4 py-3 rounded-md bg-surface-container-highest focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={4}
              placeholder="任務描述..."
            />
          </div>
          
          {/* Category */}
          <div>
            <label className="block text-label-md text-onSurfaceVariant mb-2">
              分類
            </label>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(CATEGORY_CONFIG) as Category[]).map((category) => (
                <Chip
                  key={category}
                  variant={category}
                  active={formData.category === category}
                  onClick={() => setFormData({ ...formData, category })}
                >
                  {CATEGORY_CONFIG[category].label}
                </Chip>
              ))}
            </div>
          </div>
          
          {/* Priority */}
          <div>
            <label className="block text-label-md text-onSurfaceVariant mb-2">
              優先級
            </label>
            <div className="flex gap-2">
              {(['high', 'medium', 'low'] as const).map((priority) => (
                <button
                  key={priority}
                  onClick={() => setFormData({ ...formData, priority })}
                  className={`
                    flex-1 py-3 rounded-md text-label-md font-medium transition-all
                    ${formData.priority === priority
                      ? priority === 'high'
                        ? 'bg-error text-white'
                        : priority === 'medium'
                        ? 'bg-tertiary text-white'
                        : 'bg-outline text-white'
                      : 'bg-surface-container-high text-onSurfaceVariant hover:bg-surface-container-highest'
                    }
                  `}
                >
                  {priority === 'high' ? '高' : priority === 'medium' ? '中' : '低'}
                </button>
              ))}
            </div>
          </div>
          
          {/* Due Date */}
          <div>
            <label className="block text-label-md text-onSurfaceVariant mb-2">
              到期日
            </label>
            <input
              type="date"
              value={formData.dueDate ? new Date(formData.dueDate).toISOString().split('T')[0] : ''}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              className="w-full px-4 py-3 rounded-md bg-surface-container-highest focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          {/* Tags */}
          <div>
            <label className="block text-label-md text-onSurfaceVariant mb-2">
              標籤
            </label>
            <input
              placeholder="輸入標籤後按 Enter"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.currentTarget.value) {
                  e.preventDefault()
                  const newTag = e.currentTarget.value.trim()
                  if (newTag && !formData.tags?.includes(newTag)) {
                    setFormData({ 
                      ...formData, 
                      tags: [...(formData.tags || []), newTag] 
                    })
                    e.currentTarget.value = ''
                  }
                }
              }}
              className="w-full px-4 py-3 rounded-md bg-surface-container-highest focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.tags?.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 bg-surface-container-high px-3 py-1 rounded-full text-label-md"
                >
                  #{tag}
                  <button
                    onClick={() => setFormData({
                      ...formData,
                      tags: formData.tags?.filter(t => t !== tag) || []
                    })}
                    className="hover:text-error"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
        
        {/* Actions */}
        <div className="p-6 border-t border-outline/15 flex gap-3">
          <Button variant="ghost" onClick={onClose} className="flex-1">
            取消
          </Button>
          <Button onClick={handleSubmit} className="flex-1">
            {existingTask ? '儲存' : '新增'}
          </Button>
        </div>
      </aside>
    </>
  )
}
