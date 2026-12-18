import { Cpu, Fingerprint, ShieldCheck } from 'lucide-react'
import { CORE_FEATURES } from '@/components/landing/landing-data'
import { Badge } from '@/components/ui/badge'

function FeatureIcon({ id }: { id: (typeof CORE_FEATURES)[number]['id'] }) {
  switch (id) {
    case 'blake3':
      return <Fingerprint className="h-5 w-5 text-oxide" />
    case 'transcoding':
      return <Cpu className="h-5 w-5 text-oxide" />
    case 'rbac':
      return <ShieldCheck className="h-5 w-5 text-oxide" />
  }
}

export function FeaturesSection() {
  return (
    <section id="features" className="border-t border-line-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="neutral" size="sm" className="mb-4 font-mono uppercase">
            Core Architecture
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight text-content-primary sm:text-3xl">
            Engineered in Rust for Mission-Critical Pipelines
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-content-secondary sm:text-base">
            Every ingestion path, cryptographic hash, and media transform runs natively with
            predictable tail latency and memory safety.
          </p>
        </div>

        <div id="architecture" className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CORE_FEATURES.map((feature) => (
            <article
              key={feature.id}
              className="group flex flex-col justify-between rounded-2xl border border-line-subtle bg-surface-card p-6 transition-colors hover:border-oxide/45"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-oxide/25 bg-oxide-soft transition-transform group-hover:scale-105">
                  <FeatureIcon id={feature.id} />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-content-primary">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-content-secondary">
                  {feature.description}
                </p>
              </div>

              <div className="mt-6 border-t border-line-subtle pt-4 font-mono text-xs font-medium text-oxide">
                {feature.metric}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
