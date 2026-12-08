import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { tanstackStartCookies } from 'better-auth/tanstack-start'
import { db } from '#/db'
import * as schema from '#/db/schema'

export { ROLES, type Role } from '#/lib/roles'

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: 'pg', schema }),
  emailAndPassword: {
    enabled: true,
    // Accounts are created by the programme team (npm run create-user), not by visitors.
    disableSignUp: true,
  },
  user: {
    additionalFields: {
      // 'staff' = faculty and programme team, 'eagle' = programme participant
      role: { type: 'string', required: true, defaultValue: 'eagle', input: false },
    },
  },
  plugins: [tanstackStartCookies()], // must stay last
})
