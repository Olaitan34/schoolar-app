'use client'

import { useState, useEffect } from 'react'
import { Clock, Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase'
import CompleteQuestModal from './CompleteQuestModal'

export default function QuestCard({ quest, onUpdate }) {
  const [participantCount, setParticipantCount] = useState(quest.participants || quest.current_participants || 0)
  const [isLoading, setIsLoading] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Real-time participant count updates
  useEffect(() => {
    if (!quest.id) return

    let supabase
    try {
      supabase = createClient()
    } catch (err) {
      console.error('Failed to initialize Supabase client:', err)
      return
    }

    // Initial fetch
    const fetchParticipantCount = async () => {
      try {
        setIsLoading(true)
        const { count, error } = await supabase
          .from('quest_participants')
          .select('*', { count: 'exact', head: true })
          .eq('quest_id', quest.id)

        if (error) throw error
        if (count !== null) {
          setParticipantCount(count)
        }
      } catch (err) {
        console.error('Error fetching participant count:', err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchParticipantCount()

    // Subscribe to real-time changes
    const channel = supabase
      .channel(`quest-${quest.id}-participants`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'quest_participants',
          filter: `quest_id=eq.${quest.id}`
        },
        async () => {
          try {
            const { count, error } = await supabase
              .from('quest_participants')
              .select('*', { count: 'exact', head: true })
              .eq('quest_id', quest.id)

            if (!error && count !== null) {
              setParticipantCount(count)
            }
          } catch (err) {
            console.error('Error updating participant count:', err)
          }
        }
      )
      .subscribe()

    return () => {
      if (supabase) {
        supabase.removeChannel(channel)
      }
    }
  }, [quest.id])

  const formatDeadline = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = date - now
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays < 0) return 'Expired'
    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return 'Tomorrow'
    return `${diffDays} days left`
  }

  const progress = quest.progress || 0
  const impactReward = quest.impactReward || quest.impact_reward || 0
  const schools = quest.schools || []

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-6 hover:border-cyan-500 transition-all hover:scale-105">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2">{quest.title}</h3>
          <p className="text-sm text-slate-400 mb-4">{quest.description}</p>
        </div>
      </div>

      {/* School Badges */}
      {schools.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {schools.map((school, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs font-medium rounded-full bg-slate-800/50 text-cyan-400 border border-slate-700"
            >
              {school}
            </span>
          ))}
        </div>
      )}

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
          <span>Progress</span>
          <span className="font-medium text-white">{progress}%</span>
        </div>
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{formatDeadline(quest.deadline)}</span>
          </div>
          <span className="flex items-center gap-1">
            {isLoading && <Loader2 className="w-3 h-3 animate-spin text-cyan-400" />}
            {participantCount} participants
          </span>
          <span className="text-emerald-400 font-semibold">+{impactReward} Impact</span>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded-lg transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-900"
          aria-label={`Complete quest: ${quest.title}`}
        >
          Complete Quest
        </button>
      </div>

      <CompleteQuestModal
        quest={quest}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onComplete={() => {
          setIsModalOpen(false)
          if (onUpdate) onUpdate()
        }}
      />
    </div>
  )
}
