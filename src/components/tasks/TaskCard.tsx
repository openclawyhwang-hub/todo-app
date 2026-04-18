import { Task } from '../../types/task'
import { CATEGORY_CONFIG } from '../../types/task'
import { Checkbox } from '../ui/Checkbox'
import { Chip } from '../ui/Chip'
import { formatDistanceToNow } from 'date-fns'
import { zhTW } from 'date-fns/locale'

interface TaskCardProps {
  task: Task
  onToggle: (id: string) => void
  onClick: (id: string) => void
}

export function TaskCard({ task, onToggle, onClick }: TaskCardProps) {
  const categoryConfig = CATEGORY_CONFIG[task.category]
  
  const priorityBorderClass = {
    high: 'border-l-error',
    medium: 'border-l-tertiary',
    low: 'border-l-outline',
  }[task.priority]
  
  return (
    <article
      className={`
        card-editorial
        border-l-4 ${priorityBorderClass}
        ${task.completed ? 'opacity-60' : ''}
        cursor-pointer
      `}
      onClick={() => onClick(task.id)}
    >
      <div className="flex items-start gap-3">
        <div onClick={(e) => e.stopPropagation()}>
          <Checkbox
            checked={task.completed}
            onCheckedChange={() => onToggle(task.id)}
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className={`
            text-title-md
            ${task.completed ? 'line-through text-onSurfaceVariant' : 'text-onSurface'}
          `}>
            {task.title}
          </h3>
          
          {task.description && (
            <p className="text-body-md text-onSurfaceVariant mt-1 line-clamp-2">
              {task.description}
            </p>
          )}
          
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <Chip variant={task.category}>
              {categoryConfig.label}
            </Chip>
            
            {task.dueDate && (
              <span className="text-label-md text-onSurfaceVariant">
                {formatDistanceToNow(new Date(task.dueDate), { 
                  addSuffix: true,
                  locale: zhTW 
                })}
              </span>
            )}
            
            {task.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-label-md text-onSurfaceVariant bg-surface-container-high px-2 py-0.5 rounded"
              >
                #{tag}
              </span>
            ))}
            
            {task.tags.length > 3 && (
              <span className="text-label-md text-onSurfaceVariant">
                +{task.tags.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
