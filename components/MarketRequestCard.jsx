'use client'

import { MapPin } from 'lucide-react'

export default function MarketRequestCard({ request, onAccept }) {
  const urgencyColors = {
    high: 'bg-red-400',
    medium: 'bg-yellow-400',
    low: 'bg-emerald-400'
  }

  const urgencyLabels = {
    high: 'High',
    medium: 'Medium',
    low: 'Low'
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-6 hover:border-cyan-500 transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${urgencyColors[request.urgency]}`} />
          <span className="text-xs font-medium text-slate-400 uppercase">
            {urgencyLabels[request.urgency]} Urgency
          </span>
        </div>
        <span className="px-2 py-1 text-xs font-medium rounded-full bg-cyan-400/20 text-cyan-400 border border-cyan-400/50">
          {request.skill}
        </span>
      </div>

      {/* Credit Amount */}
      <div className="mb-4">
        <p className="text-3xl font-bold text-emerald-400 mb-1">{request.credits}</p>
        <p className="text-xs text-slate-400">Impact Points</p>
      </div>

      {/* Description */}
      <p className="text-sm text-slate-300 mb-4 line-clamp-3">{request.description}</p>

      {/* School Badge */}
      <div className="flex items-center gap-2 mb-4 p-2 rounded-lg bg-slate-800/30">
        <MapPin className="w-4 h-4 text-slate-400" />
        <div>
          <p className="text-sm font-medium text-white">{request.school}</p>
          <p className="text-xs text-slate-400">{request.country}</p>
        </div>
      </div>

      {/* Accept Button */}
      <button
        onClick={() => onAccept?.(request)}
        className="w-full px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-white text-sm font-medium rounded-lg transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900"
        aria-label={`Accept request for ${request.skill} from ${request.school}`}
      >
        Accept Request
      </button>
    </div>
  )
}

