'use client'

import StatCard from '@/components/StatCard'
import QuestCard from '@/components/QuestCard'
import WormholeVisualizer from '@/components/WormholeVisualizer'
import AIMatchCard from '@/components/AIMatchCard'
import { EmptyQuests } from '@/components/EmptyState'
import { statCards, activeQuests, aiOpportunity } from '@/lib/mockData'

export default function CommandCenter() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Command Center</h1>
        <p className="text-sm md:text-base text-slate-400">Monitor your collaborative impact and active missions</p>
      </div>

      {/* 4-Column Grid of Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <StatCard
            key={stat.id}
            icon={stat.icon}
            label={stat.label}
            value={stat.value}
            change={stat.change}
          />
        ))}
      </div>

      {/* 2-Column Layout (70/30 split) */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
        {/* Left: Active Quests Feed (70%) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg md:text-xl font-semibold text-white">Active Quests</h2>
            <span className="text-xs md:text-sm text-slate-400">{activeQuests.length} active</span>
          </div>
          <div className="space-y-4">
            {activeQuests.length === 0 ? (
              <EmptyQuests />
            ) : (
              activeQuests.map((quest) => (
                <QuestCard key={quest.id} quest={quest} />
              ))
            )}
          </div>
        </div>

        {/* Right: Wormhole Visualizer + AI Match Card (30%) */}
        <div className="lg:col-span-3 space-y-6">
          <WormholeVisualizer />
          <AIMatchCard opportunity={aiOpportunity} />
        </div>
      </div>
    </div>
  )
}

