'use client'

import { ShieldCheck } from 'lucide-react'

export default function VerificationLog({ verifications }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-6">
      <div className="flex items-center gap-2 mb-6">
        <ShieldCheck className="w-5 h-5 text-emerald-400" />
        <h3 className="text-lg font-semibold text-white">Verification History</h3>
      </div>

      <div className="space-y-4">
        {verifications.map((verification) => (
          <div
            key={verification.id}
            className="flex items-start gap-3 p-4 rounded-lg border border-slate-800 bg-slate-800/30 hover:border-emerald-500/50 transition-all"
          >
            <div className="p-2 rounded-lg bg-emerald-400/20 flex-shrink-0">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white font-medium mb-1">
                Verified by {verification.verifier} ({verification.school})
              </p>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="px-2 py-0.5 rounded bg-cyan-400/20 text-cyan-400">
                  {verification.skill}
                </span>
                <span>{formatDate(verification.date)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

