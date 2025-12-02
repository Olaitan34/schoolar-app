'use client'

import { useState } from 'react'
import { X } from 'lucide-react'
import { availableSkills } from '@/lib/mockData'

export default function OfferModal({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    skill: '',
    credits: '',
    description: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit?.(formData)
    setFormData({ skill: '', credits: '', description: '' })
    onClose()
  }

  const handleCancel = () => {
    setFormData({ skill: '', credits: '', description: '' })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={handleCancel}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-xl border border-slate-800 bg-slate-900/95 backdrop-blur-sm shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <h2 className="text-xl font-semibold text-white">Create Offer</h2>
          <button
            onClick={handleCancel}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Skill Dropdown */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Skill
            </label>
            <select
              value={formData.skill}
              onChange={(e) => setFormData({ ...formData, skill: e.target.value })}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-slate-800 bg-slate-800/50 text-white focus:border-cyan-500 focus:outline-none transition-all"
            >
              <option value="">Select a skill</option>
              {availableSkills.map((skill) => (
                <option key={skill} value={skill} className="bg-slate-800">
                  {skill}
                </option>
              ))}
            </select>
          </div>

          {/* Credits Amount */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Credits (Impact Points)
            </label>
            <input
              type="number"
              value={formData.credits}
              onChange={(e) => setFormData({ ...formData, credits: e.target.value })}
              required
              min="1"
              placeholder="Enter amount"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-800 bg-slate-800/50 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none transition-all"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              rows={4}
              placeholder="Describe what you're offering..."
              className="w-full px-4 py-2.5 rounded-lg border border-slate-800 bg-slate-800/50 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none transition-all resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 pt-4">
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 px-4 py-2.5 rounded-lg border border-slate-800 bg-slate-800/50 text-slate-300 hover:bg-slate-800 hover:text-white transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-white font-medium transition-all hover:scale-105"
            >
              Submit Offer
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

