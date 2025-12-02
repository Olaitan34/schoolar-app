'use client'

import { Coins } from 'lucide-react'

export default function CreditWallet({ balance, onEarnMore }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-4 hover:border-cyan-500 transition-all">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-emerald-400/20">
          <Coins className="w-5 h-5 text-emerald-400" />
        </div>
        <div className="flex-1">
          <p className="text-xs text-slate-400 mb-1">Available Credits</p>
          <p className="text-2xl font-bold text-emerald-400">{balance.toLocaleString()} IP</p>
        </div>
        <button
          onClick={onEarnMore}
          className="text-xs text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
        >
          +Earn More
        </button>
      </div>
    </div>
  )
}

