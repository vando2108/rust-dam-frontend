import { Boxes } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Asset } from './library'

export function useLocalUrl(file?: File, download = false) {
  const [url, setUrl] = useState<string>()
  useEffect(() => {
    if (!file) return
    // Treat downloads as opaque bytes, including HTML or SVG selected locally.
    const value = URL.createObjectURL(
      download ? file.slice(0, file.size, 'application/octet-stream') : file,
    )
    setUrl(value)
    return () => URL.revokeObjectURL(value)
  }, [file, download])
  return url
}

const waveform = [
  10, 15, 8, 20, 27, 16, 38, 30, 16, 21, 36, 44, 32, 24, 28, 16, 22, 40, 51, 38, 20, 12, 24, 18, 10,
  14, 8,
]

function FileIcon({ asset }: { asset: Asset }) {
  if (asset.category === '3D Assets')
    return <Boxes className="size-1/2 text-content-muted" strokeWidth={1.25} />
  if (!asset.file && (asset.category === 'Audio' || asset.category === 'Localized Audio')) {
    return (
      <svg
        viewBox="0 0 84 72"
        aria-hidden="true"
        className="size-full px-1"
        stroke={asset.name.includes('night') ? '#a67ce5' : '#e47855'}
      >
        {waveform.map((height, index) => {
          const x = 3 + index * 3
          return (
            <path
              key={x}
              d={`M${x},${36 - height / 2}v${height}`}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          )
        })}
      </svg>
    )
  }
  if (!asset.file && (asset.category === 'Text Projects' || asset.format === 'HTML')) {
    return (
      <pre aria-hidden="true" className="dam-code">
        {asset.format === 'HTML'
          ? '<article>\n  <header>OxideDAM</header>\n  <main>Asset preview</main>\n</article>'
          : 'const library = {\n  name: "OxideDAM",\n  preview: true,\n  formats: [\n    "webp", "avif"\n  ],\n  storage: "local"\n}\n\nexport default library'}
      </pre>
    )
  }
  const archive = asset.category === 'Containers'
  return (
    <svg viewBox="0 0 48 60" className="h-3/5 w-auto" aria-hidden="true">
      <path
        d="M5 1h26l15 15v39q0 4-4 4H5q-4 0-4-4V5q0-4 4-4"
        fill={archive ? '#c0a680' : '#268f9e'}
      />
      <path d="M31 1v15h15" fill="white" opacity=".45" />
      {archive && <path d="M22 1v34" stroke="#584832" strokeWidth="6" strokeDasharray="3 1" />}
      <text x="24" y="51" fill="white" textAnchor="middle" fontSize="12" fontWeight="600">
        {asset.format.slice(0, 5)}
      </text>
    </svg>
  )
}

export function AssetArtwork({ asset }: { asset: Asset }) {
  const [broken, setBroken] = useState(false)
  const imageFile =
    asset.file && /^image\/(jpeg|png|webp|gif|avif)$/.test(asset.file.type) ? asset.file : undefined
  const url = useLocalUrl(imageFile)
  const src = asset.thumbnail ?? url
  return (
    <div className="dam-art" aria-hidden="true">
      {src && !broken ? (
        <img
          src={src}
          width="640"
          height="480"
          loading="lazy"
          alt=""
          onError={() => setBroken(true)}
          className="size-full"
        />
      ) : (
        <FileIcon asset={asset} />
      )}
    </div>
  )
}
