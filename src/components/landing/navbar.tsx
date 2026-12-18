import { Link } from '@tanstack/react-router'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { OxideLogo } from '@/components/brand/oxide-logo'
import { NAV_LINKS } from '@/components/landing/landing-data'
import { Button, buttonVariants } from '@/components/ui/button'
import { useThemeStore } from '@/stores/theme-store'

export function Navbar() {
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const dismiss = (event: MouseEvent) => {
      if (toggle.current && !event.composedPath().includes(toggle.current)) setOpen(false)
    }
    const handleFocus = (event: FocusEvent) => {
      if (event.target instanceof Element && !event.target.closest('header')) setOpen(false)
    }
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('click', dismiss)
    document.addEventListener('keydown', handleEscape)
    document.addEventListener('focusin', handleFocus)
    return () => {
      document.removeEventListener('click', dismiss)
      document.removeEventListener('keydown', handleEscape)
      document.removeEventListener('focusin', handleFocus)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-line-subtle bg-surface-page/95 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-surface-card focus:p-3"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top">
          <OxideLogo showVersion />
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[13px] font-medium text-content-secondary transition-colors hover:text-content-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="h-8 w-8 border border-line-subtle bg-surface-card"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <div className="hidden items-center gap-2 lg:flex">
            <Link to="/login" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
              Sign In
            </Link>
            <Link to="/dam" className={buttonVariants({ size: 'sm' })}>
              Explore Demo
            </Link>
          </div>
          <button
            ref={toggle}
            type="button"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-line-subtle bg-surface-card hover:bg-surface-elevated lg:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem-1px)] overflow-y-auto overscroll-contain border-y border-line-subtle bg-surface-card p-4 shadow-lg lg:hidden"
      >
        <div className="flex flex-col gap-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-content-secondary hover:bg-surface-elevated hover:text-content-primary"
            >
              {item.label}
            </a>
          ))}
          <Link to="/login" className={buttonVariants({ variant: 'secondary' })}>
            Sign In
          </Link>
          <Link to="/dam" className={buttonVariants()}>
            Explore Demo
          </Link>
        </div>
      </nav>
    </header>
  )
}
