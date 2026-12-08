// Account roles. Safe to import from client and server code.
export const ROLES = ['staff', 'eagle'] as const
/** 'staff' = faculty and programme team, 'eagle' = programme participant */
export type Role = (typeof ROLES)[number]

export const PORTAL_FOR: Record<Role, '/staff-portal' | '/eagle-portal'> = {
  staff: '/staff-portal',
  eagle: '/eagle-portal',
}

export const LOGIN_FOR: Record<Role, '/staff-login' | '/eagle-login'> = {
  staff: '/staff-login',
  eagle: '/eagle-login',
}
