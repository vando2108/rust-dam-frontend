import { Link } from '@tanstack/react-router'
import { Activity, Fingerprint, ShieldCheck, Zap } from 'lucide-react'
import { OxideLogo } from '@/components/brand/oxide-logo'
import { Badge } from '@/components/ui/badge'

const LOGIN_BENEFITS = [
  {
    id: 'speed',
    title: 'Rust-Powered Speed',
    description: 'Sub-millisecond search & instant media previews across petabyte catalogs.',
    icon: Zap,
  },
  {
    id: 'blake3',
    title: 'BLAKE3 Integrity',
    description: 'Cryptographically secure asset deduplication with bit-perfect verification.',
    icon: Fingerprint,
  },
  {
    id: 'access',
    title: 'Enterprise Access',
    description: 'Granular RBAC, OIDC federation, and zero-trust signed delivery URLs.',
    icon: ShieldCheck,
  },
] as const

const TELEMETRY_BARS = [
  { id: 't1', height: 34 },
  { id: 't2', height: 48 },
  { id: 't3', height: 42 },
  { id: 't4', height: 68 },
  { id: 't5', height: 58 },
  { id: 't6', height: 84 },
  { id: 't7', height: 76 },
  { id: 't8', height: 92 },
  { id: 't9', height: 70 },
  { id: 't10', height: 86 },
  { id: 't11', height: 95 },
  { id: 't12', height: 82 },
] as const

const MOSAIC_ITEMS = [
  { id: 'm1', name: 'dsc_4092.raw', tag: 'RAW', meta: '48.2 MB • Dedup' },
  { id: 'm2', name: 'campaign_4k.mp4', tag: 'AV1', meta: '1.2 GB • 60fps' },
  { id: 'm3', name: 'turbine.gltf', tag: '3D', meta: '84 MB • Draco' },
] as const

export function LoginBrandPanel() {
  return (
    <section
      aria-label="OxideDAM Platform Highlights"
      className="bg-oxide-grid relative hidden flex-col justify-between overflow-hidden border-r border-line-subtle bg-surface-card/70 p-10 lg:flex xl:p-14"
    >
      {/* Ambient copper-rust radial glow */}
      <div
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-oxide/18 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-28 bottom-12 h-80 w-80 rounded-full bg-status-info/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Brand Header */}
      <div className="relative flex items-center justify-between">
        <Link to="/" className="group inline-flex flex-col gap-1">
          <OxideLogo showVersion />
          <span className="pl-[42px] text-xs font-medium text-content-muted transition-colors group-hover:text-content-secondary">
            Digital Asset Management
          </span>
        </Link>

        <Badge variant="success" size="sm" className="font-mono">
          ● Demo data
        </Badge>
      </div>

      {/* Center Value Proposition & Visual Pipeline Preview */}
      <div className="relative my-10 max-w-lg">
        <Badge variant="oxide" size="sm" className="mb-5 font-mono uppercase">
          Zero-Cost Ingestion Pipeline
        </Badge>

        <p className="text-4xl font-extrabold tracking-tight text-content-primary xl:text-[42px] xl:leading-[1.1]">
          Fast. Secure.{' '}
          <span className="bg-gradient-to-r from-oxide-glow via-oxide to-oxide-hover bg-clip-text text-transparent">
            Uncompromising.
          </span>
        </p>

        <p className="mt-4 text-sm leading-relaxed text-content-secondary">
          Access your multi-threaded Rust media pipeline, cryptographic asset registry, and
          real-time transcoding workers from a single unified control plane.
        </p>

        {/* Benefits List */}
        <ul className="mt-8 space-y-5">
          {LOGIN_BENEFITS.map((benefit) => {
            const Icon = benefit.icon
            return (
              <li key={benefit.id} className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-oxide/30 bg-oxide-soft text-oxide">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-content-primary">{benefit.title}</h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-content-secondary">
                    {benefit.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>

        {/* Mini Asset Mosaic & Performance Telemetry Card */}
        <div className="mt-8 rounded-2xl border border-line-subtle bg-surface-page/80 p-4 backdrop-blur-xs">
          <div className="flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-medium text-content-secondary">
              <Activity className="h-3.5 w-3.5 text-oxide" />
              Sample ingestion metrics
            </span>
            <span className="font-mono text-oxide">4.8 GB/s • 12ms p99</span>
          </div>

          <div className="mt-3 flex h-12 items-end gap-1.5">
            {TELEMETRY_BARS.map((bar) => (
              <span
                key={bar.id}
                style={{ height: `${bar.height}%` }}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-oxide/35 to-oxide-glow/90"
              />
            ))}
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line-subtle pt-3">
            {MOSAIC_ITEMS.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-line-subtle bg-surface-card px-2.5 py-2"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate font-mono text-[10px] font-semibold text-content-primary">
                    {item.name}
                  </span>
                  <span className="rounded bg-oxide-soft px-1 py-0.5 font-mono text-[9px] font-semibold text-oxide">
                    {item.tag}
                  </span>
                </div>
                <div className="mt-1 truncate text-[10px] text-content-muted">{item.meta}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Engineering Quote Card */}
      <div className="relative flex items-center justify-between gap-4 rounded-xl border border-line-subtle bg-surface-elevated/70 px-5 py-4 backdrop-blur-xs">
        <p className="text-xs leading-relaxed text-content-secondary">
          &ldquo;Built with memory safety and zero garbage collection. Loved by engineering and
          media teams.&rdquo;
        </p>
        <Badge variant="oxide" size="sm" className="shrink-0 font-mono">
          Rust Native
        </Badge>
      </div>
    </section>
  )
}
