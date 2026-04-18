import { CheckSquare, Calendar, User } from 'lucide-react'

interface BottomNavProps {
  activeTab: 'tasks' | 'calendar' | 'profile'
  onTabChange: (tab: 'tasks' | 'calendar' | 'profile') => void
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'tasks' as const, icon: CheckSquare, label: '任務' },
    { id: 'calendar' as const, icon: Calendar, label: '日曆' },
    { id: 'profile' as const, icon: User, label: '個人' },
  ]
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface-lowest border-t border-outline/15 px-6 py-2 md:hidden z-40">
      <div className="flex justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                flex flex-col items-center gap-1 py-2 px-4
                transition-colors duration-200
                ${isActive ? 'text-primary' : 'text-onSurfaceVariant'}
              `}
            >
              <Icon className="w-6 h-6" />
              <span className="text-label-md">{tab.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
