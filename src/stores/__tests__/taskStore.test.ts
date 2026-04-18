import { describe, it, expect, beforeEach } from 'vitest'
import { useTaskStore } from '../taskStore'

describe('Task Store', () => {
  beforeEach(() => {
    useTaskStore.setState({ tasks: [] })
  })
  
  it('should add a new task', () => {
    const { addTask } = useTaskStore.getState()
    
    addTask({
      title: '測試任務',
      description: '測試描述',
      category: 'work',
      priority: 'high',
      completed: false,
      tags: [],
    })
    
    const newTasks = useTaskStore.getState().tasks
    expect(newTasks.length).toBe(1)
    expect(newTasks[0].title).toBe('測試任務')
  })
  
  it('should toggle task completion', () => {
    const { addTask, toggleComplete } = useTaskStore.getState()
    
    addTask({
      title: '完成測試',
      description: '',
      category: 'personal',
      priority: 'medium',
      completed: false,
      tags: [],
    })
    
    const task = useTaskStore.getState().tasks[0]
    toggleComplete(task.id)
    
    const updatedTask = useTaskStore.getState().getTaskById(task.id)
    expect(updatedTask?.completed).toBe(true)
  })
  
  it('should filter tasks by status', () => {
    const { addTask, setFilters, filteredTasks } = useTaskStore.getState()
    
    addTask({
      title: '活躍任務',
      description: '',
      category: 'work',
      priority: 'high',
      completed: false,
      tags: [],
    })
    
    addTask({
      title: '已完成任務',
      description: '',
      category: 'work',
      priority: 'medium',
      completed: true,
      tags: [],
    })
    
    setFilters({ status: 'active' })
    const activeTasks = filteredTasks()
    
    expect(activeTasks.length).toBe(1)
    expect(activeTasks[0].completed).toBe(false)
  })
  
  it('should search tasks by title and description', () => {
    const { addTask, setFilters, filteredTasks } = useTaskStore.getState()
    
    addTask({
      title: '重要會議',
      description: '與團隊討論專案進度',
      category: 'work',
      priority: 'high',
      completed: false,
      tags: [],
    })
    
    setFilters({ search: '會議' })
    const results = filteredTasks()
    expect(results.length).toBe(1)
    
    setFilters({ search: '團隊' })
    const descriptionResults = filteredTasks()
    expect(descriptionResults.length).toBe(1)
  })
  
  it('should calculate category counts', () => {
    const { addTask, getCategoryCounts } = useTaskStore.getState()
    
    addTask({
      title: '工作任務',
      description: '',
      category: 'work',
      priority: 'high',
      completed: false,
      tags: [],
    })
    
    addTask({
      title: '個人任務',
      description: '',
      category: 'personal',
      priority: 'medium',
      completed: false,
      tags: [],
    })
    
    const counts = getCategoryCounts()
    expect(counts.work).toBe(1)
    expect(counts.personal).toBe(1)
  })
})
