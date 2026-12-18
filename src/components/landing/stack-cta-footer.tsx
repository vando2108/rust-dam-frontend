import { Link } from '@tanstack/react-router'
import { Activity, Box, Cloud, Cog, Cpu, Database, Layers, LogIn, Play } from 'lucide-react'
import { OxideLogo } from '@/components/brand/oxide-logo'
import { FOOTER_LINKS } from '@/components/landing/landing-data'
import { buttonVariants } from '@/components/ui/button'

const ECOSYSTEM_STACK = [
  { name: 'Rust', detail: 'Core Engine', icon: Cog },
  { name: 'Docker', detail: 'Containers', icon: Box },
  { name: 'Kubernetes', detail: 'Orchestration', icon: Layers },
  { name: 'AWS S3', detail: 'Object Storage', icon: Cloud },
  { name: 'PostgreSQL', detail: 'Metadata Index', icon: Database },
  { name: 'WebAssembly', detail: 'Edge Plugins', icon: Cpu },
  { name: 'Prometheus', detail: 'Metrics', icon: Activity },
] as const

export function StackCtaFooter() {
  return (
    <>
      {/* Ecosystem Stack Strip */}
      <section id="stack" className="border-t border-line-subtle py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-xs font-semibold tracking-wider text-content-muted uppercase">
              Built for Modern Infrastructure
            </p>
            <h2 className="mt-2 text-lg font-semibold text-content-primary sm:text-xl">
              Seamless Integration Across Your Cloud &amp; Media Stack
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {ECOSYSTEM_STACK.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.name}
                  className="flex flex-col items-center justify-center rounded-xl border border-line-subtle bg-surface-card px-3 py-4 text-center transition-colors hover:border-oxide/40"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line-subtle bg-surface-elevated text-oxide">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="mt-2.5 text-xs font-semibold text-content-primary">
                    {item.name}
                  </span>
                  <span className="mt-0.5 text-[10px] text-content-muted">{item.detail}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section id="demo" className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="cta-banner-surface relative overflow-hidden rounded-2xl border px-6 py-12 text-center sm:px-12 sm:py-14">
            <div
              className="pointer-events-none absolute -top-24 right-1/4 h-56 w-56 rounded-full bg-oxide-glow/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Explore an OxideDAM workspace.
              </h2>
              <p className="mt-3 text-sm text-white/80 sm:text-base">
                Search sample assets, inspect processing details, or try the sign-in form without
                connecting a server.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                <Link to="/dam" className={buttonVariants({ variant: 'inverse', size: 'lg' })}>
                  <Play className="h-4 w-4" />
                  Explore Demo
                </Link>
                <Link
                  to="/login"
                  className={buttonVariants({ variant: 'inverseOutline', size: 'lg' })}
                >
                  <LogIn className="h-4 w-4" />
                  Try Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line-subtle bg-surface-card/60 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <OxideLogo showVersion />
            <p className="text-xs text-content-muted">
              Open-source Rust digital asset management engine.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-6">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-medium text-content-secondary transition-colors hover:text-content-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="font-mono text-[11px] text-content-muted">© 2026 OxideDAM</div>
        </div>
      </footer>
    </>
  )
}
