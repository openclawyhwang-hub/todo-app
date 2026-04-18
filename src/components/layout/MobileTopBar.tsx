import { Menu, Search, Plus } from 'lucide-react'

interface MobileTopBarProps {
  onMenuClick: () => void
  onAddTask: () => void
}

export function MobileTopBar({ onMenuClick, onAddTask }: MobileTopBarProps) {
  return (
    <header className="h-16 bg-surface border-b border-outline/15 px-4 flex items-center justify-between md:hidden">
      <button
        onClick={onMenuClick}
        className="p-2 hover:bg-surface-container-high rounded-full"
      >
        <Menu className="w-6 h-6 text-onSurface" />
      </button>
      
      <h1 className="text-title-md font-bold text-onSurface">Elon</h1>
      
      <div className="flex gap-2">
        <button className="p-2 hover:bg-surface-container-high rounded-full">
          <Search className="w-6 h-6 text-onSurface" />
        </button>
        <button
          onClick={onAddTask}
          className="p-2 bg-primary text-white rounded-full"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </header>
  )
}
