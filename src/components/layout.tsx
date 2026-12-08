import { Link, useRouterState } from '@tanstack/react-router'
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react'
import { ProgrammeTabsMarkup } from '#/components/chrome/ProgrammeTabsMarkup'
import { pageForPath } from '#/lib/pages'

export function usePathname() {
  return useRouterState({ select: (s) => s.location.pathname })
}

export function useCurrentPage() {
  return pageForPath(usePathname())
}

/* ---------- main navigation ---------- */

type NavLinkProps = ComponentProps<typeof Link> & { group: string }

/** A header link that stays highlighted for every page in its group (e.g. all programme pages). */
export function NavLink({ group, ...props }: NavLinkProps) {
  const page = useCurrentPage()
  return <Link {...props} aria-current={page?.group === group ? 'page' : undefined} />
}

/* ---------- mobile menu ---------- */

const MenuContext = createContext<{ open: boolean; setOpen: (open: boolean) => void }>({
  open: false,
  setOpen: () => {},
})

export function MenuProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // close on navigation
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return <MenuContext.Provider value={{ open, setOpen }}>{children}</MenuContext.Provider>
}

export function MenuButton(props: ComponentProps<'button'>) {
  const { open, setOpen } = useContext(MenuContext)
  return <button {...props} aria-expanded={open} onClick={() => setOpen(true)} />
}

export function MenuClose(props: ComponentProps<'button'>) {
  const { open, setOpen } = useContext(MenuContext)
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (open) ref.current?.focus()
  }, [open])
  return <button {...props} ref={ref} onClick={() => setOpen(false)} />
}

export function MobileMenu(props: ComponentProps<'div'>) {
  const { open } = useContext(MenuContext)
  return <div {...props} hidden={!open} />
}

/* ---------- header ---------- */

/** The site header: compacts after scrolling and publishes its height as --headh for sticky elements. */
export function SiteHeader(props: ComponentProps<'header'>) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const h = ref.current
    if (!h) return
    let timer: ReturnType<typeof setTimeout> | undefined
    const setH = () => document.documentElement.style.setProperty('--headh', h.offsetHeight + 'px')
    const onScroll = () => {
      const compact = window.scrollY > 40
      if (compact !== h.classList.contains('compact')) {
        h.classList.toggle('compact', compact)
        clearTimeout(timer)
        timer = setTimeout(setH, 260)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', setH)
    setH()
    onScroll()
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', setH)
    }
  }, [])
  return <header {...props} ref={ref} />
}

/** Sticky "Connect / Apply" bar on small screens. Hidden on the application form itself. */
export function MobileBar(props: ComponentProps<'div'>) {
  const page = useCurrentPage()
  return <div {...props} style={page?.id === 'apply' ? { display: 'none' } : undefined} />
}

/* ---------- programme tab bar ---------- */

/** Tab bar shown at the top of every EAGLE Africa Track page. */
export function ProgrammeTabs() {
  const ref = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  useEffect(() => {
    // keep the current tab in view on narrow screens
    const scroller = ref.current?.querySelector<HTMLElement>('.tabs-scroll')
    const active = scroller?.querySelector<HTMLElement>('a[aria-current="page"]')
    if (scroller && active) {
      scroller.scrollLeft = active.offsetLeft - (scroller.clientWidth - active.clientWidth) / 2
    }
  }, [pathname])
  return (
    <div className="tabs-slot" ref={ref}>
      <ProgrammeTabsMarkup />
    </div>
  )
}
