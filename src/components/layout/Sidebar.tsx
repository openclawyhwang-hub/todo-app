import { useTaskStore } from '../../stores/taskStore'
import { CATEGORY_CONFIG, Category } from '../../types/task'
import { Chip } from '../ui/Chip'
import { 
  LayoutGrid, 
  Briefcase, 
  User, 
  ShoppingCart, 
  Heart, 
  DollarSign 
} from 'lucide-react'

const categoryIcons = {
  work: Briefcase,
  personal: User,
  shopping: ShoppingCart,
  health: Heart,
  finance: DollarSign,
}

export function Sidebar() {
  const { filters, setFilters, getCategoryCounts } = useTaskStore()
  const counts = getCategoryCounts()
  
  const handleCategoryClick = (category: Category | undefined) => {
    setFilters({ category })
  }
  
  return (
    <aside className="w-64 bg-surface-container-low h-full p-6 flex flex-col">
      {/* Brand */}
      <div className="mb-8">
        <h1 className="text-display-lg text-primary">Elon</h1>
        <p className="text-body-md text-onSurfaceVariant mt-1">Task Manager</p>
      </div>
      
      {/* All Tasks */}
      <Chip
        variant="default"
        active={!filters.category}
        onClick={() => handleCategoryClick(undefined)}
        className="w-full justify-start mb-2"
      >
        <LayoutGrid className="w-4 h-4 mr-2" />
        所有任務
      </Chip>
      
      {/* Categories */}
      <nav className="flex-1 space-y-2">
        {(Object.keys(CATEGORY_CONFIG) as Category[]).map((category) => {
          const config = CATEGORY_CONFIG[category]
          const Icon = categoryIcons[category]
          const isActive = filters.category === category
          
          return (
            <Chip
              key={category}
              variant={category}
              active={isActive}
              onClick={() => handleCategoryClick(category)}
              className="w-full justify-start"
            >
              <Icon className="w-4 h-4 mr-2" style={{ color: config.color }} />
              {config.label}
              <span className="ml-auto opacity-60">{counts[category]}</span>
            </Chip>
          )
        })}
      </nav>
      
      {/* Progress */}
      <div className="mt-auto pt-6 border-t border-outline/15">
        <ProgressRing />
      </div>
    </aside>
  )
}

function ProgressRing() {
  const { getCompletedCount, getTotalCount } = useTaskStore()
  const completed = getCompletedCount()
  const total = getTotalCount()
  const percentage = total > 0 ? (completed / total) * 100 : 0
  
  const radius = 36
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (percentage / 100) * circumference
  
  return (
    <div className="flex items-center gap-4">
      <svg className="transform -rotate-90 w-24 h-24">
        <circle
          className="text-surface-container-high"
          strokeWidth="8"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="48"
          cy="48"
        />
        <circle
          className="text-secondary transition-all duration-500"
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="48"
          cy="48"
        />
      </svg>
      <div>
        <p className="text-headline-md text-onSurface">{Math.round(percentage)}%</p>
        <p className="text-body-md text-onSurfaceVariant">完成度</p>
      </div>
    </div>
  )
}
