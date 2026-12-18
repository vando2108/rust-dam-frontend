import { Box, FileText, Film, Music } from 'lucide-react'
import type { PreviewAsset } from '@/components/landing/landing-data'
import { cn } from '@/lib/utils'

const AUDIO_WAVEFORM_BARS = [
  { id: 'b1', height: 28 },
  { id: 'b2', height: 52 },
  { id: 'b3', height: 36 },
  { id: 'b4', height: 74 },
  { id: 'b5', height: 62 },
  { id: 'b6', height: 42 },
  { id: 'b7', height: 82 },
  { id: 'b8', height: 50 },
  { id: 'b9', height: 34 },
  { id: 'b10', height: 64 },
  { id: 'b11', height: 48 },
  { id: 'b12', height: 30 },
] as const

export function AssetVisual({
  kind,
  compact = false,
}: {
  kind: PreviewAsset['visualKind']
  compact?: boolean
}) {
  const heightClass = compact ? 'h-24' : 'h-32'

  switch (kind) {
    case 'raw-photo':
      return (
        <div
          className={cn(
            'relative w-full overflow-hidden rounded-lg bg-gradient-to-b from-[#1e2c3d] via-[#2b3f4f] to-[#131d24]',
            heightClass,
          )}
        >
          <svg
            viewBox="0 0 240 120"
            aria-hidden="true"
            className="h-full w-full object-cover"
            preserveAspectRatio="none"
          >
            <circle cx="182" cy="28" r="14" fill="#f06d3b" fillOpacity="0.65" />
            <path d="M0 95 L58 46 L108 82 L162 34 L240 95 L240 120 L0 120 Z" fill="#182530" />
            <path d="M0 104 L76 62 L134 94 L194 56 L240 92 L240 120 L0 120 Z" fill="#0d151c" />
          </svg>
        </div>
      )
    case 'video-4k':
      return (
        <div
          className={cn(
            'relative flex w-full items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-[#23192d] via-[#1b2234] to-[#0f1722]',
            heightClass,
          )}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(224,83,36,0.35),transparent_55%)]" />
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-xs">
            <Film className="h-4 w-4" />
          </div>
          <span className="absolute right-2 bottom-2 rounded bg-black/65 px-1.5 py-0.5 font-mono text-[9px] text-white/90">
            02:14 • 4K
          </span>
        </div>
      )
    case 'model-3d':
      return (
        <div
          className={cn(
            'relative flex w-full items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-[#19202d] via-[#131823] to-[#1d1715]',
            heightClass,
          )}
        >
          <svg viewBox="0 0 120 80" aria-hidden="true" className="h-16 w-24 text-oxide-glow">
            <polygon
              points="60,8 96,26 96,58 60,74 24,58 24,26"
              fill="currentColor"
              fillOpacity="0.12"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M60 8 V74 M24 26 L60 42 L96 26 M24 58 L60 42 L96 58"
              stroke="currentColor"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
          </svg>
          <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded bg-black/55 px-1.5 py-0.5 font-mono text-[9px] text-white/90">
            <Box className="h-2.5 w-2.5" />
            GLTF
          </span>
        </div>
      )
    case 'vector-svg':
      return (
        <div
          className={cn(
            'relative flex w-full items-center justify-center overflow-hidden rounded-lg border border-line-subtle bg-surface-elevated',
            heightClass,
          )}
        >
          <svg viewBox="0 0 120 80" aria-hidden="true" className="h-14 w-24">
            <rect
              x="22"
              y="18"
              width="34"
              height="34"
              rx="6"
              className="fill-oxide/20 stroke-oxide"
              strokeWidth="2"
            />
            <polygon
              points="74,16 98,54 50,54"
              className="fill-status-info/20 stroke-status-info"
              strokeWidth="2"
            />
            <circle cx="56" cy="52" r="3.5" className="fill-content-primary" />
          </svg>
        </div>
      )
    case 'audio-wave':
      return (
        <div
          className={cn(
            'relative flex w-full items-center justify-center gap-1 overflow-hidden rounded-lg border border-line-subtle bg-surface-elevated px-4',
            heightClass,
          )}
        >
          <Music className="mr-1.5 h-4 w-4 shrink-0 text-oxide" />
          {AUDIO_WAVEFORM_BARS.map((bar) => (
            <span
              key={bar.id}
              style={{ height: `${bar.height}%` }}
              className="w-1 rounded-full bg-oxide/70"
            />
          ))}
        </div>
      )
    case 'document-pdf':
      return (
        <div
          className={cn(
            'relative flex w-full items-center justify-center overflow-hidden rounded-lg border border-line-subtle bg-surface-elevated',
            heightClass,
          )}
        >
          <div className="flex flex-col items-center gap-1.5 text-content-muted">
            <FileText className="h-7 w-7 text-oxide/80" />
            <span className="font-mono text-[10px]">42 PAGES • OCR</span>
          </div>
        </div>
      )
  }
}
