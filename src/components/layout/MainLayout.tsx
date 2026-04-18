import { ReactNode, useState } from 'react'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import { MobileTopBar } from './MobileTopBar'
import { BottomNav } from './BottomNav'

interface MainLayoutProps {
  children: ReactNode
  onAddTask: () => void
}

export function MainLayout({ children, onAddTask }: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<'tasks' | 'calendar' | 'profile'>('tasks')
  
  return (
    <div className="flex h-screen bg-surface">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>
      
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div 
            className="absolute inset-0 bg-onSurface/50"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-64 bg-surface-lowest">
            <Sidebar />
          </div>
        </div>
      )}
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Desktop Top Bar */}
        <div className="hidden md:block">
          <TopBar onAddTask={onAddTask} />
        </div>
        
        {/* Mobile Top Bar */}
        <div className="md:hidden">
          <MobileTopBar 
            onMenuClick={() => setSidebarOpen(true)}
            onAddTask={onAddTask}
          />
        </div>
        
        {/* Main Content */}
        <main className="flex-1 overflow-auto p-4 md:p-8 pb-20 md:pb-8">
          {activeTab === 'tasks' ? children : (
            <div className="text-center text-onSurfaceVariant mt-20">
              <p>{activeTab === 'calendar' ? '日曆功能開發中' : '個人資料開發中'}</p>
            </div>
          )}
        </main>
        
        {/* Mobile Bottom Nav */}
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  )
}
