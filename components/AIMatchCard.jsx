'use client'

import { Sparkles } from 'lucide-react'

export default function AIMatchCard({ opportunity }) {
  return (
    <div className="rounded-xl border-2 border-transparent bg-gradient-to-r from-cyan-500/20 via-emerald-500/20 to-cyan-500/20 p-[2px] hover:scale-105 transition-all">
      <div className="rounded-xl bg-slate-900/50 backdrop-blur-sm p-6 h-full">
        <div className="flex items-start gap-3 mb-4">
          <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-400/20 to-emerald-400/20">
            <Sparkles className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white mb-1">{opportunity.title}</h3>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs px-2 py-1 rounded-full bg-emerald-400/20 text-emerald-400 font-medium">
                {opportunity.matchScore}% Match
              </span>
              <span className="text-xs text-slate-400">
                +{opportunity.impactPotential} Impact Potential
              </span>
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-300 mb-4 leading-relaxed">
          {opportunity.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <div className="text-xs text-slate-400">
            Deadline: <span className="text-white font-medium">{new Date(opportunity.deadline).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
          </div>
          <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-white text-sm font-medium rounded-lg transition-all hover:scale-105">
            View Details
          </button>
        </div>
      </div>
    </div>
  )
}

