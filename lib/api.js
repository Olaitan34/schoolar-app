import { createClient } from './supabase'

function getSupabaseClient() {
  try {
    return createClient()
  } catch (error) {
    console.error('Failed to initialize Supabase client:', error)
    throw new Error('Supabase client not configured. Please check environment variables.')
  }
}

/**
 * Fetch all quests that the user can see
 * Filtered by user_id via RLS (Row Level Security)
 */
export async function fetchQuests(userId) {
  try {
    const supabase = getSupabaseClient()
    const { data, error } = await supabase
      .from('quests')
      .select(`
        *,
        quest_participants(count),
        schools(name, country)
      `)
      .order('created_at', { ascending: false })

    if (error) throw error

    // Transform data to match component expectations
    const transformedQuests = data?.map(quest => ({
      id: quest.id,
      title: quest.title,
      description: quest.description,
      schools: quest.schools?.map(s => s.name) || [],
      participants: quest.quest_participants?.[0]?.count || 0,
      deadline: quest.deadline,
      progress: quest.progress || 0,
      impactReward: quest.impact_reward || 0
    })) || []

    return { data: transformedQuests, error: null }
  } catch (error) {
    console.error('Error fetching quests:', error)
    return { data: null, error: error.message }
  }
}

/**
 * Join a quest by inserting into quest_participants table
 * Filtered by user_id via RLS
 */
export async function joinQuest(questId, userId) {
  try {
    const supabase = getSupabaseClient()
    // Check if user is already a participant
    const { data: existing, error: checkError } = await supabase
      .from('quest_participants')
      .select('id')
      .eq('quest_id', questId)
      .eq('user_id', userId)
      .single()

    if (checkError && checkError.code !== 'PGRST116') {
      throw checkError
    }

    if (existing) {
      return { data: existing, error: 'Already joined this quest' }
    }

    // Insert new participant
    const { data, error } = await supabase
      .from('quest_participants')
      .insert({
        quest_id: questId,
        user_id: userId,
        joined_at: new Date().toISOString()
      })
      .select()
      .single()

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Error joining quest:', error)
    return { data: null, error: error.message }
  }
}

/**
 * Fetch user profile with skills and impact score
 * Filtered by user_id via RLS
 */
export async function fetchUserProfile(userId) {
  try {
    const supabase = getSupabaseClient()
    const { data, error } = await supabase
      .from('users')
      .select(`
        *,
        user_skills(skill, verified),
        completed_quests(impact_earned)
      `)
      .eq('id', userId)
      .single()

    if (error) throw error

    // Calculate total impact from completed quests
    const totalImpact = data.completed_quests?.reduce(
      (sum, quest) => sum + (quest.impact_earned || 0),
      0
    ) || data.impact_score || 0

    // Extract skills
    const skills = data.user_skills?.map(us => ({
      skill: us.skill,
      verified: us.verified || false
    })) || []

    // Transform to match component expectations
    const profile = {
      id: data.id,
      name: data.name || data.full_name,
      school: data.school || data.school_name,
      email: data.email,
      impactScore: totalImpact,
      level: calculateLevel(totalImpact),
      skills: skills,
      avatar: data.avatar_url,
      bio: data.bio
    }

    return { data: profile, error: null }
  } catch (error) {
    console.error('Error fetching user profile:', error)
    return { data: null, error: error.message }
  }
}

/**
 * Fetch active market requests for skills
 * Filtered by user_id via RLS
 */
export async function fetchMarketRequests(userId) {
  try {
    const supabase = getSupabaseClient()
    const { data, error } = await supabase
      .from('market_requests')
      .select(`
        *,
        schools(name, country),
        requestor:users(name)
      `)
      .eq('status', 'active')
      .order('created_at', { ascending: false })

    if (error) throw error

    // Transform data to match component expectations
    const transformedRequests = data?.map(request => ({
      id: request.id,
      skill: request.skill,
      school: request.schools?.name || 'Unknown',
      country: request.schools?.country || '',
      credits: request.credits || 0,
      urgency: request.urgency || 'medium',
      description: request.description || '',
      requestor: request.requestor?.name || 'Anonymous',
      createdAt: request.created_at
    })) || []

    return { data: transformedRequests, error: null }
  } catch (error) {
    console.error('Error fetching market requests:', error)
    return { data: null, error: error.message }
  }
}

/**
 * Helper function to calculate user level based on impact score
 */
function calculateLevel(impactScore) {
  if (impactScore < 100) return 1
  if (impactScore < 500) return 2
  if (impactScore < 1500) return 3
  if (impactScore < 3000) return 4
  if (impactScore < 5000) return 5
  return 6
}

/**
 * Upload proof of quest completion to storage
 */
export async function uploadQuestProof(questId, file) {
  try {
    const supabase = getSupabaseClient()
    const fileExt = file.name.split('.').pop()
    const fileName = `${questId}/${Date.now()}.${fileExt}`
    const filePath = `${fileName}`

    const { data, error } = await supabase.storage
      .from('quest-proofs')
      .upload(filePath, file)

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Error uploading proof:', error)
    return { data: null, error: error.message }
  }
}

/**
 * Complete a quest with proof
 */
export async function completeQuest(questId, proofPath) {
  try {
    const supabase = getSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) throw new Error('User not authenticated')

    const { data: { publicUrl } } = supabase.storage
      .from('quest-proofs')
      .getPublicUrl(proofPath)

    const { data, error } = await supabase
      .from('completed_quests')
      .insert({
        user_id: user.id,
        quest_id: questId,
        proof_url: publicUrl,
        verification_status: 'pending',
        completed_at: new Date().toISOString()
      })
      .select()
      .single()

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Error completing quest:', error)
    return { data: null, error: error.message }
  }
}
/**
 * Update user profile
 */
export async function updateUserProfile(userId, profileData) {
  try {
    const supabase = getSupabaseClient()
    const { data, error } = await supabase
      .from('users')
      .update({
        full_name: profileData.name,
        school: profileData.school,
        bio: profileData.bio,
        updated_at: new Date().toISOString()
      })
      .eq('id', userId)
      .select()
      .single()

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    console.error('Error updating user profile:', error)
    return { data: null, error: error.message }
  }
}

/**
 * Update user skills
 */
export async function updateUserSkills(userId, skills) {
  try {
    const supabase = getSupabaseClient()

    // Delete existing skills
    await supabase
      .from('user_skills')
      .delete()
      .eq('user_id', userId)

    // Insert new skills
    if (skills && skills.length > 0) {
      const skillRecords = skills.map(skill => ({
        user_id: userId,
        skill: skill,
        verified: false
      }))

      const { data, error } = await supabase
        .from('user_skills')
        .insert(skillRecords)
        .select()

      if (error) throw error
      return { data, error: null }
    }

    return { data: [], error: null }
  } catch (error) {
    console.error('Error updating user skills:', error)
    return { data: null, error: error.message }
  }
}
