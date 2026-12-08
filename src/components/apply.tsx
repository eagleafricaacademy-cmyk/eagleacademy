import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type FormEvent,
  type ReactElement,
  type RefObject,
} from 'react'
import { useSuccessPanel } from '#/components/forms'
import { validate } from '#/lib/validate'

/* Six-step application form. Answers are kept as a draft in localStorage until submitted. */

const STEP_LABELS = ['About you', 'About the firm', 'Governance today', 'Your aims', 'Participation', 'Review and submit']
const N = STEP_LABELS.length
const DRAFT_KEY = 'eagle-apply-draft'

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
type ReviewRow = readonly [label: string, value: string]

type WizardState = {
  step: number
  formRef: RefObject<HTMLFormElement | null>
  twoExec: boolean
  savedNote: string
  review: ReadonlyArray<ReviewRow>
  go: (step: number) => void
}

const WizardContext = createContext<WizardState | null>(null)

function useWizard() {
  const ctx = useContext(WizardContext)
  if (!ctx) throw new Error('Apply components must be inside <ApplyWizard>')
  return ctx
}

function controls(form: HTMLFormElement) {
  return Array.from(form.querySelectorAll<Control>('input,select,textarea'))
}

function radioValue(form: HTMLFormElement, name: string) {
  return form.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)?.value ?? ''
}

function isTwoExec(form: HTMLFormElement) {
  return radioValue(form, 'pCount').indexOf('Two') === 0
}

function saveDraft(form: HTMLFormElement) {
  const data: Record<string, string | boolean> = {}
  for (const el of controls(form)) {
    if (!el.id && !el.name) continue
    if (el instanceof HTMLInputElement && el.type === 'radio') {
      if (el.checked) data[el.name] = el.value
    } else if (el instanceof HTMLInputElement && el.type === 'checkbox') data[el.id] = el.checked
    else data[el.id] = el.value
  }
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}

function loadDraft(form: HTMLFormElement) {
  try {
    const data = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null') as Record<string, unknown> | null
    if (!data) return
    for (const el of controls(form)) {
      if (el instanceof HTMLInputElement && el.type === 'radio') {
        if (data[el.name] === el.value) el.checked = true
      } else if (el instanceof HTMLInputElement && el.type === 'checkbox') el.checked = !!data[el.id]
      else if (data[el.id] != null) el.value = String(data[el.id])
    }
  } catch {
    /* ignore a corrupt draft */
  }
}

function buildReview(form: HTMLFormElement): ReviewRow[] {
  const val = (id: string) => form.querySelector<Control>(`#${id}`)?.value ?? ''
  const rad = (name: string) => radioValue(form, name)
  return [
    ['Name', val('aName')],
    ['Role', val('aRole')],
    ['Email', val('aEmail')],
    ['Phone', val('aPhone')],
    ['Firm', val('fName') + ', ' + val('fCountry')],
    ['Sector', val('fSector')],
    ['Founded', val('fYear')],
    ['Employees', val('fStaff')],
    ['Revenue (US$)', val('fRev')],
    ['Board status', rad('gBoard')],
    ['Finance lead', rad('gFin')],
    ['Audited accounts', rad('gAudit')],
    ['Participation', rad('pCount')],
    ['Second executive', val('sName') ? val('sName') + ', ' + val('sRole') : 'None'],
    ['Fee paid by', rad('pPay')],
  ]
}

export function ApplyWizard({
  success,
  children,
  ...props
}: ComponentProps<'form'> & { success: ReactElement<ComponentProps<'div'>> }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [step, setStep] = useState(1)
  const [twoExec, setTwoExec] = useState(false)
  const [savedNote, setSavedNote] = useState('')
  const [review, setReview] = useState<ReviewRow[]>([])
  const [done, setDone] = useState(false)
  const panel = useSuccessPanel(success, done)
  const saveTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const save = () => {
    if (formRef.current && saveDraft(formRef.current)) setSavedNote('Saved on this device')
  }

  useEffect(() => {
    const form = formRef.current
    if (!form) return
    loadDraft(form)
    setTwoExec(isTwoExec(form))
    return () => clearTimeout(saveTimer.current)
  }, [])

  const go = (n: number) => {
    const form = formRef.current
    if (!form) return
    if (n === N) setReview(buildReview(form))
    setStep(n)
    form.scrollIntoView({ block: 'start' })
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const last = e.currentTarget.querySelector(`[data-step="${N}"]`)
    if (!last || !validate(last)) return
    try {
      localStorage.removeItem(DRAFT_KEY)
    } catch {
      /* storage unavailable */
    }
    setDone(true)
  }

  return (
    <WizardContext.Provider value={{ step, formRef, twoExec, savedNote, review, go }}>
      <form
        {...props}
        ref={formRef}
        hidden={done}
        onSubmit={onSubmit}
        onChange={(e) => {
          setTwoExec(isTwoExec(e.currentTarget))
          save()
        }}
        onInput={() => {
          clearTimeout(saveTimer.current)
          saveTimer.current = setTimeout(save, 400)
        }}
      >
        {children}
      </form>
      {panel}
    </WizardContext.Provider>
  )
}

export function ApplyProgress({ steps, ...props }: ComponentProps<'div'> & { steps: number }) {
  const { step } = useWizard()
  return (
    <div {...props}>
      {Array.from({ length: steps }, (_, k) => (
        <i key={k} className={k < step ? 'on' : undefined} />
      ))}
    </div>
  )
}

export function ApplyStepLabel(props: ComponentProps<'p'>) {
  const { step } = useWizard()
  return <p {...props}>{`Step ${step} of ${N} · ${STEP_LABELS[step - 1]}`}</p>
}

export function ApplyStep({ step: n, ...props }: ComponentProps<'div'> & { step: number }) {
  const { step } = useWizard()
  return <div {...props} hidden={step !== n} />
}

/** The second executive's details, shown (and required) only when two executives take part. */
export function SecondExec(props: ComponentProps<'div'>) {
  const { twoExec } = useWizard()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    ref.current?.querySelectorAll('input').forEach((i) => (i.required = twoExec))
  }, [twoExec])
  return <div {...props} ref={ref} hidden={!twoExec} />
}

export function ApplyReview(props: ComponentProps<'dl'>) {
  const { review } = useWizard()
  return (
    <dl {...props}>
      {review.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function ApplyNav(props: ComponentProps<'div'>) {
  const { step, go, formRef, savedNote } = useWizard()
  const next = () => {
    const current = formRef.current?.querySelector(`[data-step="${step}"]`)
    if (!current || !validate(current)) return
    if (formRef.current) saveDraft(formRef.current)
    go(step + 1)
  }
  return (
    <div {...props}>
      <button
        className="btn ghost"
        type="button"
        id="backBtn"
        style={{ visibility: step === 1 ? 'hidden' : 'visible' }}
        onClick={() => go(step - 1)}
      >
        Back
      </button>
      <span className="saved" id="saved" aria-live="polite">
        {savedNote}
      </span>
      <button className="btn" type="button" id="nextBtn" hidden={step === N} onClick={next}>
        Continue
      </button>
      <button className="btn ember" type="submit" id="submitBtn" hidden={step !== N}>
        Submit application
      </button>
    </div>
  )
}
