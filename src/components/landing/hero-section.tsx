import { BookOpen, Play, Zap } from 'lucide-react'
import { HERO_KPIS } from '@/components/landing/landing-data'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden pt-16 pb-14 sm:pt-20 sm:pb-16">
      <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Badge
            variant="oxide"
            size="md"
            className="mb-6 font-mono text-[11px] font-semibold tracking-wider uppercase"
          >
            <Zap className="h-3.5 w-3.5 fill-oxide text-oxide" />
            Rust-Native • BLAKE3 Deduplication • Open Source Core
          </Badge>

          <h1 className="text-balance text-4xl font-extrabold tracking-tight text-content-primary sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
            The High-Performance Digital Asset Management Platform.
            <span className="mt-2 block bg-gradient-to-r from-oxide-glow via-oxide to-oxide-hover bg-clip-text text-transparent">
              Built in Rust. Engineered for Scale.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-content-secondary sm:text-lg">
            Blazingly fast ingestion, instant multi-format transcoding, and cryptographic
            deduplication for modern engineering and media teams. Compile as a single native binary
            with zero garbage collection.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a href="#preview" className={buttonVariants({ variant: 'primary', size: 'lg' })}>
              <Play className="h-4 w-4" />
              Explore Live Demo
            </a>
            <a href="#api" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
              <BookOpen className="h-4 w-4 text-oxide" />
              View API Examples
            </a>
          </div>
          <p className="mt-5 text-xs font-medium text-content-muted">
            Interactive preview with sample data. No account required.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
          {HERO_KPIS.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-line-subtle bg-surface-card px-5 py-4 text-center transition-colors hover:border-line-strong"
            >
              <div
                className={cn(
                  'font-mono text-xl font-bold tracking-tight sm:text-2xl',
                  kpi.accent ? 'text-oxide' : 'text-content-primary',
                )}
              >
                {kpi.value}
              </div>
              <div className="mt-1 text-xs font-medium text-content-secondary">{kpi.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
