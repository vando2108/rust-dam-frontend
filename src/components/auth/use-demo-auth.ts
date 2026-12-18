import { type SubmitEvent, useId, useState } from 'react'

export type AuthMode = 'signin' | 'signup'
type Field = 'instance' | 'email' | 'password'
type Feedback =
  { kind: 'error'; field: Field; message: string } | { kind: 'info' | 'success'; message: string }

function parseInstance(value: string) {
  if (!/^https?:\/\/[^/\\?#\s]/i.test(value)) return null
  try {
    const url = new URL(value)
    return url.hostname && !url.username && !url.password ? url : null
  } catch {
    return null
  }
}

export function useDemoAuth(mode: AuthMode) {
  const id = useId()
  const [selfHosted, setSelfHosted] = useState(false)
  const [feedback, setFeedback] = useState<Feedback | null>(null)

  function field(name: Field) {
    const invalid = feedback?.kind === 'error' && feedback.field === name
    return {
      name,
      id: `${id}-${name}`,
      required: true,
      'aria-invalid': invalid || undefined,
      'aria-describedby': invalid ? `${id}-error` : undefined,
    }
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = event.currentTarget.elements
    const instance = fields.namedItem('instance')
    const email = fields.namedItem('email')
    const password = fields.namedItem('password')

    function reject(field: Field, input: HTMLInputElement, message: string) {
      setFeedback({ kind: 'error', field, message })
      input.focus()
    }

    let target = 'OxideDAM Cloud'
    if (instance instanceof HTMLInputElement) {
      const url = parseInstance(instance.value.trim())
      if (!instance.validity.valid || !url) {
        return reject(
          'instance',
          instance,
          'Enter an HTTP or HTTPS instance URL without credentials.',
        )
      }
      target = url.origin
    }

    if (!(email instanceof HTMLInputElement) || !(password instanceof HTMLInputElement)) return
    if (!email.validity.valid) {
      return reject('email', email, 'Enter a valid email address, such as demo@example.org.')
    }
    if (password.value.length < 8) {
      return reject('password', password, 'Use a sample password with at least 8 characters.')
    }

    // No credentials, requests or sessions are retained by this local preview.
    setFeedback({
      kind: 'success',
      message:
        mode === 'signin'
          ? `Demo sign-in for ${email.value} at ${target}. No session was created.`
          : `Demo registration for ${email.value} at ${target}. No account was created.`,
    })
  }

  return {
    field,
    submit,
    selfHosted,
    feedback,
    errorId: `${id}-error`,
    clearFeedback: () => setFeedback(null),
    toggleHosting: () => {
      setFeedback(null)
      setSelfHosted((previous) => !previous)
    },
    showResetInfo: () =>
      setFeedback({
        kind: 'info',
        message: 'Password reset is unavailable in this demo. No email was sent.',
      }),
  }
}
