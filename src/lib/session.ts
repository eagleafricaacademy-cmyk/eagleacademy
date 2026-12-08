import { redirect } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'
import { auth } from '#/lib/auth'
import { LOGIN_FOR, PORTAL_FOR, type Role } from '#/lib/roles'

export type SessionUser = { id: string; name: string; email: string; role: Role }

/** The signed-in user, or null. Runs on the server. */
export const getSessionUser = createServerFn({ method: 'GET' }).handler(async (): Promise<SessionUser | null> => {
  const session = await auth.api.getSession({ headers: getRequestHeaders() })
  if (!session) return null
  const { id, name, email, role } = session.user
  return { id, name, email, role: role as Role }
})

/** beforeLoad for a portal: only its own role gets in; others go to their login or portal. */
export async function requireRole(role: Role) {
  const user = await getSessionUser()
  if (!user) throw redirect({ to: LOGIN_FOR[role] })
  if (user.role !== role) throw redirect({ to: PORTAL_FOR[user.role] ?? '/' })
  return { user }
}

/** beforeLoad for a login page: someone already signed in with this role goes straight to the portal. */
export async function skipLoginIfSignedIn(role: Role) {
  const user = await getSessionUser()
  if (user?.role === role) throw redirect({ to: PORTAL_FOR[role] })
}
