'use client'

import Sidebar from './Sidebar'
import MobileHeader from './MobileHeader'

export default function LayoutClient({ children }) {
  return (
    <div className="flex min-h-screen">
      {/* Desktop Sidebar - always visible on lg+ */}
      <div className="hidden lg:block">
        <Sidebar isOpen={true} onClose={() => {}} />
      </div>
      
      {/* Mobile Header with Sidebar Toggle */}
      <MobileHeader />
      
      <main className="flex-1 lg:ml-64 pt-16 lg:pt-0 p-4 md:p-6 lg:p-8 min-h-screen w-full lg:w-auto">
        {children}
      </main>
    </div>
  )
}

