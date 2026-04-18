import { Chip } from '../ui/Chip'

interface TaskFiltersProps {
  currentFilter: 'all' | 'active' | 'completed'
  onFilterChange: (filter: 'all' | 'active' | 'completed') => void
}

export function TaskFilters({ currentFilter, onFilterChange }: TaskFiltersProps) {
  const filters = [
    { id: 'all' as const, label: '全部' },
    { id: 'active' as const, label: '活躍' },
    { id: 'completed' as const, label: '已完成' },
  ]
  
  return (
    <div className="flex gap-2">
      {filters.map((filter) => (
        <Chip
          key={filter.id}
          variant="default"
          active={currentFilter === filter.id}
          onClick={() => onFilterChange(filter.id)}
        >
          {filter.label}
        </Chip>
      ))}
    </div>
  )
}
