'use client'

import { TrendingUp, Users, Award, Zap, ArrowUp, ArrowDown } from 'lucide-react'

const iconMap = {
  TrendingUp,
  Users,
  Award,
  Zap
}

export default function StatCard({ icon, label, value, change }) {
  const Icon = iconMap[icon] || TrendingUp
  const isPositive = change >= 0
  const ChangeIcon = isPositive ? ArrowUp : ArrowDown

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-6 hover:border-cyan-500 transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 rounded-lg bg-slate-800/50">
          <Icon className="w-5 h-5 text-cyan-400" />
        </div>
        <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
          <ChangeIcon className="w-4 h-4" />
          <span>{Math.abs(change)}%</span>
        </div>
      </div>
      <div>
        <p className="text-3xl font-bold text-white mb-1">{value}</p>
        <p className="text-sm text-slate-400">{label}</p>
      </div>
    </div>
  )
}

