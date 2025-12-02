'use client'

import { CheckCircle2, Calendar, Users, Award } from 'lucide-react'

export default function QuestTimeline({ quests }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className="relative">
      {/* Vertical Timeline Line */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-cyan-400/50" />

      <div className="space-y-6">
        {quests.map((quest, index) => (
          <div key={quest.id} className="relative flex gap-6">
            {/* Timeline Dot */}
            <div className="relative z-10 flex-shrink-0">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                quest.verified 
                  ? 'bg-emerald-400/20 border-2 border-emerald-400' 
                  : 'bg-slate-800 border-2 border-slate-700'
              }`}>
                {quest.verified ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                ) : (
                  <div className="w-3 h-3 rounded-full bg-slate-600" />
                )}
              </div>
            </div>

            {/* Quest Card */}
            <div className="flex-1 rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-5 hover:border-cyan-500 transition-all hover:scale-105">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-white">{quest.title}</h3>
                {quest.verified && (
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-emerald-400/20 text-emerald-400 border border-emerald-400/50">
                    Verified
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(quest.completionDate)}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4" />
                  <span>{quest.collaborators} collaborators</span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-400">
                  <Award className="w-4 h-4" />
                  <span className="font-semibold">+{quest.impactEarned} Impact</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

