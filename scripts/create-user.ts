// Creates a staff or EAGLE (participant) account. Public sign-up is turned off.
//   npm run create-user -- --role staff --email name@example.com --name "Full Name" --password "…"
// Run it again with an existing email to change that account's password and role.
import { parseArgs } from 'node:util'
import { eq } from 'drizzle-orm'
import { db } from '../src/db'
import { user } from '../src/db/schema'
import { auth } from '../src/lib/auth'
import { ROLES, type Role } from '../src/lib/roles'

const { values } = parseArgs({
  options: {
    role: { type: 'string' },
    email: { type: 'string' },
    name: { type: 'string' },
    password: { type: 'string' },
  },
})
const role = values.role as Role
const email = values.email?.trim().toLowerCase()
if (!ROLES.includes(role) || !email || !values.password || values.password.length < 8) {
  console.error('Usage: npm run create-user -- --role staff|eagle --email EMAIL --name "NAME" --password PASSWORD (8+ chars)')
  process.exit(1)
}

const ctx = await auth.$context
const hash = await ctx.password.hash(values.password)
const existing = await ctx.internalAdapter.findUserByEmail(email)

if (existing) {
  await db.update(user).set({ role, ...(values.name ? { name: values.name } : {}) }).where(eq(user.id, existing.user.id))
  await ctx.internalAdapter.updatePassword(existing.user.id, hash)
  console.log(`Updated ${email} (${role})`)
} else {
  const created = await ctx.internalAdapter.createUser({ email, name: values.name || email, emailVerified: true, role }, { method: "admin" })
  await ctx.internalAdapter.linkAccount({ userId: created.id, providerId: 'credential', accountId: created.id, password: hash })
  console.log(`Created ${email} (${role})`)
}
await db.$client.end()
