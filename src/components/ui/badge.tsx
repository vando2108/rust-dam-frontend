import { cva, type VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors',
  {
    variants: {
      variant: {
        oxide: 'border-oxide/30 bg-oxide-soft text-oxide',
        neutral: 'border-line-subtle bg-surface-elevated text-content-secondary',
        success: 'border-status-success/30 bg-status-success/10 text-status-success',
        info: 'border-status-info/30 bg-status-info/10 text-status-info',
        warning: 'border-status-warning/30 bg-status-warning/10 text-status-warning',
      },
      size: {
        xs: 'px-2 py-0.5 text-[10px] leading-tight',
        sm: 'px-2.5 py-0.5 text-[11px] leading-4',
        md: 'px-3.5 py-1 text-xs leading-4',
      },
    },
    defaultVariants: {
      variant: 'neutral',
      size: 'sm',
    },
  },
)

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
}
