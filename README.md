# EAGLE Academy (TanStack Start)

React / TanStack Start version of the static `../index.html` site. Content, styling, images and
behaviour are carried over one-to-one; each former `#page` is now its own route.

## Run

```bash
npm install
cp .env.example .env   # then fill in DATABASE_URL and BETTER_AUTH_SECRET
npm run db:migrate     # create the auth tables (only needed once per database)
npm run dev            # http://localhost:3000
npm run build          # production build in dist/
```

## Staff and EAGLE logins

Sign-in uses [Better Auth](https://www.better-auth.com) with email and password, stored in Postgres
(Neon) through Drizzle. Every account has a role: `staff` (faculty and programme team) or `eagle`
(programme participant). `/staff-portal` only admits staff and `/eagle-portal` only admits EAGLEs;
anyone else is sent to the right login page.

There is no public sign-up. Create accounts (or reset a password / change a role) with:

```bash
npm run create-user -- --role staff --email name@example.com --name "Full Name" --password "at-least-8-chars"
npm run create-user -- --role eagle --email founder@example.com --name "Founder Name" --password "…"
```

After changing `src/db/schema.ts`, run `npm run db:generate` then `npm run db:migrate`.

## Layout

| Path | What it holds |
| --- | --- |
| `src/routes/__root.tsx` | HTML shell, fonts, page-wide effects, header + footer around every page |
| `src/routes/*.tsx` | One file per page (`index.tsx` is the home page, `programme.tsx` is `/programme`, …) |
| `src/components/chrome/` | Header, mobile menu, footer, mobile Apply bar, programme tab bar markup |
| `src/components/layout.tsx` | Nav highlighting, menu state, compacting header, programme tabs |
| `src/components/forms.tsx` | Newsletter, contact/prospectus, preview logins, contact topic, copy buttons |
| `src/components/content.tsx` | FAQ and Insights data, background video on About |
| `src/components/curriculum.tsx` | Phase cards + accordion on Curriculum |
| `src/components/portal.tsx` | Tabs in the staff / EAGLE portal previews |
| `src/components/apply.tsx` | Six-step application form (draft kept in localStorage) |
| `src/lib/validate.ts` | Shared form validation |
| `src/lib/pages.ts` | Page list and nav groups |
| `src/lib/auth.ts`, `src/lib/session.ts` | Better Auth setup and the portal guards (server) |
| `src/lib/auth-client.ts`, `src/lib/roles.ts` | Browser sign-in client and the role list |
| `src/db/` | Drizzle schema and Postgres connection; migrations live in `drizzle/` |
| `scripts/create-user.ts` | Creates staff / EAGLE accounts |
| `src/styles.css` | The original stylesheet, unchanged |
| `public/` | Images (extracted from the inline base64 data) and `eagle-walk.mp4` |

## Routes

`/`, `/programme`, `/curriculum`, `/programme-faculty`, `/admissions`, `/fees`, `/faq`, `/faculty`,
`/courses`, `/advisory`, `/insights`, `/about`, `/partner`, `/contact`, `/prospectus`, `/apply`,
`/staff-login`, `/eagle-login`, `/staff-portal`, `/eagle-portal`.

Old links such as `/#programme` redirect to `/programme`; unknown paths go to the home page, as before.
`/contact?topic=Advisory` preselects the enquiry topic (used by the "Enquire" links).

Apart from the logins, forms are still preview-only, as in the original: they validate and show their confirmation but send nothing.
