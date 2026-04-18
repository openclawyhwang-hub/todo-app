import { useTaskStore } from '../../stores/taskStore'
import { TaskCard } from './TaskCard'
import { TaskFilters } from './TaskFilters'

export function TaskList() {
  const { 
    filteredTasks, 
    toggleComplete, 
    setSelectedTask,
    filters,
    setFilters 
  } = useTaskStore()
  
  const tasks = filteredTasks()
  
  return (
    <div className="max-w-4xl">
      <header className="mb-8">
        <h2 className="text-display-lg text-onSurface mb-2">
          早安，Elon
        </h2>
        <p className="text-body-md text-onSurfaceVariant">
          今天你有 {tasks.filter(t => !t.completed).length} 個活躍任務
        </p>
      </header>
      
      <TaskFilters 
        currentFilter={filters.status}
        onFilterChange={(status) => setFilters({ status })}
      />
      
      <div className="mt-6 space-y-3">
        {tasks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-headline-md text-onSurfaceVariant">
              暫無任務
            </p>
            <p className="text-body-md text-onSurfaceVariant mt-2">
              點擊右上角新增第一個任務
            </p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={toggleComplete}
              onClick={setSelectedTask}
            />
          ))
        )}
      </div>
    </div>
  )
}
