'use client'

import { usePathname } from 'next/navigation'
import Sidebar from './Sidebar'
import MobileHeader from './MobileHeader'
import DashboardHeader from './DashboardHeader'

export default function LayoutClient({ children }) {
  const pathname = usePathname()
  const isAuthPage = pathname === '/login' || pathname === '/signup'

  if (isAuthPage) {
    return <>{children}</>
  }

  return (
    <div className="flex min-h-screen">
      {/* Desktop Sidebar - always visible on lg+ */}
      <div className="hidden lg:block">
        <Sidebar isOpen={true} onClose={() => { }} />
      </div>

      {/* Mobile Header with Sidebar Toggle */}
      <MobileHeader />

      <div className="flex-1 lg:ml-64 pt-16 lg:pt-0 min-h-screen w-full lg:w-auto">
        {/* Dashboard Header */}
        <DashboardHeader />

        <main className="p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}

