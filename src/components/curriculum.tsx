import { createContext, useContext, useState, type ComponentProps, type ReactNode } from 'react'

/* Curriculum page: four phase cards that open the matching accordion panel below them. */

type PhaseState = {
  open: ReadonlySet<string>
  pressed: string | null
  select: (id: string) => void
  toggled: (id: string, isOpen: boolean) => void
}

const PhaseContext = createContext<PhaseState | null>(null)

function usePhases() {
  const ctx = useContext(PhaseContext)
  if (!ctx) throw new Error('Phase components must be inside <PhaseProvider>')
  return ctx
}

export function PhaseProvider({ initial, children }: { initial: string; children: ReactNode }) {
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set([initial]))
  const [pressed, setPressed] = useState<string | null>(initial)

  const select = (id: string) => {
    setOpen(new Set([id]))
    setPressed(id)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // wait for the panel to open before scrolling to it
    requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }),
    )
  }

  const toggled = (id: string, isOpen: boolean) => {
    setOpen((prev) => {
      if (prev.has(id) === isOpen) return prev
      const next = new Set(prev)
      if (isOpen) next.add(id)
      else next.delete(id)
      return next
    })
    if (isOpen) setPressed(id)
  }

  return <PhaseContext.Provider value={{ open, pressed, select, toggled }}>{children}</PhaseContext.Provider>
}

export function PhaseCard({ phase, ...props }: ComponentProps<'button'> & { phase: string }) {
  const { pressed, select } = usePhases()
  return <button {...props} aria-pressed={pressed === phase} onClick={() => select(phase)} />
}

export function PhaseDetails({ id, ...props }: ComponentProps<'details'> & { id: string }) {
  const { open, toggled } = usePhases()
  return (
    <details {...props} id={id} open={open.has(id)} onToggle={(e) => toggled(id, e.currentTarget.open)} />
  )
}
