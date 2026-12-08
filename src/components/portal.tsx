import { createContext, useContext, useState, type ComponentProps } from 'react'

/* Staff and EAGLE portal previews: a side tab list that switches panels. */

const PortalContext = createContext<{ selected: string; setSelected: (id: string) => void }>({
  selected: '',
  setSelected: () => {},
})

export function Portal({ initial, ...props }: ComponentProps<'div'> & { initial: string }) {
  const [selected, setSelected] = useState(initial)
  return (
    <PortalContext.Provider value={{ selected, setSelected }}>
      <div {...props} />
    </PortalContext.Provider>
  )
}

export function PortalTab({ panel, ...props }: ComponentProps<'button'> & { panel: string }) {
  const { selected, setSelected } = useContext(PortalContext)
  return (
    <button
      {...props}
      role="tab"
      aria-selected={selected === panel}
      aria-controls={panel}
      onClick={() => setSelected(panel)}
    />
  )
}

export function PortalPanel({ id, ...props }: ComponentProps<'div'> & { id: string }) {
  const { selected } = useContext(PortalContext)
  return <div {...props} id={id} role="tabpanel" hidden={selected !== id} />
}
