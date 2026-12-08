# EAGLE Academy (TanStack Start)

React / TanStack Start version of the static `../index.html` site. Content, styling, images and
behaviour are carried over one-to-one; each former `#page` is now its own route.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in dist/
```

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
| `src/styles.css` | The original stylesheet, unchanged |
| `public/` | Images (extracted from the inline base64 data) and `eagle-walk.mp4` |

## Routes

`/`, `/programme`, `/curriculum`, `/programme-faculty`, `/admissions`, `/fees`, `/faq`, `/faculty`,
`/courses`, `/advisory`, `/insights`, `/about`, `/partner`, `/contact`, `/prospectus`, `/apply`,
`/staff-login`, `/eagle-login`, `/staff-portal`, `/eagle-portal`.

Old links such as `/#programme` redirect to `/programme`; unknown paths go to the home page, as before.
`/contact?topic=Advisory` preselects the enquiry topic (used by the "Enquire" links).

As in the original preview build, forms validate and show their confirmation but send nothing.
