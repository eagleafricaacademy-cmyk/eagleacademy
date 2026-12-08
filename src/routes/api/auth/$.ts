import { createFileRoute } from '@tanstack/react-router'
import { auth } from '#/lib/auth'

// Better Auth's endpoints (sign-in, sign-out, session…) under /api/auth/*
export const Route = createFileRoute('/api/auth/$')({
  server: {
    handlers: {
      GET: ({ request }) => auth.handler(request),
      POST: ({ request }) => auth.handler(request),
    },
  },
})
