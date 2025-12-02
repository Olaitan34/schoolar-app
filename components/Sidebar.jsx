'use client'

import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { LayoutDashboard, Globe, ShoppingCart, Award, X, LogOut } from 'lucide-react'
import useAuthStore from '@/lib/stores/authStore'
import { signOut } from '@/lib/supabase'

const navigationItems = [
  { id: 'command-center', label: 'Command Center', icon: LayoutDashboard, path: '/' },
  { id: 'hive', label: 'The Hive', icon: Globe, path: '/hive' },
  { id: 'skill-market', label: 'Skill Market', icon: ShoppingCart, path: '/market' },
  { id: 'impact-ledger', label: 'Impact Ledger', icon: Award, path: '/profile' }
]

export default function Sidebar({ isOpen, onClose }) {
  const { user, impactScore, level, clearUser } = useAuthStore()
  const pathname = usePathname()
  const router = useRouter()

  const handleNavigation = (item) => {
    router.push(item.path)
    onClose?.()
  }

  const handleLogout = async () => {
    try {
      await signOut()
    } catch (err) {
      console.error('Error signing out:', err)
    } finally {
      clearUser()
      router.push('/login')
      onClose?.()
    }
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-slate-900/95 backdrop-blur-sm border-r border-slate-800 flex flex-col z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0`}
        aria-label="Main navigation"
      >
        {/* Close Button (Mobile Only) */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 lg:justify-start">
          <h1 className="text-2xl font-bold text-cyan-400">Schoolar</h1>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {/* Logo */}
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-2xl font-bold text-cyan-400">Schoolar</h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2" aria-label="Main navigation">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.path || (pathname === '/' && item.path === '/')
            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${isActive
                    ? 'bg-slate-800/50 border-l-4 border-cyan-400 text-cyan-400'
                    : 'text-slate-300 hover:bg-slate-800/30 hover:text-cyan-400'
                  }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-800 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-red-400 hover:border-red-500/60 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>
      </aside>
    </>
  )
}

