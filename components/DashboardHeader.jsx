'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronDown, User, Settings, LogOut } from 'lucide-react'
import useAuthStore from '@/lib/stores/authStore'
import { signOut } from '@/lib/supabase'

export default function DashboardHeader() {
    const { user, impactScore, level, clearUser } = useAuthStore()
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const dropdownRef = useRef(null)
    const router = useRouter()

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const handleLogout = async () => {
        try {
            await signOut()
        } catch (err) {
            console.error('Error signing out:', err)
        } finally {
            clearUser()
            router.push('/login')
        }
    }

    if (!user) return null

    return (
        <div className="bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 px-4 md:px-6 py-3">
            <div className="flex items-center justify-between">
                {/* Left: User Info */}
                <div className="flex items-center gap-3">
                    <h2 className="text-lg md:text-xl font-semibold text-white">
                        Welcome, <span className="text-cyan-400">{user.name || 'Guest'}</span>
                    </h2>
                </div>

                {/* Right: User Dropdown */}
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center gap-2 md:gap-3 px-3 py-2 rounded-lg hover:bg-slate-800/50 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    >
                        {/* Avatar */}
                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 flex items-center justify-center text-slate-900 font-bold text-sm md:text-base">
                            {user.name?.charAt(0)?.toUpperCase() || '?'}
                        </div>

                        {/* User Info (hidden on mobile) */}
                        <div className="hidden md:block text-left">
                            <p className="text-sm font-medium text-white">{user.name || 'Guest'}</p>
                            <p className="text-xs text-slate-400">{user.school || 'No school set'}</p>
                        </div>

                        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Dropdown Menu */}
                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-lg shadow-xl overflow-hidden z-50">
                            {/* User Stats */}
                            <div className="px-4 py-3 border-b border-slate-800">
                                <div className="flex items-center gap-2 text-xs text-slate-400">
                                    <span className="text-emerald-400 font-semibold">{impactScore} Impact</span>
                                    <span>•</span>
                                    <span className="text-cyan-400">Level {level}</span>
                                </div>
                            </div>

                            {/* Menu Items */}
                            <div className="py-2">
                                <button
                                    onClick={() => {
                                        router.push('/profile')
                                        setIsDropdownOpen(false)
                                    }}
                                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                                >
                                    <User className="w-4 h-4" />
                                    View Profile
                                </button>
                                <button
                                    onClick={() => {
                                        router.push('/profile/edit')
                                        setIsDropdownOpen(false)
                                    }}
                                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                                >
                                    <Settings className="w-4 h-4" />
                                    Edit Profile
                                </button>
                            </div>

                            {/* Logout */}
                            <div className="border-t border-slate-800 py-2">
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-400 hover:bg-slate-800 hover:text-red-300 transition-colors"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
