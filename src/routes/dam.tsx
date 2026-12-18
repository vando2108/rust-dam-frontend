import { createFileRoute } from '@tanstack/react-router'
import { Workspace } from '@/components/dam/workspace'

export const Route = createFileRoute('/dam')({
  component: Workspace,
})
