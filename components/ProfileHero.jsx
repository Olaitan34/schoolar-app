'use client'

import { TrendingUp, Share2 } from 'lucide-react'
import useAuthStore from '@/lib/stores/authStore'

export default function ProfileHero() {
  const { user, impactScore, level } = useAuthStore()
  const progressPercentage = ((impactScore - 1000) / (1500 - 1000)) * 100

  if (!user) return null

  return (
    <div className="relative rounded-xl border border-slate-800 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-emerald-500/20 to-cyan-500/20" />

      <div className="relative p-4 md:p-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-0 mb-6">
          {/* Avatar and Info */}
          <div className="flex items-center gap-4 md:gap-6">
            <div className="w-20 h-20 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 flex items-center justify-center text-slate-900 text-2xl md:text-4xl font-bold border-4 border-slate-900 shadow-lg flex-shrink-0">
              {user.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">{user.name}</h1>
              <p className="text-sm md:text-base text-slate-300 mb-3">{user.school}</p>
              <div className="flex flex-wrap items-center gap-2 md:gap-3">
                <span className="px-2 md:px-3 py-1 rounded-full bg-cyan-400/20 text-cyan-400 text-xs md:text-sm font-medium border border-cyan-400/50">
                  Level {level}
                </span>
                <div className="flex items-center gap-2 text-emerald-400">
                  <TrendingUp className="w-4 h-4 md:w-5 md:h-5" />
                  <span className="text-lg md:text-xl font-bold">{impactScore.toLocaleString()}</span>
                  <span className="text-xs md:text-sm text-slate-400">Impact</span>
                </div>
              </div>
            </div>
          </div>

          {/* Share Button */}
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-800 bg-slate-900/50 backdrop-blur-sm text-slate-300 hover:border-cyan-500 hover:text-cyan-400 transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            aria-label="Share profile"
          >
            <Share2 className="w-4 h-4" />
            <span className="text-sm font-medium">Share Profile</span>
          </button>
        </div>

        {/* Level Progression Bar */}
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Progress to Level {level + 1}</span>
            <span className="font-medium text-white">{impactScore} / 1,500 Impact Points</span>
          </div>
          <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-500"
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

