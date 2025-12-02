'use client'

import { useState, useRef, useEffect } from 'react'
import { X, ChevronDown, Filter } from 'lucide-react'

export default function SkillFilter({ availableSkills, selectedSkills, onSkillsChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleSkill = (skill) => {
    if (selectedSkills.includes(skill)) {
      onSkillsChange(selectedSkills.filter(s => s !== skill))
    } else {
      onSkillsChange([...selectedSkills, skill])
    }
  }

  const removeSkill = (skill) => {
    onSkillsChange(selectedSkills.filter(s => s !== skill))
  }

  const clearAll = () => {
    onSkillsChange([])
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="flex items-center gap-3 flex-wrap">
        {/* Selected Skills Pills */}
        {selectedSkills.map((skill) => (
          <div
            key={skill}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-400/20 border border-cyan-400/50 text-cyan-400 text-sm font-medium"
          >
            <span>{skill}</span>
            <button
              onClick={() => removeSkill(skill)}
              className="hover:bg-cyan-400/30 rounded-full p-0.5 transition-all"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}

        {/* Dropdown Toggle */}
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm text-slate-300 hover:border-cyan-500 hover:text-cyan-400 transition-all hover:scale-105"
          >
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filter Skills</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu */}
          {isOpen && (
            <div className="absolute top-full left-0 mt-2 w-64 rounded-xl border border-slate-800 bg-slate-900/95 backdrop-blur-sm shadow-xl z-50">
              <div className="p-3 border-b border-slate-800 flex items-center justify-between">
                <span className="text-sm font-medium text-white">Select Skills</span>
                {selectedSkills.length > 0 && (
                  <button
                    onClick={clearAll}
                    className="text-xs text-slate-400 hover:text-red-400 transition-colors"
                  >
                    Clear All
                  </button>
                )}
              </div>
              <div className="p-2 space-y-1 max-h-64 overflow-y-auto">
                {availableSkills.map((skill) => {
                  const isSelected = selectedSkills.includes(skill)
                  return (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all hover:scale-105 ${
                        isSelected
                          ? 'bg-cyan-400/20 text-cyan-400 border border-cyan-400/50'
                          : 'text-slate-300 hover:bg-slate-800/50'
                      }`}
                    >
                      {skill}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

