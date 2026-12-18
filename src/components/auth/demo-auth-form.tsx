import { Link } from '@tanstack/react-router'
import { Eye, EyeOff, Lock, Mail, Server } from 'lucide-react'
import { useState } from 'react'
import { type AuthMode, useDemoAuth } from '@/components/auth/use-demo-auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

const iconClass =
  'pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-content-muted'
const labelClass = 'block text-xs font-medium text-content-secondary'
const linkClass = 'cursor-pointer text-xs font-semibold text-oxide hover:underline'

export function DemoAuthForm({ mode }: { mode: AuthMode }) {
  const auth = useDemoAuth(mode)
  const { field, feedback } = auth
  const [showPassword, setShowPassword] = useState(false)
  const signingIn = mode === 'signin'

  function errorFor(name: string) {
    if (feedback?.kind !== 'error' || feedback.field !== name) return null
    return (
      <p role="alert" id={auth.errorId} className="mt-1.5 text-xs text-status-error">
        {feedback.message}
      </p>
    )
  }

  return (
    <form
      onSubmit={auth.submit}
      onChange={auth.clearFeedback}
      noValidate
      className="mt-5 space-y-4"
    >
      <button
        type="button"
        className={linkClass}
        aria-expanded={auth.selfHosted}
        onClick={auth.toggleHosting}
      >
        {auth.selfHosted ? 'Switch to Cloud login' : 'Switch to instance login'}
      </button>
      {auth.selfHosted && (
        <div>
          <label htmlFor={field('instance').id} className={labelClass}>
            Self-Hosted Instance URL
          </label>
          <div className="relative mt-1.5">
            <Server className={iconClass} />
            <Input
              {...field('instance')}
              type="url"
              autoComplete="url"
              spellCheck={false}
              placeholder="https://dam.example.org"
              className="pl-9 font-mono"
            />
          </div>
          {errorFor('instance')}
        </div>
      )}
      <div>
        <label htmlFor={field('email').id} className={labelClass}>
          Email Address
        </label>
        <div className="relative mt-1.5">
          <Mail className={iconClass} />
          <Input
            {...field('email')}
            type="email"
            autoComplete="off"
            spellCheck={false}
            placeholder="demo@example.org"
            className="pl-9"
          />
        </div>
        {errorFor('email')}
      </div>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-1">
          <label htmlFor={field('password').id} className={labelClass}>
            Password
          </label>
          {signingIn && (
            <button type="button" onClick={auth.showResetInfo} className={linkClass}>
              Forgot password?
            </button>
          )}
        </div>
        <div className="relative mt-1.5">
          <Lock className={iconClass} />
          <Input
            {...field('password')}
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            spellCheck={false}
            minLength={8}
            placeholder="8+ characters"
            className="pr-10 pl-9"
          />
          <button
            type="button"
            onClick={() => setShowPassword((shown) => !shown)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded p-1.5 text-content-muted hover:text-content-primary"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {errorFor('password')}
      </div>
      <Button type="submit" size="lg" className="w-full">
        {signingIn ? 'Sign In to OxideDAM' : 'Create OxideDAM Account'}
      </Button>
      {feedback && feedback.kind !== 'error' && (
        <div
          role="status"
          className={cn(
            'min-w-0 rounded-lg px-3 py-2.5 text-xs leading-relaxed wrap-anywhere',
            feedback.kind === 'success'
              ? 'bg-status-success/10 text-status-success'
              : 'bg-oxide-soft text-content-primary',
          )}
        >
          <p>{feedback.message}</p>
          {feedback.kind === 'success' && (
            <Link
              to="/dam"
              className="mt-1 inline-block font-semibold underline underline-offset-2"
            >
              Open sample library
            </Link>
          )}
        </div>
      )}
    </form>
  )
}
