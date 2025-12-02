'use client'

import AuthForm from '@/components/AuthForm'

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Welcome back to <span className="text-cyan-400">Schoolar</span>
          </h1>
          <p className="text-sm md:text-base text-slate-400">
            Reconnect with your quests, alliances, and impact. Continue where you left off and push your
            collaborative journey forward.
          </p>
          <div className="hidden md:block rounded-xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm p-4">
            <p className="text-xs text-slate-400">
              Tip: Use the same email you used to join quests so we can restore your impact history and skill
              badges.
            </p>
          </div>
        </div>

        <AuthForm mode="login" />
      </div>
    </div>
  )
}


