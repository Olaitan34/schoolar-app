'use client'

import { useState } from 'react'
import { ShieldCheck } from 'lucide-react'

export default function SkillBadge({ badge, onBadgeClick }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="relative cursor-pointer transition-all hover:scale-110"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onBadgeClick?.(badge)}
    >
      {/* Shield Shape SVG */}
      <svg
        width="120"
        height="140"
        viewBox="0 0 120 140"
        className={`transition-all ${badge.verified ? 'drop-shadow-lg' : 'opacity-60 grayscale'}`}
        style={{
          filter: badge.verified && isHovered ? 'drop-shadow(0 0 20px rgba(52, 211, 153, 0.6))' : undefined
        }}
      >
        <defs>
          <linearGradient id={`gradient-${badge.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            {badge.verified ? (
              <>
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0.8" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#475569" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#64748b" stopOpacity="0.6" />
              </>
            )}
          </linearGradient>
        </defs>
        
        {/* Shield Path */}
        <path
          d="M60 10 L20 30 L20 70 Q20 100 60 120 Q100 100 100 70 L100 30 Z"
          fill={`url(#gradient-${badge.id})`}
          stroke={badge.verified ? '#34d399' : '#64748b'}
          strokeWidth="2"
          className="transition-all"
        />
        
        {/* Skill Name */}
        <text
          x="60"
          y="65"
          textAnchor="middle"
          fill="white"
          fontSize="11"
          fontWeight="bold"
          dominantBaseline="middle"
        >
          {badge.skill.split(' ').map((word, i, arr) => (
            <tspan key={i} x="60" dy={i === 0 ? 0 : 14}>
              {word}
            </tspan>
          ))}
        </text>

        {/* Verified Checkmark */}
        {badge.verified && (
          <circle cx="90" cy="40" r="12" fill="#34d399" />
        )}
        {badge.verified && (
          <path
            d="M85 40 L88 43 L95 36"
            stroke="white"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>

      {/* Badge Label */}
      <div className="mt-2 text-center">
        <p className={`text-sm font-medium ${badge.verified ? 'text-emerald-400' : 'text-slate-500'}`}>
          {badge.verified ? 'Verified' : 'Pending'}
        </p>
      </div>
    </div>
  )
}

