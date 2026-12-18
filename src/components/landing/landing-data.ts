export const FILTER_CATEGORIES = [
  'All',
  'Images',
  'Videos',
  '3D',
  'Vectors',
  'Raw',
  'Audio',
  'Documents',
] as const
export type AssetCategory = (typeof FILTER_CATEGORIES)[number]

export interface PreviewAsset {
  id: string
  filename: string
  size: string
  formatBadge: string
  categories: Exclude<AssetCategory, 'All'>[]
  deduplicated: boolean
  statusNote: string
  blake3: string
  fullHash: string
  dimensions: string
  processing: { label: string; latency: string }[]
  tags: string[]
  visualKind: 'raw-photo' | 'video-4k' | 'model-3d' | 'vector-svg' | 'audio-wave' | 'document-pdf'
}

export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'API Examples', href: '#api' },
  { label: 'Integrations', href: '#stack' },
] as const

export const HERO_KPIS = [
  { value: '4.8 GB/s', label: 'Ingestion Throughput', accent: false },
  { value: '12ms', label: 'Search Latency', accent: false },
  { value: '42% Storage Saved', label: 'via BLAKE3 Deduplication', accent: true },
  { value: '< 45MB RAM', label: 'Idle Memory Footprint', accent: false },
] as const

export const SIDEBAR_ITEMS = [
  { id: 'library', label: 'Asset Library', count: '14,820' },
  { id: 'collections', label: 'Collections', count: '38' },
  { id: 'pipelines', label: 'Transcoding Pipelines', count: '6' },
  { id: 'webhooks', label: 'Webhooks & API', count: '12' },
  { id: 'buckets', label: 'Storage Buckets (S3)', count: '3' },
  { id: 'health', label: 'System Health', count: 'OK' },
] as const

export const PREVIEW_ASSETS: PreviewAsset[] = [
  {
    id: 'dsc-4092',
    filename: 'dsc_4092.raw',
    size: '48.2 MB',
    formatBadge: 'RAW',
    categories: ['Raw', 'Images'],
    deduplicated: true,
    statusNote: 'Deduplicated • 0 dup blocks',
    blake3: 'b3_8f2a...9c41',
    fullHash: 'b3_8f2a4c1d90e7b31a55c0e8f1a2d94e6b7c812f3a9c41',
    dimensions: '8256 × 5504 • 16-bit',
    processing: [
      { label: 'WebP', latency: '12ms' },
      { label: 'AVIF', latency: '24ms' },
      { label: 'Thumbnail', latency: '8ms' },
    ],
    tags: ['outdoor', 'cinematic', 'commercial'],
    visualKind: 'raw-photo',
  },
  {
    id: 'hero-campaign-4k',
    filename: 'hero_campaign_4k.mp4',
    size: '1.2 GB',
    formatBadge: 'Video',
    categories: ['Videos'],
    deduplicated: true,
    statusNote: '1080p, WebM, AV1 ready',
    blake3: 'b3_19e0...4e7a',
    fullHash: 'b3_19e0f8b2d44c7701a93b6f1204c8aa19e7724e7a',
    dimensions: '3840 × 2160 • 60fps',
    processing: [
      { label: 'HLS 1080p', latency: '48ms/s' },
      { label: 'AV1', latency: '92ms/s' },
      { label: 'Poster', latency: '9ms' },
    ],
    tags: ['campaign', '4k-hdr', 'broadcast'],
    visualKind: 'video-4k',
  },
  {
    id: 'turbine-assembly',
    filename: 'turbine_assembly.gltf',
    size: '84.0 MB',
    formatBadge: '3D',
    categories: ['3D'],
    deduplicated: false,
    statusNote: 'Draco mesh optimized',
    blake3: 'b3_7c3d...2f09',
    fullHash: 'b3_7c3d90aa11f0c4829e3b71054a8c3312098a2f09',
    dimensions: '142k tris • PBR',
    processing: [
      { label: 'GLB Draco', latency: '31ms' },
      { label: 'Wireframe', latency: '6ms' },
      { label: 'Turntable', latency: '44ms' },
    ],
    tags: ['cad', 'industrial', 'pbr'],
    visualKind: 'model-3d',
  },
  {
    id: 'brand-identity-v2',
    filename: 'brand_identity_v2.svg',
    size: '2.1 MB',
    formatBadge: 'Vector',
    categories: ['Vectors', 'Images'],
    deduplicated: true,
    statusNote: 'Sanitized SVG tree',
    blake3: 'b3_55a9...88c3',
    fullHash: 'b3_55a912fe08b7c12a44e9d3017f6a20b4c11e88c3',
    dimensions: 'Vector • Scalable',
    processing: [
      { label: 'SVG Minify', latency: '2ms' },
      { label: 'PNG @3x', latency: '5ms' },
      { label: 'PDF', latency: '11ms' },
    ],
    tags: ['brand', 'vector', 'design-system'],
    visualKind: 'vector-svg',
  },
  {
    id: 'audio-track-master',
    filename: 'audio_track_master.mp3',
    size: '18.6 MB',
    formatBadge: 'Audio',
    categories: ['Audio'],
    deduplicated: true,
    statusNote: 'Peak waveform indexed',
    blake3: 'b3_4a11...11b0',
    fullHash: 'b3_4a11ce87b2309d4471a5f0823c91d4e70b2a11b0',
    dimensions: '48 kHz • 320 kbps',
    processing: [
      { label: 'Opus 128k', latency: '15ms' },
      { label: 'Waveform', latency: '4ms' },
      { label: 'LUFS Scan', latency: '7ms' },
    ],
    tags: ['master', 'soundtrack', 'studio'],
    visualKind: 'audio-wave',
  },
  {
    id: 'brand-guidelines',
    filename: 'brand_guidelines.pdf',
    size: '12.4 MB',
    formatBadge: 'PDF',
    categories: ['Documents'],
    deduplicated: false,
    statusNote: '42 pages OCR indexed',
    blake3: 'b3_9d02...6e12',
    fullHash: 'b3_9d02ab517f0e8c331a62d0945b7c8823f10a6e12',
    dimensions: '42 Pages • CMYK',
    processing: [
      { label: 'OCR Index', latency: '28ms' },
      { label: 'Page WebP', latency: '19ms' },
      { label: 'Text Hash', latency: '3ms' },
    ],
    tags: ['guidelines', 'editorial', 'press'],
    visualKind: 'document-pdf',
  },
]

export const CORE_FEATURES = [
  {
    id: 'blake3',
    title: 'BLAKE3 Cryptographic Deduplication',
    description:
      'Instant bit-perfect deduplication on ingestion. Zero duplicate files across multi-tenant storage nodes with SIMD-accelerated hashing.',
    metric: '42% avg storage reclaimed',
  },
  {
    id: 'transcoding',
    title: 'Native Multi-Threaded Transcoding',
    description:
      'Built with native image-rs and FFmpeg bindings. On-the-fly resizing, WebP/AVIF generation, and adaptive video chunking without GC pauses.',
    metric: '12ms WebP / 24ms AVIF',
  },
  {
    id: 'rbac',
    title: 'Zero-Trust Storage & RBAC',
    description:
      'JWT / OIDC integration, cryptographically signed pre-signed URLs, granular ACLs, and scoped API tokens compiled into a single static binary.',
    metric: 'Ed25519 signed URLs',
  },
] as const

export const CLI_SNIPPET = `oxidedam init --storage s3://assets --dedup blake3`

export const API_SNIPPET = `POST /api/v1/assets/ingest
Authorization: Bearer <token>

{
  "bucket": "s3://prod-media",
  "dedup": "blake3",
  "profiles": ["webp:q85", "avif:q75", "thumb:480w"]
}

// 201 Created (14ms)
{
  "asset_id": "ast_01JFC9X2M8",
  "blake3": "b3_8f2a4c1d...9c41",
  "deduplicated": true,
  "variants_ready": ["webp", "avif", "thumb"]
}`

export const FOOTER_LINKS = [{ label: 'Demo', href: '#preview' }, ...NAV_LINKS] as const
