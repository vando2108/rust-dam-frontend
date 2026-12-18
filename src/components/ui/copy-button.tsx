import { Check, Copy, TriangleAlert } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type Feedback = 'Copy' | 'Copying…' | 'Copied' | 'Copy failed'

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [feedback, setFeedback] = useState<Feedback>('Copy')

  useEffect(() => {
    if (feedback !== 'Copied' && feedback !== 'Copy failed') return
    const timer = window.setTimeout(() => setFeedback('Copy'), 2500)
    return () => window.clearTimeout(timer)
  }, [feedback])

  async function copy() {
    setFeedback('Copying…')
    try {
      await navigator.clipboard.writeText(text)
      setFeedback('Copied')
    } catch {
      setFeedback('Copy failed')
    }
  }

  const Icon = feedback === 'Copied' ? Check : feedback === 'Copy failed' ? TriangleAlert : Copy
  return (
    <button
      type="button"
      onClick={copy}
      disabled={feedback === 'Copying…'}
      aria-label={`Copy ${label}`}
      className={cn(
        'inline-flex min-h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-line-subtle bg-surface-card px-2 font-mono text-[11px] font-medium normal-case tracking-normal text-content-secondary transition-colors hover:text-content-primary',
        feedback === 'Copied' && 'text-status-success',
        feedback === 'Copy failed' && 'text-status-error',
      )}
    >
      <Icon aria-hidden="true" className="h-3 w-3" />
      <span aria-live="polite">{feedback}</span>
    </button>
  )
}
