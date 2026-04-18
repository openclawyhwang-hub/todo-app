import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { TaskCard } from '../TaskCard'

describe('TaskCard', () => {
  const mockTask = {
    id: '1',
    title: '測試任務',
    description: '測試描述',
    completed: false,
    category: 'work' as const,
    priority: 'high' as const,
    tags: ['重要', '緊急'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  
  it('should render task title and description', () => {
    render(
      <TaskCard 
        task={mockTask} 
        onToggle={vi.fn()} 
        onClick={vi.fn()} 
      />
    )
    
    expect(screen.getByText('測試任務')).toBeInTheDocument()
    expect(screen.getByText('測試描述')).toBeInTheDocument()
  })
  
  it('should call onToggle when checkbox is clicked', () => {
    const onToggle = vi.fn()
    render(
      <TaskCard 
        task={mockTask} 
        onToggle={onToggle} 
        onClick={vi.fn()} 
      />
    )
    
    const checkbox = screen.getByRole('checkbox')
    fireEvent.click(checkbox)
    
    expect(onToggle).toHaveBeenCalledWith('1')
  })
  
  it('should show priority indicator', () => {
    render(
      <TaskCard 
        task={mockTask} 
        onToggle={vi.fn()} 
        onClick={vi.fn()} 
      />
    )
    
    const article = screen.getByRole('article')
    expect(article).toHaveClass('border-l-error')
  })
  
  it('should display category chip', () => {
    render(
      <TaskCard 
        task={mockTask} 
        onToggle={vi.fn()} 
        onClick={vi.fn()} 
      />
    )
    
    expect(screen.getByText('工作')).toBeInTheDocument()
  })
  
  it('should show tag pills', () => {
    render(
      <TaskCard 
        task={mockTask} 
        onToggle={vi.fn()} 
        onClick={vi.fn()} 
      />
    )
    
    expect(screen.getByText('#重要')).toBeInTheDocument()
    expect(screen.getByText('#緊急')).toBeInTheDocument()
  })
  
  it('should apply line-through when completed', () => {
    const completedTask = { ...mockTask, completed: true }
    render(
      <TaskCard 
        task={completedTask} 
        onToggle={vi.fn()} 
        onClick={vi.fn()} 
      />
    )
    
    const title = screen.getByText('測試任務')
    expect(title).toHaveClass('line-through')
  })
})
