'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Save, X, Plus, Loader2 } from 'lucide-react'
import useAuthStore from '@/lib/stores/authStore'
import { updateUserProfile, updateUserSkills, fetchUserProfile } from '@/lib/api'

export default function EditProfilePage() {
    const { user, setUser } = useAuthStore()
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [success, setSuccess] = useState(false)

    const [formData, setFormData] = useState({
        name: '',
        school: '',
        bio: ''
    })

    const [skills, setSkills] = useState([])
    const [newSkill, setNewSkill] = useState('')

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                school: user.school || '',
                bio: user.bio || ''
            })

            // Fetch full profile to get skills
            const loadProfile = async () => {
                const { data } = await fetchUserProfile(user.id)
                if (data?.skills) {
                    setSkills(data.skills.map(s => s.skill))
                }
            }
            loadProfile()
        }
    }, [user])

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleAddSkill = () => {
        if (newSkill.trim() && !skills.includes(newSkill.trim())) {
            setSkills([...skills, newSkill.trim()])
            setNewSkill('')
        }
    }

    const handleRemoveSkill = (skillToRemove) => {
        setSkills(skills.filter(s => s !== skillToRemove))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        setSuccess(false)

        try {
            // Update profile
            const { error: profileError } = await updateUserProfile(user.id, formData)
            if (profileError) throw new Error(profileError)

            // Update skills
            const { error: skillsError } = await updateUserSkills(user.id, skills)
            if (skillsError) throw new Error(skillsError)

            // Update auth store
            setUser({
                ...user,
                ...formData
            })

            setSuccess(true)
            setTimeout(() => {
                router.push('/profile')
            }, 1500)
        } catch (err) {
            console.error(err)
            setError(err.message || 'Failed to update profile')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Edit Profile</h1>
                    <p className="text-sm md:text-base text-slate-400">Update your personal information and skills</p>
                </div>
                <button
                    onClick={() => router.push('/profile')}
                    className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                >
                    <X size={24} />
                </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Info Card */}
                <div className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-6">
                    <h2 className="text-lg font-semibold text-white mb-4">Basic Information</h2>

                    <div className="space-y-4">
                        {/* Name */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                                Name / Nickname
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
                                placeholder="Enter your name"
                            />
                        </div>

                        {/* School */}
                        <div>
                            <label htmlFor="school" className="block text-sm font-medium text-slate-300 mb-2">
                                School
                            </label>
                            <input
                                type="text"
                                id="school"
                                name="school"
                                value={formData.school}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
                                placeholder="Enter your school name"
                            />
                        </div>

                        {/* Bio */}
                        <div>
                            <label htmlFor="bio" className="block text-sm font-medium text-slate-300 mb-2">
                                Bio
                            </label>
                            <textarea
                                id="bio"
                                name="bio"
                                value={formData.bio}
                                onChange={handleInputChange}
                                rows={4}
                                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent resize-none"
                                placeholder="Tell us about yourself..."
                            />
                        </div>
                    </div>
                </div>

                {/* Skills Card */}
                <div className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-6">
                    <h2 className="text-lg font-semibold text-white mb-4">Skills</h2>

                    {/* Add Skill */}
                    <div className="flex gap-2 mb-4">
                        <input
                            type="text"
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                            className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
                            placeholder="Add a skill (e.g., Python, Design, Writing)"
                        />
                        <button
                            type="button"
                            onClick={handleAddSkill}
                            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-colors flex items-center gap-2"
                        >
                            <Plus size={20} />
                            Add
                        </button>
                    </div>

                    {/* Skills List */}
                    <div className="flex flex-wrap gap-2">
                        {skills.length === 0 ? (
                            <p className="text-sm text-slate-500">No skills added yet</p>
                        ) : (
                            skills.map((skill, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-2 px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-sm text-slate-300"
                                >
                                    <span>{skill}</span>
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveSkill(skill)}
                                        className="text-slate-500 hover:text-red-400 transition-colors"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Error/Success Messages */}
                {error && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-sm text-emerald-400">
                        Profile updated successfully! Redirecting...
                    </div>
                )}

                {/* Actions */}
                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={() => router.push('/profile')}
                        className="flex-1 px-4 py-3 text-sm font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 px-4 py-3 text-sm font-medium text-white bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <>
                                <Loader2 size={16} className="animate-spin" />
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save size={16} />
                                Save Changes
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    )
}
