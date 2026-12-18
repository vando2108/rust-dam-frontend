import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        primary:
          'bg-action text-content-inverse shadow-oxide-cta hover:bg-action-hover active:translate-y-px',
        secondary:
          'border border-line-strong bg-surface-card text-content-primary hover:bg-surface-elevated',
        ghost: 'text-content-secondary hover:bg-surface-elevated hover:text-content-primary',
        outline:
          'border border-line-subtle bg-transparent text-content-primary hover:border-line-strong hover:bg-surface-elevated',
        inverse: 'bg-white text-[#11141a] hover:bg-white/90 shadow-sm',
        inverseOutline:
          'border border-white/30 bg-white/10 text-white hover:bg-white/20 backdrop-blur-xs',
      },
      size: {
        xs: 'h-7 px-2.5 text-xs',
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 text-sm',
        lg: 'h-11 px-5 text-sm font-semibold',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, type = 'button', ...props }: ButtonProps) {
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
}
