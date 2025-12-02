'use client'

import { useState } from 'react'
import NetworkMap from '@/components/NetworkMap'
import SkillFilter from '@/components/SkillFilter'
import AllianceBuilder from '@/components/AllianceBuilder'
import { schools, availableSkills } from '@/lib/mockData'

export default function TheHive() {
  const [selectedSkills, setSelectedSkills] = useState([])
  const [selectedSchools, setSelectedSchools] = useState([])

  const handleNodeClick = (school) => {
    if (selectedSchools.find(s => s.id === school.id)) {
      setSelectedSchools(selectedSchools.filter(s => s.id !== school.id))
    } else {
      setSelectedSchools([...selectedSchools, school])
    }
  }

  const handleRemoveSchool = (schoolId) => {
    setSelectedSchools(selectedSchools.filter(s => s.id !== schoolId))
  }

  const handleCreateAlliance = () => {
    // TODO: Create alliance via Supabase
    console.log('Creating alliance with schools:', selectedSchools)
    alert(`Alliance created with ${selectedSchools.length} schools!`)
    setSelectedSchools([])
  }

  return (
    <div className="flex flex-col space-y-4 md:space-y-6">
      {/* Full-width Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">The Hive: Global School Network</h1>
        <p className="text-sm md:text-base text-slate-400">Connect with schools worldwide and build powerful alliances</p>
      </div>

      {/* Skill Filter Bar */}
      <div className="flex items-center gap-4">
        <SkillFilter
          availableSkills={availableSkills}
          selectedSkills={selectedSkills}
          onSkillsChange={setSelectedSkills}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:flex-row gap-4 md:gap-6 min-h-0">
        {/* Network Map */}
        <div className="flex-1 lg:flex-[7] min-h-[400px] lg:min-h-0">
          <NetworkMap
            schools={schools}
            selectedSkills={selectedSkills}
            onNodeClick={handleNodeClick}
          />
        </div>

        {/* Alliance Builder Panel */}
        <div className="lg:flex-[3] min-h-[200px]">
          <AllianceBuilder
            selectedSchools={selectedSchools}
            onRemoveSchool={handleRemoveSchool}
            onCreateAlliance={handleCreateAlliance}
          />
        </div>
      </div>
    </div>
  )
}

