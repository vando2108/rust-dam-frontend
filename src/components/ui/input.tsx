import type { InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'flex h-10 w-full rounded-lg border border-line-subtle bg-surface-elevated px-3 text-base sm:text-sm text-content-primary placeholder:text-content-muted transition-colors focus-visible:border-oxide aria-invalid:border-status-error disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}
