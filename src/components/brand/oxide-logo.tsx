import { cn } from '@/lib/utils'

interface OxideLogoProps {
  className?: string
  showVersion?: boolean
}

export function OxideLogo({ className, showVersion = false }: OxideLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-oxide/35 bg-oxide-soft">
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-5 w-5 text-oxide">
          {/* Geometric Rust/Oxide crab-inspired hex shell */}
          <path
            d="M16 4L25 9.2V19.6L16 24.8L7 19.6V9.2L16 4Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M16 9.5L21 12.4V18.2L16 21.1L11 18.2V12.4L16 9.5Z" fill="currentColor" />
          {/* Pincers / mechanical legs */}
          <path
            d="M7 11L3.5 8.5M7 16H3.5M7 20.5L4.5 23.5M25 11L28.5 8.5M25 16H28.5M25 20.5L27.5 23.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex items-center gap-2">
        <span className="text-[15px] font-bold tracking-tight text-content-primary">
          Oxide<span className="text-oxide">DAM</span>
        </span>
        {showVersion ? (
          <span className="rounded-md border border-line-subtle bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] font-medium text-content-muted">
            v1.4.2
          </span>
        ) : null}
      </span>
    </span>
  )
}
