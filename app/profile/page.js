'use client'

import { useState } from 'react'
import ProfileHero from '@/components/ProfileHero'
import QuestTimeline from '@/components/QuestTimeline'
import SkillBadge from '@/components/SkillBadge'
import VerificationLog from '@/components/VerificationLog'
import { completedQuests, skillBadges, verificationLog } from '@/lib/mockData'

export default function Profile() {
  const [selectedBadge, setSelectedBadge] = useState(null)

  const handleBadgeClick = (badge) => {
    setSelectedBadge(badge)
    // TODO: Show verification modal with details
    if (badge.verified) {
      const verification = verificationLog.find(v => v.skill === badge.skill)
      if (verification) {
        alert(`Verified by ${verification.verifier} (${verification.school}) on ${new Date(verification.date).toLocaleDateString()}`)
      }
    } else {
      alert(`${badge.skill} badge is pending verification. Complete more quests to get verified!`)
    }
  }

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <ProfileHero />

      {/* 3-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 md:gap-6">
        {/* Timeline (60% - 3 columns) */}
        <div className="lg:col-span-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-4 md:p-6">
            <h2 className="text-lg md:text-xl font-semibold text-white mb-4 md:mb-6">Quest Timeline</h2>
            <QuestTimeline quests={completedQuests} />
          </div>
        </div>

        {/* Badges and Verification Log (40% - 2 columns) */}
        <div className="lg:col-span-2 space-y-4 md:space-y-6">
          {/* Skill Badges Grid */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-4 md:p-6">
            <h2 className="text-lg md:text-xl font-semibold text-white mb-4 md:mb-6">Skill Badges</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
              {skillBadges.map((badge) => (
                <SkillBadge
                  key={badge.id}
                  badge={badge}
                  onBadgeClick={handleBadgeClick}
                />
              ))}
            </div>
          </div>

          {/* Verification Log */}
          <VerificationLog verifications={verificationLog} />
        </div>
      </div>
    </div>
  )
}

