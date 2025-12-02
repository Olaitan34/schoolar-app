'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import MarketRequestCard from '@/components/MarketRequestCard'
import CreditWallet from '@/components/CreditWallet'
import OfferModal from '@/components/OfferModal'
import { EmptyMarket, EmptyOffers } from '@/components/EmptyState'
import { marketRequests, userCredits, availableSkills } from '@/lib/mockData'

export default function SkillMarket() {
  const [activeTab, setActiveTab] = useState('browse')
  const [filter, setFilter] = useState('all')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [myOffers, setMyOffers] = useState([])

  const handleAccept = (request) => {
    // TODO: Handle request acceptance via Supabase
    console.log('Accepting request:', request)
    alert(`Request accepted! You'll earn ${request.credits} Impact Points.`)
  }

  const handleCreateOffer = (offerData) => {
    // TODO: Create offer via Supabase
    const newOffer = {
      id: Date.now(),
      ...offerData,
      status: 'active',
      createdAt: new Date().toISOString()
    }
    setMyOffers([...myOffers, newOffer])
    console.log('Creating offer:', offerData)
  }

  const filteredRequests = marketRequests.filter((request) => {
    if (filter === 'all') return true
    if (filter === 'high') return request.urgency === 'high'
    if (filter === 'skill') return true // Skill filter would need additional UI
    return true
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Skill Market</h1>
          <p className="text-sm md:text-base text-slate-400">Trade skills and earn Impact Points</p>
        </div>
        <div className="w-full md:w-auto">
          <CreditWallet balance={userCredits} onEarnMore={() => alert('Navigate to earn credits page')} />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-4 border-b border-slate-800">
        <button
          onClick={() => setActiveTab('browse')}
          className={`px-4 py-2 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
            activeTab === 'browse'
              ? 'text-cyan-400 border-b-2 border-cyan-400'
              : 'text-slate-400 hover:text-cyan-400'
          }`}
          aria-label="Browse requests tab"
          aria-selected={activeTab === 'browse'}
        >
          Browse Requests
        </button>
        <button
          onClick={() => setActiveTab('offers')}
          className={`px-4 py-2 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
            activeTab === 'offers'
              ? 'text-cyan-400 border-b-2 border-cyan-400'
              : 'text-slate-400 hover:text-cyan-400'
          }`}
          aria-label="My offers tab"
          aria-selected={activeTab === 'offers'}
        >
          My Offers
        </button>
      </div>

      {/* Filter Buttons */}
      {activeTab === 'browse' && (
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
              filter === 'all'
                ? 'bg-cyan-500 text-white'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
            aria-label="Filter all requests"
          >
            All
          </button>
          <button
            onClick={() => setFilter('high')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
              filter === 'high'
                ? 'bg-cyan-500 text-white'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
            aria-label="Filter high urgency requests"
          >
            High Urgency
          </button>
          <button
            onClick={() => setFilter('skill')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
              filter === 'skill'
                ? 'bg-cyan-500 text-white'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
            aria-label="Filter by skill"
          >
            By Skill
          </button>
        </div>
      )}

      {/* Content */}
      {activeTab === 'browse' ? (
        filteredRequests.length === 0 ? (
          <EmptyMarket />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredRequests.map((request) => (
              <MarketRequestCard
                key={request.id}
                request={request}
                onAccept={handleAccept}
              />
            ))}
          </div>
        )
      ) : (
        <div className="space-y-4">
          {myOffers.length === 0 ? (
            <EmptyOffers />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myOffers.map((offer) => (
                <div
                  key={offer.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-cyan-400/20 text-cyan-400 border border-cyan-400/50">
                      {offer.skill}
                    </span>
                    <span className="text-xs text-emerald-400 font-semibold">{offer.credits} IP</span>
                  </div>
                  <p className="text-sm text-slate-300 mb-4">{offer.description}</p>
                  <span className="text-xs text-slate-500">Status: {offer.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Floating Create Offer Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 p-4 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-white shadow-lg shadow-cyan-500/50 transition-all hover:scale-110 hover:shadow-xl hover:shadow-cyan-500/70 z-40 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-950"
        aria-label="Create new offer"
      >
        <Plus className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Offer Modal */}
      <OfferModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateOffer}
      />
    </div>
  )
}

