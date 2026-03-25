'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const supabase = createClient()
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (authError) {
        setError(authError.message)
        return
      }

      router.push('/dashboard')
      router.refresh()
    } catch {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="mb-8 text-center">
        <h1 className="font-heading text-3xl font-bold tracking-wide text-[#1A1A1A]">
          AHEARN HOLTZMAN
        </h1>
        <p className="mt-2 text-sm text-[#8A8A8A]">AT&T DAS Project Dashboard</p>
        <div className="mx-auto mt-4 h-0.5 w-16 bg-brand-red" />
      </div>

      <form
        onSubmit={handleSubmit}
        className="glass-panel-strong p-8"
      >
        <h2 className="mb-6 font-heading text-xl font-semibold text-[#1A1A1A]">Sign In</h2>

        {error && (
          <div className="mb-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[#5A5A5A]">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-md border border-[#E8E5E0] bg-[#F8F7F5] px-3 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#8A8A8A] focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
              placeholder="you@ahearnholtzman.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-[#5A5A5A]">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-md border border-[#E8E5E0] bg-[#F8F7F5] px-3 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#8A8A8A] focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
              placeholder="Enter your password"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-md bg-brand-red py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark-red disabled:opacity-50"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <p className="mt-6 text-center text-xs text-[#8A8A8A]">
          Partnerships Built on Trust
        </p>
      </form>
    </div>
  )
}
