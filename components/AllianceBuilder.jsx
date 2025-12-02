'use client'

import { useState } from 'react'
import { X, Users, Target, TrendingUp } from 'lucide-react'

export default function AllianceBuilder({ selectedSchools, onRemoveSchool, onCreateAlliance }) {
  const calculateSkillMatch = () => {
    if (selectedSchools.length === 0) return 0
    
    // Get all unique skills from selected schools
    const allSkills = new Set()
    selectedSchools.forEach(school => {
      school.skills.forEach(skill => allSkills.add(skill))
    })
    
    // Calculate coverage percentage
    const totalPossibleSkills = 5 // Physics, Coding, Design, Biology, Mathematics
    return Math.round((allSkills.size / totalPossibleSkills) * 100)
  }

  const skillMatch = calculateSkillMatch()
  const totalActiveQuests = selectedSchools.reduce((sum, school) => sum + school.activeQuests, 0)

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-slate-800/50">
            <Users className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Build Cross-School Team</h3>
            <p className="text-xs text-slate-400">Drag schools from map or click to add</p>
          </div>
        </div>
        {selectedSchools.length > 0 && (
          <button
            onClick={onCreateAlliance}
            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-white text-sm font-medium rounded-lg transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            aria-label={`Create alliance with ${selectedSchools.length} schools`}
          >
            Create Alliance
          </button>
        )}
      </div>

      {/* Selected Schools List */}
      {selectedSchools.length === 0 ? (
        <div className="text-center py-12 text-slate-500">
          <Target className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p className="text-sm">No schools selected</p>
          <p className="text-xs mt-1">Click on school nodes in the map to add them</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-3 rounded-lg bg-slate-800/30 border border-slate-800">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-4 h-4 text-cyan-400" />
                <span className="text-xs text-slate-400">Schools</span>
              </div>
              <p className="text-xl font-bold text-white">{selectedSchools.length}</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-800/30 border border-slate-800">
              <div className="flex items-center gap-2 mb-1">
                <Target className="w-4 h-4 text-emerald-400" />
                <span className="text-xs text-slate-400">Quests</span>
              </div>
              <p className="text-xl font-bold text-white">{totalActiveQuests}</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-800/30 border border-slate-800">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
                <span className="text-xs text-slate-400">Skill Match</span>
              </div>
              <p className="text-xl font-bold text-white">{skillMatch}%</p>
            </div>
          </div>

          {/* School Cards */}
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {selectedSchools.map((school) => (
              <div
                key={school.id}
                className="flex items-center justify-between p-3 rounded-lg border border-slate-800 bg-slate-800/30 hover:border-cyan-500 transition-all hover:scale-105"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{school.name}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-slate-400">{school.country}</span>
                    <span className="text-xs text-cyan-400">{school.activeQuests} quests</span>
                    <div className="flex gap-1">
                      {school.skills.slice(0, 2).map((skill) => (
                        <span
                          key={skill}
                          className="px-1.5 py-0.5 text-[10px] rounded bg-slate-700 text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                      {school.skills.length > 2 && (
                        <span className="text-[10px] text-slate-500">+{school.skills.length - 2}</span>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => onRemoveSchool(school.id)}
                  className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-red-400 transition-all focus:outline-none focus:ring-2 focus:ring-red-400"
                  aria-label={`Remove ${school.name} from alliance`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Skill Match Indicator */}
          <div className="pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>Required Skills Coverage</span>
              <span className="font-medium text-white">{skillMatch}%</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-500"
                style={{ width: `${skillMatch}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

