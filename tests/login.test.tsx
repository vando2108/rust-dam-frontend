import { cleanup, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import { LoginFormPanel } from '@/components/auth/login-form-panel'
import { renderRoute } from './render-route'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

async function setup() {
  const user = userEvent.setup()
  await renderRoute(<LoginFormPanel />)
  const email = await screen.findByLabelText('Email Address')
  const password = screen.getByLabelText('Password')
  const submit = screen.getByRole('button', { name: /Sign In to OxideDAM/ })
  return { user, email, password, submit }
}

it('focuses and describes the first invalid field, including after revealing the password', async () => {
  const { user, email, password, submit } = await setup()
  await user.type(email, '@')
  await user.click(submit)
  expect(document.activeElement).toBe(email)
  expect(email.getAttribute('aria-invalid')).toBe('true')
  expect(email.getAttribute('aria-describedby')).toBe(screen.getByRole('alert').id)
  await user.clear(email)
  await user.type(email, 'reader@example.org')
  await user.type(password, 'short')
  await user.click(screen.getByRole('button', { name: 'Show password' }))
  await user.click(submit)
  expect(document.activeElement).toBe(password)
  expect(screen.getByRole('alert').textContent).toContain('8 characters')
})

it('rejects invalid instance URLs and accepts a valid HTTP(S) host', async () => {
  const { user, email, password, submit } = await setup()
  await user.type(email, 'reader@example.org')
  await user.type(password, 'sample-only')
  await user.click(screen.getByRole('button', { name: 'Switch to instance login' }))
  const url = screen.getByLabelText(/Self-Hosted Instance URL/)
  for (const value of [
    'httpjunk',
    'https://',
    'https:///example.org',
    'ftp://example.org',
    'https://person:secret@example.org',
  ]) {
    await user.clear(url)
    await user.type(url, value)
    await user.click(submit)
    expect(document.activeElement).toBe(url)
    expect(screen.getByRole('alert').textContent).toMatch(/URL/)
  }
  await user.clear(url)
  await user.type(url, 'http://localhost:8080')
  await user.click(submit)
  expect(screen.getByRole('status').textContent).toContain('localhost:8080')
  await user.click(screen.getByRole('button', { name: 'Switch to Cloud login' }))
  expect(screen.queryByRole('status')).toBeNull()
})

it('never sends credentials or carries a result into a different mode', async () => {
  const { user, email, password, submit } = await setup()
  const request = vi
    .spyOn(globalThis, 'fetch')
    .mockRejectedValue(new Error('Unexpected network request'))
  await user.type(email, 'reader@example.org')
  await user.type(password, 'sample-only')
  await user.click(submit)
  expect(screen.getByRole('status').textContent).toMatch(/demo/i)
  await user.click(screen.getByRole('button', { name: 'Create an account' }))
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Create your workspace')
  expect(screen.queryByRole('status')).toBeNull()
  const newPassword = screen.getByLabelText<HTMLInputElement>('Password')
  expect(newPassword.type).toBe('password')
  expect(newPassword.value).toBe('')
  await user.type(screen.getByLabelText('Email Address'), 'new@example.org')
  await user.type(newPassword, 'sample-only')
  await user.click(screen.getByRole('button', { name: 'Create OxideDAM Account' }))
  expect(screen.getByRole('status').textContent).toContain('No account was created')
  expect(request).not.toHaveBeenCalled()
})

it('explains that reset is simulated and clears old notices on edit', async () => {
  const { user, email } = await setup()
  await user.click(screen.getByRole('button', { name: 'Forgot password?' }))
  expect(screen.getByRole('status').textContent).toContain('No email was sent')
  await user.type(email, 'a')
  expect(screen.queryByRole('status')).toBeNull()
})
