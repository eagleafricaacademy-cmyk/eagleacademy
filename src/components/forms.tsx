import { useNavigate, useSearch } from '@tanstack/react-router'
import {
  cloneElement,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type FormEvent,
  type ReactElement,
} from 'react'
import { isEmail, validate } from '#/lib/validate'

/* The site is a preview build: forms validate and show their confirmation, but nothing is sent. */

/** Single-field email sign-up (footer and Insights page). */
export function NewsletterForm({ children, ...props }: ComponentProps<'form'>) {
  const [done, setDone] = useState(false)
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const input = e.currentTarget.querySelector('input')
    if (!input) return
    if (!isEmail(input.value)) {
      input.focus()
      input.style.borderColor = '#B3261E'
      return
    }
    setDone(true)
  }
  return (
    <form {...props} onSubmit={onSubmit}>
      {done ? (
        <p style={{ fontWeight: 600 }}>
          You are on the list. The next faculty note arrives at the start of the month.
        </p>
      ) : (
        children
      )}
    </form>
  )
}

type SuccessProps = { success: ReactElement<ComponentProps<'div'>> }

/** Shows `success` in place of a form once it is focused and revealed. */
export function useSuccessPanel(success: SuccessProps['success'], done: boolean) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (done) ref.current?.focus()
  }, [done])
  return cloneElement(success, { ref, hidden: !done, tabIndex: -1 } as ComponentProps<'div'>)
}

/** A validated form that swaps to a confirmation panel (contact, prospectus). */
export function SimpleForm({ success, ...props }: ComponentProps<'form'> & SuccessProps) {
  const [done, setDone] = useState(false)
  const panel = useSuccessPanel(success, done)
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (validate(e.currentTarget)) setDone(true)
  }
  return (
    <>
      <form {...props} hidden={done} onSubmit={onSubmit} />
      {panel}
    </>
  )
}

/** Preview sign-in: validates, clears the fields and opens the portal preview. Nothing is stored or sent. */
export function LoginForm({ to, ...props }: ComponentProps<'form'> & { to: '/staff-portal' | '/eagle-portal' }) {
  const navigate = useNavigate()
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!validate(form)) return
    form.querySelectorAll('input').forEach((i) => (i.value = ''))
    navigate({ to })
  }
  return <form {...props} onSubmit={onSubmit} />
}

/** Contact topic picker, preselected from `?topic=` (set by "Enquire" links on other pages). */
export function TopicSelect(props: ComponentProps<'select'>) {
  const { topic } = useSearch({ strict: false }) as { topic?: string }
  const ref = useRef<HTMLSelectElement>(null)
  useEffect(() => {
    const select = ref.current
    if (!select || !topic) return
    for (const o of Array.from(select.options)) {
      if (o.text.indexOf(topic) === 0) select.value = o.value || o.text
    }
  }, [topic])
  return <select {...props} ref={ref} />
}

export function CopyButton({ text, ...props }: ComponentProps<'button'> & { text: string }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 1600)
    return () => clearTimeout(t)
  }, [copied])
  function selectText(button: HTMLButtonElement) {
    const node = button.parentNode?.firstChild
    if (!node) return
    const range = document.createRange()
    range.selectNodeContents(node)
    const sel = getSelection()
    sel?.removeAllRanges()
    sel?.addRange(range)
  }
  return (
    <button
      {...props}
      type="button"
      onClick={(e) => {
        const button = e.currentTarget
        navigator.clipboard?.writeText(text).then(() => setCopied(true), () => selectText(button)) ??
          selectText(button)
      }}
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}
