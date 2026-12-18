import { Link } from '@tanstack/react-router'
import { ArrowLeft, Moon, Sun } from 'lucide-react'
import { useId, useState } from 'react'
import { DemoAuthForm } from '@/components/auth/demo-auth-form'
import type { AuthMode } from '@/components/auth/use-demo-auth'
import { OxideLogo } from '@/components/brand/oxide-logo'
import { Button } from '@/components/ui/button'
import { useThemeStore } from '@/stores/theme-store'

export function LoginFormPanel() {
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const [mode, setMode] = useState<AuthMode>('signin')
  const headingId = useId()
  const signingIn = mode === 'signin'

  return (
    <section
      aria-labelledby={headingId}
      className="relative flex min-h-screen min-w-0 flex-col justify-between bg-surface-page px-5 py-6 sm:px-10 sm:py-8"
    >
      <div className="flex items-center justify-between gap-4">
        <Link to="/" className="lg:hidden">
          <OxideLogo showVersion />
        </Link>
        <Link
          to="/"
          className="hidden items-center gap-1.5 text-xs font-medium text-content-muted transition-colors hover:text-content-primary lg:inline-flex"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to overview
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          className="h-8 w-8 border border-line-subtle bg-surface-card"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>

      <div className="mx-auto my-8 w-full max-w-[440px] rounded-2xl border border-line-strong bg-surface-card/90 p-6 shadow-oxide-card sm:p-8">
        <h1 id={headingId} className="text-2xl font-bold tracking-tight text-content-primary">
          {signingIn ? 'Welcome back' : 'Create your workspace'}
        </h1>
        <p className="mt-3 rounded-lg border border-oxide/25 bg-oxide-soft px-3 py-2.5 text-sm leading-relaxed text-content-secondary">
          <strong className="text-content-primary">Demo only.</strong> Use a sample email and
          password. This form checks them locally and never sends or saves them.
        </p>

        <DemoAuthForm key={mode} mode={mode} />

        <p className="mt-5 text-center text-xs text-content-secondary">
          {signingIn ? 'New to OxideDAM?' : 'Already have an account?'}{' '}
          <button
            type="button"
            onClick={() => setMode(signingIn ? 'signup' : 'signin')}
            className="cursor-pointer font-semibold text-oxide hover:underline"
          >
            {signingIn ? 'Create an account' : 'Sign in'}
          </button>
        </p>
      </div>

      <footer className="text-center text-xs text-content-muted">
        GitHub, SSO and passkeys require a connected server.
      </footer>
    </section>
  )
}
