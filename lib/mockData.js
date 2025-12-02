export const statCards = [
  {
    id: 1,
    icon: 'TrendingUp',
    label: 'Active Quests',
    value: '12',
    change: 8.2
  },
  {
    id: 2,
    icon: 'Users',
    label: 'Collaborators',
    value: '247',
    change: 12.5
  },
  {
    id: 3,
    icon: 'Award',
    label: 'Impact Score',
    value: '1,240',
    change: 15.3
  },
  {
    id: 4,
    icon: 'Zap',
    label: 'Skill Points',
    value: '3,890',
    change: -2.1
  }
]

export const activeQuests = [
  {
    id: 1,
    title: 'Climate Action Research Project',
    description: 'Collaborate with students from 5 schools to research renewable energy solutions for local communities.',
    schools: ['Green Valley High', 'Riverside Academy', 'Mountain View School', 'Coastal Prep'],
    participants: 34,
    deadline: '2024-02-15',
    progress: 68,
    impactReward: 250
  },
  {
    id: 2,
    title: 'Community Garden Initiative',
    description: 'Design and implement sustainable urban gardens across multiple neighborhoods.',
    schools: ['Green Valley High', 'Downtown High', 'Sunset Secondary'],
    participants: 22,
    deadline: '2024-02-20',
    progress: 45,
    impactReward: 180
  },
  {
    id: 3,
    title: 'Digital Literacy Workshop Series',
    description: 'Create and deliver coding workshops for underserved communities.',
    schools: ['Green Valley High', 'Tech Academy', 'Community College'],
    participants: 18,
    deadline: '2024-02-28',
    progress: 32,
    impactReward: 320
  }
]

export const aiOpportunity = {
  id: 1,
  title: 'AI Opportunity Match',
  description: 'Based on your skills in environmental science and community organizing, we found a perfect match: Lead a cross-school sustainability challenge with mentorship from industry experts.',
  matchScore: 94,
  deadline: '2024-02-10',
  impactPotential: 450
}

export const schools = [
  {
    id: 1,
    name: 'Green Valley High',
    country: 'USA',
    lat: 200,
    lng: 150,
    activeQuests: 5,
    skills: ['Physics', 'Biology', 'Mathematics']
  },
  {
    id: 2,
    name: 'Riverside Academy',
    country: 'Canada',
    lat: 150,
    lng: 300,
    activeQuests: 3,
    skills: ['Coding', 'Design', 'Mathematics']
  },
  {
    id: 3,
    name: 'Mountain View School',
    country: 'USA',
    lat: 300,
    lng: 200,
    activeQuests: 4,
    skills: ['Physics', 'Coding', 'Design']
  },
  {
    id: 4,
    name: 'Coastal Prep',
    country: 'UK',
    lat: 450,
    lng: 250,
    activeQuests: 6,
    skills: ['Biology', 'Mathematics', 'Design']
  },
  {
    id: 5,
    name: 'Tech Academy',
    country: 'USA',
    lat: 250,
    lng: 400,
    activeQuests: 8,
    skills: ['Coding', 'Design', 'Physics']
  },
  {
    id: 6,
    name: 'Sunset Secondary',
    country: 'Australia',
    lat: 700,
    lng: 450,
    activeQuests: 2,
    skills: ['Biology', 'Physics', 'Mathematics']
  },
  {
    id: 7,
    name: 'Downtown High',
    country: 'USA',
    lat: 180,
    lng: 500,
    activeQuests: 4,
    skills: ['Coding', 'Mathematics', 'Design']
  },
  {
    id: 8,
    name: 'Nordic Institute',
    country: 'Sweden',
    lat: 500,
    lng: 100,
    activeQuests: 7,
    skills: ['Physics', 'Coding', 'Biology']
  },
  {
    id: 9,
    name: 'Pacific College',
    country: 'Japan',
    lat: 800,
    lng: 300,
    activeQuests: 3,
    skills: ['Design', 'Mathematics', 'Biology']
  },
  {
    id: 10,
    name: 'Community College',
    country: 'USA',
    lat: 350,
    lng: 550,
    activeQuests: 5,
    skills: ['Coding', 'Physics', 'Design']
  }
]

export const availableSkills = ['Physics', 'Coding', 'Design', 'Biology', 'Mathematics']

export const marketRequests = [
  {
    id: 1,
    skill: 'Coding',
    school: 'Tech Academy',
    country: 'USA',
    credits: 120,
    urgency: 'high',
    description: 'Need help building a React component library for our student portal. Must have experience with TypeScript and Tailwind CSS.'
  },
  {
    id: 2,
    skill: 'Physics',
    school: 'Mountain View School',
    country: 'USA',
    credits: 85,
    urgency: 'medium',
    description: 'Looking for assistance with quantum mechanics problem set. Need someone with strong theoretical background.'
  },
  {
    id: 3,
    skill: 'Design',
    school: 'Coastal Prep',
    country: 'UK',
    credits: 150,
    urgency: 'high',
    description: 'UI/UX design needed for mobile app interface. Experience with Figma and design systems required.'
  },
  {
    id: 4,
    skill: 'Biology',
    school: 'Sunset Secondary',
    country: 'Australia',
    credits: 95,
    urgency: 'low',
    description: 'Help needed with research paper on marine ecosystems. Collaboration on data analysis and writing.'
  },
  {
    id: 5,
    skill: 'Mathematics',
    school: 'Nordic Institute',
    country: 'Sweden',
    credits: 110,
    urgency: 'high',
    description: 'Calculus tutor needed for advanced placement students. Must be available for weekly sessions.'
  },
  {
    id: 6,
    skill: 'Coding',
    school: 'Riverside Academy',
    country: 'Canada',
    credits: 75,
    urgency: 'medium',
    description: 'Python script development for data processing automation. Basic knowledge of pandas and numpy required.'
  }
]

export const userCredits = 450

export const completedQuests = [
  {
    id: 1,
    title: 'Climate Action Research Project',
    completionDate: '2024-01-28',
    impactEarned: 250,
    collaborators: 34,
    verified: true
  },
  {
    id: 2,
    title: 'Community Garden Initiative',
    completionDate: '2024-01-15',
    impactEarned: 180,
    collaborators: 22,
    verified: true
  },
  {
    id: 3,
    title: 'Digital Literacy Workshop Series',
    completionDate: '2024-01-05',
    impactEarned: 320,
    collaborators: 18,
    verified: true
  },
  {
    id: 4,
    title: 'Sustainable Energy Solutions',
    completionDate: '2023-12-20',
    impactEarned: 200,
    collaborators: 28,
    verified: true
  },
  {
    id: 5,
    title: 'Youth Mentorship Program',
    completionDate: '2023-12-10',
    impactEarned: 150,
    collaborators: 15,
    verified: true
  },
  {
    id: 6,
    title: 'Environmental Cleanup Drive',
    completionDate: '2023-11-25',
    impactEarned: 120,
    collaborators: 45,
    verified: true
  },
  {
    id: 7,
    title: 'STEM Outreach Initiative',
    completionDate: '2023-11-10',
    impactEarned: 280,
    collaborators: 32,
    verified: false
  }
]

export const skillBadges = [
  { id: 1, skill: 'Physics', verified: true },
  { id: 2, skill: 'Coding', verified: true },
  { id: 3, skill: 'Design', verified: true },
  { id: 4, skill: 'Biology', verified: true },
  { id: 5, skill: 'Mathematics', verified: true },
  { id: 6, skill: 'Chemistry', verified: true },
  { id: 7, skill: 'Environmental Science', verified: true },
  { id: 8, skill: 'Public Speaking', verified: true },
  { id: 9, skill: 'Data Analysis', verified: false },
  { id: 10, skill: 'Project Management', verified: false },
  { id: 11, skill: 'Research Methods', verified: false },
  { id: 12, skill: 'Community Organizing', verified: false }
]

export const verificationLog = [
  {
    id: 1,
    verifier: 'Dr. Lee',
    school: 'Kyoto Tech',
    date: '2024-01-15',
    skill: 'Physics'
  },
  {
    id: 2,
    verifier: 'Prof. Martinez',
    school: 'Stanford University',
    date: '2024-01-10',
    skill: 'Coding'
  },
  {
    id: 3,
    verifier: 'Dr. Chen',
    school: 'MIT',
    date: '2023-12-20',
    skill: 'Mathematics'
  },
  {
    id: 4,
    verifier: 'Prof. Johnson',
    school: 'Harvard',
    date: '2023-12-05',
    skill: 'Biology'
  },
  {
    id: 5,
    verifier: 'Dr. Williams',
    school: 'Oxford',
    date: '2023-11-15',
    skill: 'Design'
  }
]

// Level progression: Level 3 requires 1000-1499 impact points
// Next level (4) requires 1500 points
export const levelProgress = {
  current: 1240,
  nextLevel: 1500,
  currentLevel: 3
}

