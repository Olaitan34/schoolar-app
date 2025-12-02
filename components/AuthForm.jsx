'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, Mail, Lock, ArrowRight } from 'lucide-react'
import { signInWithEmail, signUpWithEmail, getCurrentUser, createClient } from '@/lib/supabase'
import useAuthStore from '@/lib/stores/authStore'

export default function AuthForm({ mode: initialMode = 'login' }) {
  const router = useRouter()
  const { setUser, setLoading } = useAuthStore()

  const [mode, setMode] = useState(initialMode)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [school, setSchool] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const isLogin = mode === 'login'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)
    setLoading(true)

    try {
      if (isLogin) {
        const result = await signInWithEmail(email, password)

        if (!result.user) {
          throw new Error('Login failed. Please try again.')
        }

        // Fetch user profile from database
        const supabase = createClient()
        const { data: profile, error: profileError } = await supabase
          .from('users')
          .select('*')
          .eq('id', result.user.id)
          .single()

        // Set user data (use profile if exists, otherwise use auth data)
        setUser({
          id: result.user.id,
          name: profile?.full_name || result.user.email?.split('@')[0] || 'User',
          school: profile?.school || 'Unknown School',
          impactScore: profile?.impact_score || 0,
          level: profile?.level || 1,
          email: result.user.email
        })

        // Navigate to dashboard
        router.push('/')
      } else {
        const result = await signUpWithEmail(email, password, { name, school })

        // Check if email confirmation is required
        if (result.user && !result.session) {
          setError('Please check your email to confirm your account before logging in.')
          setIsSubmitting(false)
          setLoading(false)
          return
        }

        // If session exists, user is auto-logged in
        if (result.session) {
          setUser({
            id: result.user.id,
            name: name || email.split('@')[0],
            school: school || 'Unknown School',
            impactScore: 0,
            level: 1,
            email: result.user.email
          })

          // Navigate to dashboard
          router.push('/')
        }
      }
    } catch (err) {
      console.error('Auth error:', err)
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm p-6 md:p-8 shadow-lg shadow-slate-900/40">
      {/* Mode Toggle */}
      <div className="flex gap-2 p-1 bg-slate-800/50 rounded-lg mb-6">
        <button
          type="button"
          onClick={() => setMode('login')}
          className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-all ${isLogin
            ? 'bg-cyan-500 text-slate-950'
            : 'text-slate-400 hover:text-white'
            }`}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => setMode('signup')}
          className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-all ${!isLogin
            ? 'bg-cyan-500 text-slate-950'
            : 'text-slate-400 hover:text-white'
            }`}
        >
          Sign Up
        </button>
      </div>

      <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
        {isLogin ? 'Welcome back' : 'Join Schoolar'}
      </h1>
      <p className="text-sm text-slate-400 mb-6">
        {isLogin
          ? 'Sign in to access your quests, market, and profile.'
          : 'Create an account to start collaborating across schools.'}
      </p>

      {error && (
        <div className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-1">Email</label>
          <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2.5 focus-within:border-cyan-500 transition-all">
            <Mail className="w-4 h-4 text-slate-500" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
              placeholder="you@example.com"
            />
          </div>
        </div>

        {!isLogin && (
          <>
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1">School</label>
              <input
                type="text"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                className="w-full rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all"
                placeholder="Green Valley High"
              />
            </div>
          </>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-200 mb-1">Password</label>
          <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2.5 focus-within:border-cyan-500 transition-all">
            <Lock className="w-4 h-4 text-slate-500" />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
              placeholder="••••••••"
            />
          </div>
          <p className="mt-1 text-xs text-slate-500">Use at least 6 characters.</p>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:bg-cyan-400 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {isLogin ? 'Sign In' : 'Create Account'}
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  )
}

