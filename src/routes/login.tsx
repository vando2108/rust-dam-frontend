import { createFileRoute } from '@tanstack/react-router'
import { LoginBrandPanel } from '@/components/auth/login-brand-panel'
import { LoginFormPanel } from '@/components/auth/login-form-panel'

export const Route = createFileRoute('/login')({
  component: LoginPage,
})

function LoginPage() {
  return (
    <main className="grid min-h-screen grid-cols-1 bg-surface-page text-content-primary lg:grid-cols-2">
      <LoginBrandPanel />
      <LoginFormPanel />
    </main>
  )
}
