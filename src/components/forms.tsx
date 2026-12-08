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
import { authClient } from '#/lib/auth-client'
import { LOGIN_FOR, PORTAL_FOR, type Role } from '#/lib/roles'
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

const ROLE_LABEL: Record<Role, string> = { staff: 'Staff login', eagle: 'EAGLE login' }

/** Email + password sign-in for one portal. Accounts of the other role are turned away. */
export function LoginForm({ role, children, ...props }: ComponentProps<'form'> & { role: Role }) {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setError('')
    if (!validate(form)) return
    const email = form.querySelector<HTMLInputElement>('input[type=email]')!
    const password = form.querySelector<HTMLInputElement>('input[type=password]')!
    setBusy(true)
    try {
      const { data, error } = await authClient.signIn.email({ email: email.value.trim(), password: password.value })
      password.value = ''
      if (error || !data) {
        setError(error?.status === 429 ? 'Too many attempts. Please wait a minute and try again.' : 'That email and password do not match an account.')
        return
      }
      const userRole = data.user.role as Role
      if (userRole !== role) {
        await authClient.signOut()
        setError(`This account is not for this portal. Please use the ${ROLE_LABEL[userRole] ?? 'other login'}.`)
        return
      }
      await navigate({ to: PORTAL_FOR[role] })
    } catch {
      setError('We could not reach the sign-in service. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form {...props} onSubmit={onSubmit} aria-busy={busy}>
      {error && (
        <div className="field invalid" role="alert">
          <span className="err">{error}</span>
        </div>
      )}
      {children}
    </form>
  )
}

/** Signs the user out of the portal and returns them to its login page. */
export function SignOutLink({ role, ...props }: ComponentProps<'a'> & { role: Role }) {
  const navigate = useNavigate()
  return (
    <a
      {...props}
      href={LOGIN_FOR[role]}
      onClick={async (e) => {
        e.preventDefault()
        await authClient.signOut()
        await navigate({ to: LOGIN_FOR[role] })
      }}
    />
  )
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
