'use client'

import { Inbox, ShoppingBag, Target } from 'lucide-react'

export function EmptyQuests() {
  return (
    <div className="text-center py-12 rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm">
      <div className="flex justify-center mb-4">
        <div className="p-4 rounded-full bg-slate-800/50">
          <Target className="w-12 h-12 text-slate-600" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">No Quests Available</h3>
      <p className="text-sm text-slate-400 max-w-md mx-auto">
        There are no active quests at the moment. Check back later or create your own quest to get started!
      </p>
    </div>
  )
}

export function EmptyMarket() {
  return (
    <div className="text-center py-12 rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm">
      <div className="flex justify-center mb-4">
        <div className="p-4 rounded-full bg-slate-800/50">
          <ShoppingBag className="w-12 h-12 text-slate-600" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">Market is Empty</h3>
      <p className="text-sm text-slate-400 max-w-md mx-auto">
        No skill requests available right now. Be the first to post a request or check back later!
      </p>
    </div>
  )
}

export function EmptyOffers() {
  return (
    <div className="text-center py-12 rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm">
      <div className="flex justify-center mb-4">
        <div className="p-4 rounded-full bg-slate-800/50">
          <Inbox className="w-12 h-12 text-slate-600" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">No Offers Yet</h3>
      <p className="text-sm text-slate-400 max-w-md mx-auto">
        You haven't created any offers yet. Create your first offer to start trading skills!
      </p>
    </div>
  )
}

