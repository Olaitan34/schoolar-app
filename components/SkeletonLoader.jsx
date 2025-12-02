'use client'

export function SkeletonCard() {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-6 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="h-6 bg-slate-800 rounded w-3/4 mb-2" />
          <div className="h-4 bg-slate-800 rounded w-full mb-1" />
          <div className="h-4 bg-slate-800 rounded w-5/6" />
        </div>
      </div>
      <div className="flex gap-2 mb-4">
        <div className="h-6 bg-slate-800 rounded-full w-20" />
        <div className="h-6 bg-slate-800 rounded-full w-24" />
      </div>
      <div className="h-2 bg-slate-800 rounded-full w-full mb-4" />
      <div className="h-10 bg-slate-800 rounded-lg w-full" />
    </div>
  )
}

export function SkeletonStatCard() {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-6 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-slate-800 rounded-lg" />
        <div className="h-4 bg-slate-800 rounded w-16" />
      </div>
      <div className="h-8 bg-slate-800 rounded w-24 mb-2" />
      <div className="h-4 bg-slate-800 rounded w-32" />
    </div>
  )
}

export function SkeletonBadge() {
  return (
    <div className="animate-pulse">
      <div className="w-32 h-40 bg-slate-800 rounded-lg" />
      <div className="h-4 bg-slate-800 rounded w-20 mx-auto mt-2" />
    </div>
  )
}

