'use client'

import { useState, useEffect } from 'react'

export default function NetworkMap({ schools, selectedSkills, onNodeClick }) {
  const [hoveredNode, setHoveredNode] = useState(null)
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })
  const [animationOffset, setAnimationOffset] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationOffset((prev) => (prev + 2) % 20)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  // Filter schools based on selected skills
  const filteredSchools = selectedSkills.length > 0
    ? schools.filter(school => 
        school.skills.some(skill => selectedSkills.includes(skill))
      )
    : schools

  // Generate connections between nearby schools
  const connections = []
  for (let i = 0; i < filteredSchools.length; i++) {
    for (let j = i + 1; j < filteredSchools.length; j++) {
      const school1 = filteredSchools[i]
      const school2 = filteredSchools[j]
      const distance = Math.sqrt(
        Math.pow(school1.lat - school2.lat, 2) + 
        Math.pow(school1.lng - school2.lng, 2)
      )
      if (distance < 250) {
        connections.push({ from: school1, to: school2 })
      }
    }
  }

  const handleNodeHover = (school, event) => {
    setHoveredNode(school)
    const rect = event.currentTarget.getBoundingClientRect()
    const svgRect = event.currentTarget.closest('svg').getBoundingClientRect()
    setTooltipPosition({
      x: school.lat + 30,
      y: school.lng - 30
    })
  }

  // Fetch from Supabase schools table
  return (
    <div className="relative w-full h-full rounded-xl border border-slate-800 bg-slate-950/50 overflow-hidden">
      <svg
        viewBox="0 0 1000 600"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0.6" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connection Lines with Animation */}
        {connections.map((conn, index) => (
          <line
            key={`${conn.from.id}-${conn.to.id}`}
            x1={conn.from.lat}
            y1={conn.from.lng}
            x2={conn.to.lat}
            y2={conn.to.lng}
            stroke="url(#connectionGradient)"
            strokeWidth="2"
            strokeDasharray="10 5"
            strokeDashoffset={animationOffset}
            opacity="0.5"
            className="transition-opacity duration-300"
          />
        ))}

        {/* School Nodes */}
        {filteredSchools.map((school) => {
          const isHovered = hoveredNode?.id === school.id
          return (
            <g key={school.id}>
              {/* Node Circle */}
              <circle
                cx={school.lat}
                cy={school.lng}
                r={isHovered ? 18 : 15}
                fill="#22d3ee"
                opacity={isHovered ? 0.9 : 0.7}
                filter="url(#glow)"
                className="transition-all duration-300 cursor-pointer animate-pulse"
                style={{ animationDuration: '2s' }}
                onMouseEnter={(e) => handleNodeHover(school, e)}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => onNodeClick?.(school)}
              />
              
              {/* School Name Label */}
              <text
                x={school.lat}
                y={school.lng + 30}
                textAnchor="middle"
                className="fill-slate-300 text-xs font-medium pointer-events-none"
              >
                {school.name}
              </text>

              {/* Active Quests Badge */}
              <circle
                cx={school.lat + 12}
                cy={school.lng - 12}
                r="8"
                fill="#34d399"
                className="pointer-events-none"
              />
              <text
                x={school.lat + 12}
                y={school.lng - 9}
                textAnchor="middle"
                className="fill-slate-900 text-[10px] font-bold pointer-events-none"
              >
                {school.activeQuests}
              </text>
            </g>
          )
        })}

        {/* Tooltip */}
        {hoveredNode && (
          <g>
            <rect
              x={tooltipPosition.x - 10}
              y={tooltipPosition.y - 60}
              width="200"
              height="80"
              rx="8"
              fill="rgba(15, 23, 42, 0.95)"
              className="backdrop-blur-sm"
              stroke="#22d3ee"
              strokeWidth="1"
            />
            <text
              x={tooltipPosition.x + 10}
              y={tooltipPosition.y - 40}
              className="fill-white text-sm font-semibold"
            >
              {hoveredNode.name}
            </text>
            <text
              x={tooltipPosition.x + 10}
              y={tooltipPosition.y - 25}
              className="fill-slate-400 text-xs"
            >
              📍 {hoveredNode.country}
            </text>
            <text
              x={tooltipPosition.x + 10}
              y={tooltipPosition.y - 10}
              className="fill-cyan-400 text-xs font-medium"
            >
              {hoveredNode.activeQuests} Active Quests
            </text>
            <text
              x={tooltipPosition.x + 10}
              y={tooltipPosition.y + 5}
              className="fill-slate-300 text-xs"
            >
              Skills: {hoveredNode.skills.join(', ')}
            </text>
          </g>
        )}
      </svg>
    </div>
  )
}

