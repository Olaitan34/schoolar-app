'use client'

import AuthForm from '@/components/AuthForm'

export default function SignupPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Create your <span className="text-emerald-400">impact profile</span>
          </h1>
          <p className="text-sm md:text-base text-slate-400">
            Join a global network of schools, earn impact points, and unlock verified skill badges as you complete
            quests with your peers.
          </p>
          <div className="hidden md:block rounded-xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm p-4">
            <p className="text-xs text-slate-400">
              You&apos;ll receive a verification email from Supabase. Confirm your email to fully activate your
              Schoolar account.
            </p>
          </div>
        </div>

        <AuthForm mode="signup" />
      </div>
    </div>
  )
}


