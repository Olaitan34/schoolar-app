'use client'

import { useState, useEffect } from 'react'
import { Wifi, Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase'

export default function WormholeVisualizer() {
  const [pulse, setPulse] = useState(0)
  const [activeConnections, setActiveConnections] = useState(3)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  // Pulse animation
  useEffect(() => {
    const interval = setInterval(() => {
      setPulse((prev) => (prev + 1) % 100)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  // Supabase real-time subscription
  useEffect(() => {
    let supabase
    try {
      supabase = createClient()
    } catch (err) {
      console.error('Failed to initialize Supabase client:', err)
      setError('Supabase not configured')
      setIsLoading(false)
      return
    }

    // Initial fetch
    const fetchActiveConnections = async () => {
      try {
        setIsLoading(true)
        const { data, error: fetchError } = await supabase
          .from('quest_participants')
          .select('quest_id', { count: 'exact', head: true })
        
        if (fetchError) throw fetchError
        
        // Get unique quest count as active connections
        const { data: uniqueQuests, error: countError } = await supabase
          .from('quest_participants')
          .select('quest_id')
          .not('quest_id', 'is', null)
        
        if (countError) throw countError
        
        const uniqueQuestIds = new Set(uniqueQuests?.map(q => q.quest_id) || [])
        setActiveConnections(uniqueQuestIds.size || 3)
        setError(null)
      } catch (err) {
        console.error('Error fetching active connections:', err)
        setError(err.message)
        // Keep default value on error
      } finally {
        setIsLoading(false)
      }
    }

    fetchActiveConnections()

    // Subscribe to real-time changes
    const channel = supabase
      .channel('wormholes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'quest_participants' },
        async (payload) => {
          // Update active connections count
          try {
            const { data, error: fetchError } = await supabase
              .from('quest_participants')
              .select('quest_id')
              .not('quest_id', 'is', null)
            
            if (!fetchError && data) {
              const uniqueQuestIds = new Set(data.map(q => q.quest_id))
              setActiveConnections(uniqueQuestIds.size || 0)
            }
          } catch (err) {
            console.error('Error updating connections:', err)
          }
        }
      )
      .subscribe()

    return () => {
      if (supabase) {
        supabase.removeChannel(channel)
      }
    }
  }, [])

  const opacity = 0.3 + (Math.sin(pulse * 0.1) * 0.3)

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Active Wormholes</h3>
        <div className="flex items-center gap-2">
          {isLoading ? (
            <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
          ) : error ? (
            <div className="w-2 h-2 rounded-full bg-red-400" />
          ) : (
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          )}
          <span className="text-sm text-emerald-400 font-medium">
            {isLoading ? 'Loading...' : error ? 'Connection Error' : `${activeConnections} Active Connections`}
          </span>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full h-64 bg-slate-950/50 rounded-lg border border-slate-800 overflow-hidden">
        <svg className="w-full h-full" viewBox="0 0 400 300">
          {/* Connection Lines with Animation */}
          <line
            x1="100"
            y1="150"
            x2="200"
            y2="100"
            stroke="url(#gradient1)"
            strokeWidth="3"
            opacity={opacity}
            className="transition-opacity duration-300"
          />
          <line
            x1="200"
            y1="100"
            x2="300"
            y2="150"
            stroke="url(#gradient2)"
            strokeWidth="3"
            opacity={opacity}
            className="transition-opacity duration-300"
          />
          <line
            x1="100"
            y1="150"
            x2="300"
            y2="150"
            stroke="url(#gradient3)"
            strokeWidth="3"
            opacity={opacity}
            className="transition-opacity duration-300"
          />

          {/* Gradient Definitions */}
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#34d399" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#34d399" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.6" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Nodes */}
          <circle
            cx="100"
            cy="150"
            r="20"
            fill="#22d3ee"
            opacity="0.9"
            filter="url(#glow)"
            className="animate-pulse"
          />
          <circle
            cx="200"
            cy="100"
            r="20"
            fill="#34d399"
            opacity="0.9"
            filter="url(#glow)"
            className="animate-pulse"
            style={{ animationDelay: '0.3s' }}
          />
          <circle
            cx="300"
            cy="150"
            r="20"
            fill="#22d3ee"
            opacity="0.9"
            filter="url(#glow)"
            className="animate-pulse"
            style={{ animationDelay: '0.6s' }}
          />

          {/* Node Labels */}
          <text x="100" y="185" textAnchor="middle" className="fill-slate-300 text-xs font-medium">
            School A
          </text>
          <text x="200" y="80" textAnchor="middle" className="fill-slate-300 text-xs font-medium">
            School B
          </text>
          <text x="300" y="185" textAnchor="middle" className="fill-slate-300 text-xs font-medium">
            School C
          </text>
        </svg>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
        <Wifi className="w-4 h-4" />
        <span>Real-time collaboration network</span>
        {error && (
          <span className="text-red-400 ml-2">• {error}</span>
        )}
      </div>
    </div>
  )
}

