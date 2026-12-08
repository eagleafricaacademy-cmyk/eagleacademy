// Every page of the original site, with the nav group it highlights.
export const PAGES = [
  {
    "id": "home",
    "group": "home",
    "path": "/"
  },
  {
    "id": "programme",
    "group": "programme",
    "path": "/programme"
  },
  {
    "id": "curriculum",
    "group": "programme",
    "path": "/curriculum"
  },
  {
    "id": "programme-faculty",
    "group": "programme",
    "path": "/programme-faculty"
  },
  {
    "id": "admissions",
    "group": "programme",
    "path": "/admissions"
  },
  {
    "id": "fees",
    "group": "programme",
    "path": "/fees"
  },
  {
    "id": "faq",
    "group": "programme",
    "path": "/faq"
  },
  {
    "id": "faculty",
    "group": "faculty",
    "path": "/faculty"
  },
  {
    "id": "courses",
    "group": "courses",
    "path": "/courses"
  },
  {
    "id": "advisory",
    "group": "advisory",
    "path": "/advisory"
  },
  {
    "id": "insights",
    "group": "insights",
    "path": "/insights"
  },
  {
    "id": "about",
    "group": "about",
    "path": "/about"
  },
  {
    "id": "partner",
    "group": "partner",
    "path": "/partner"
  },
  {
    "id": "contact",
    "group": "contact",
    "path": "/contact"
  },
  {
    "id": "prospectus",
    "group": "prospectus",
    "path": "/prospectus"
  },
  {
    "id": "apply",
    "group": "apply",
    "path": "/apply"
  },
  {
    "id": "staff-login",
    "group": "staff",
    "path": "/staff-login"
  },
  {
    "id": "eagle-login",
    "group": "eagle",
    "path": "/eagle-login"
  },
  {
    "id": "staff-portal",
    "group": "staff",
    "path": "/staff-portal"
  },
  {
    "id": "eagle-portal",
    "group": "eagle",
    "path": "/eagle-portal"
  }
] as const

export type PageId = (typeof PAGES)[number]['id']

export function pageForPath(pathname: string) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return PAGES.find((p) => p.path === clean)
}
