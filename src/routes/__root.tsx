import {
  HeadContent,
  Navigate,
  Outlet,
  Scripts,
  createRootRoute,
  useNavigate,
} from '@tanstack/react-router'
import { useEffect, type ReactNode } from 'react'
import { SiteBottom } from '#/components/chrome/SiteFooter'
import { SiteTop } from '#/components/chrome/SiteChrome'
import { MenuProvider, useCurrentPage } from '#/components/layout'
import { PAGES } from '#/lib/pages'
import { revalidateOnEdit } from '#/lib/validate'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'EAGLE Academy' },
      {
        name: 'description',
        content:
          'EAGLE, the Executive Academy for Governance & Leadership Excellence. A twelve-month, governance-led programme for founder-led African firms.',
      },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600&family=EB+Garamond:wght@400;500&family=Roboto:wght@400;500&display=swap',
      },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
  // the original site sent unknown pages to the home page
  notFoundComponent: () => <Navigate to="/" replace />,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function RootLayout() {
  const page = useCurrentPage()
  const navigate = useNavigate()

  // Links to the old single-file site (index.html#programme) still land on the right page.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    const target = PAGES.find((p) => p.id === id)
    if (window.location.pathname === '/' && target) navigate({ to: target.path, replace: true })
  }, [navigate])

  // Programme pages (and the application form) show the mobile Apply bar.
  useEffect(() => {
    document.body.classList.toggle('prog', page?.group === 'programme' || page?.id === 'apply')
  }, [page])

  // Respect reduced motion for the animated SVG scenes.
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.querySelectorAll<SVGSVGElement>('svg.scene').forEach((svg) => svg.pauseAnimations?.())
  }, [page])

  // Clear a field's error as soon as the user fixes it.
  useEffect(() => {
    document.addEventListener('input', revalidateOnEdit)
    document.addEventListener('change', revalidateOnEdit)
    return () => {
      document.removeEventListener('input', revalidateOnEdit)
      document.removeEventListener('change', revalidateOnEdit)
    }
  }, [])

  return (
    <MenuProvider>
      <SiteTop />
      <main id="main">
        <Outlet />
      </main>
      <SiteBottom />
    </MenuProvider>
  )
}
