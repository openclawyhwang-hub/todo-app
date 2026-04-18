import { Search, Plus } from 'lucide-react'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import { useTaskStore } from '../../stores/taskStore'

interface TopBarProps {
  onAddTask: () => void
}

export function TopBar({ onAddTask }: TopBarProps) {
  const { filters, setFilters } = useTaskStore()
  
  return (
    <header className="h-20 bg-surface border-b border-outline/15 px-8 flex items-center justify-between">
      <div className="flex-1 max-w-xl relative">
        <Input
          placeholder="搜尋任務..."
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
          className="pl-10"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-onSurfaceVariant" />
      </div>
      
      <div className="flex items-center gap-4">
        <Button onClick={onAddTask}>
          <Plus className="w-5 h-5 mr-2" />
          新增任務
        </Button>
        <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-white font-bold">
          E
        </div>
      </div>
    </header>
  )
}
