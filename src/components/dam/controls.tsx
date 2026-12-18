import { X } from 'lucide-react'
import { type ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type MenuProps = {
  label: string
  trigger: ReactNode
  children: (close: () => void) => ReactNode
  className?: string
}

export function Menu({ label, trigger, children, className }: MenuProps) {
  const [open, setOpen] = useState(false)
  const anchor = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const id = useId()

  useEffect(() => {
    if (!open) return
    const dismiss = (event: Event) => {
      if (event.target instanceof Node && !anchor.current?.contains(event.target)) setOpen(false)
    }
    function escapeKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escapeKey)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escapeKey)
    }
  }, [open])

  return (
    <div className="relative" ref={anchor}>
      <button
        type="button"
        ref={button}
        aria-label={label}
        title={label}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        className={cn('dam-control', className)}
        onClick={() => setOpen(!open)}
      >
        {trigger}
      </button>
      {open && (
        <div id={id} className="dam-menu">
          {children(() => {
            setOpen(false)
            button.current?.focus()
          })}
        </div>
      )}
    </div>
  )
}

export function Dialog({
  title,
  children,
  side,
  onClose,
}: {
  title: string
  children: ReactNode
  side?: 'left' | 'right'
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()

  // Close before React detaches the dialog so the browser restores focus to its trigger.
  useLayoutEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onCancel={onClose}
      className={cn('dam-dialog', side && `dam-drawer dam-drawer-${side}`)}
    >
      <div className="dam-dialog-heading flex items-center justify-between gap-4 px-5 py-3">
        <h2 id={id} className="truncate text-sm font-semibold">
          {title}
        </h2>
        <button type="button" aria-label="Close" className="dam-control" onClick={onClose}>
          <X size={18} />
        </button>
      </div>
      {children}
    </dialog>
  )
}
