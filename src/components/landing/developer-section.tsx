import { Code2, Terminal } from 'lucide-react'
import { API_SNIPPET, CLI_SNIPPET } from '@/components/landing/landing-data'
import { Badge } from '@/components/ui/badge'
import { CopyButton } from '@/components/ui/copy-button'

const examples = [
  { title: 'Terminal / CLI', icon: Terminal, text: CLI_SNIPPET },
  { title: 'REST API', icon: Code2, text: API_SNIPPET },
]

export function DeveloperSection() {
  return (
    <section id="api" className="border-t border-line-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="oxide" size="sm" className="mb-4 font-mono uppercase">
            Developer examples
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight text-content-primary sm:text-3xl">
            CLI and API examples
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-content-secondary sm:text-base">
            See how an ingestion workflow could look. These examples use sample data and don’t
            connect to a live server.
          </p>
        </div>
        <div className="mt-12 grid items-start gap-6 lg:grid-cols-2">
          {examples.map(({ title, icon: Icon, text }) => (
            <article
              key={title}
              className="min-w-0 overflow-hidden rounded-2xl border border-line-subtle bg-surface-card"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-subtle bg-surface-chrome px-4 py-3">
                <h3 className="flex items-center gap-2 text-xs font-medium text-content-secondary">
                  <Icon className="h-4 w-4 text-oxide" />
                  {title}
                </h3>
                <CopyButton label={title} text={text} />
              </div>
              <pre className="whitespace-pre-wrap wrap-anywhere bg-surface-code p-5 font-mono text-xs leading-6 text-content-primary sm:text-[13px]">
                <code>{text}</code>
              </pre>
              {text === CLI_SNIPPET && (
                <div className="space-y-3 border-t border-line-subtle p-5 text-sm leading-relaxed text-content-secondary">
                  <h4 className="font-semibold text-content-primary">
                    Initialize an asset library
                  </h4>
                  <p>
                    Use <code className="text-oxide">--storage</code> to choose the destination
                    bucket and <code className="text-oxide">--dedup</code> to select the hashing
                    algorithm.
                  </p>
                  <p>
                    Replace <code className="text-oxide">s3://assets</code> with your own bucket
                    when configuring an instance.
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
