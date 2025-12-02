'use client'

import { useState, useEffect } from 'react'
import StatCard from '@/components/StatCard'
import QuestCard from '@/components/QuestCard'
import WormholeVisualizer from '@/components/WormholeVisualizer'
import AIMatchCard from '@/components/AIMatchCard'
import { EmptyQuests } from '@/components/EmptyState'
import { statCards, aiOpportunity } from '@/lib/mockData'
import { fetchQuests } from '@/lib/api'

export default function CommandCenter() {
  const [quests, setQuests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadQuests()
  }, [])

  const loadQuests = async () => {
    setLoading(true)
    const { data, error } = await fetchQuests()
    if (!error && data) {
      setQuests(data)
    }
    setLoading(false)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Command Center</h1>
        <p className="text-slate-400">Monitor your collaborative impact and active missions</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      {/* Active Quests Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">Active Quests</h2>
          <span className="text-sm text-slate-400">{quests.length} active</span>
        </div>

        {loading ? (
          <div className="text-center py-12 text-slate-400">Loading quests...</div>
        ) : quests.length === 0 ? (
          <EmptyQuests />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {quests.map((quest) => (
              <QuestCard key={quest.id} quest={quest} onUpdate={loadQuests} />
            ))}
          </div>
        )}
      </div>

      {/* Wormhole Visualizer & AI Match */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WormholeVisualizer />
        <AIMatchCard opportunity={aiOpportunity} />
      </div>
    </div>
  )
}
