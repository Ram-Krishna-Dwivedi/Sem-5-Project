import React from 'react'
import { Menu, X, Home, Clock, BarChart3, Settings } from 'lucide-react'

interface AppShellProps {
  children: React.ReactNode
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(true)

  const navigation = [
    { name: 'Dashboard', icon: Home, href: '#', active: true },
    { name: 'Timer', icon: Clock, href: '#', active: false },
    { name: 'Analytics', icon: BarChart3, href: '#', active: false },
    { name: 'Settings', icon: Settings, href: '#', active: false },
  ]

  return (
    <div className="h-screen flex bg-neutral-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 bg-white border-r border-subtle shadow-sidebar overflow-hidden`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-subtle">
            <h1 className="text-xl font-semibold text-neutral-900">FocusFlow</h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1 rounded-md text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`${
                  item.active ? 'sidebar-item-active' : 'sidebar-item'
                }`}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-subtle shadow-subtle">
          <div className="flex items-center justify-between h-full px-6">
            <div className="flex items-center">
              {!sidebarOpen && (
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="p-2 rounded-md text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 mr-4"
                >
                  <Menu className="h-5 w-5" />
                </button>
              )}
              <h2 className="text-lg font-medium text-neutral-800">Dashboard</h2>
            </div>
            <div className="flex items-center space-x-4">
              <button className="btn-secondary">Profile</button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
