import { MainLayout } from './components/layout/MainLayout'
import { TaskList } from './components/tasks/TaskList'
import { TaskDetailPanel } from './components/tasks/TaskDetailPanel'
import { useTaskStore } from './stores/taskStore'

function App() {
  const { selectedTaskId, setSelectedTask } = useTaskStore()
  
  const handleAddTask = () => {
    setSelectedTask('new')
  }
  
  return (
    <MainLayout onAddTask={handleAddTask}>
      <TaskList />
      <TaskDetailPanel 
        isOpen={!!selectedTaskId} 
        onClose={() => setSelectedTask(undefined)} 
        taskId={selectedTaskId === 'new' ? undefined : selectedTaskId}
      />
    </MainLayout>
  )
}

export default App
