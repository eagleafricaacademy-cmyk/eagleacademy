import { useEffect, useRef, useState, type ComponentProps } from 'react'

/* ---------- FAQs ---------- */

export const FAQ: ReadonlyArray<readonly [question: string, answer: string]> = [
  ['How much time does the programme take?', 'Four in-person intensives, 12 monthly virtual clinics and peer group work between sessions. Admissions will give you a monthly time guide at interview.'],
  ['Can two people from my firm take part?', 'Yes. The two-executive fee of US$9,800 covers up to two executives from the same firm.'],
  ['Who should the second executive be?', 'Someone with the authority to carry reforms forward, often the finance lead or chief operating officer.'],
  ["Is my firm's information kept confidential?", 'Yes. Each cohort runs on its own with no mixing between cohorts, and all participants agree to keep what they hear in the room confidential.'],
  ['My firm is younger than five years. Can I apply?', 'Yes, by exception, if the firm is growing fast and has clear traction. We admit a small number of these firms so the peer group stays senior.'],
  ['Do you admit social enterprises?', 'Yes, where the enterprise is built to scale. Numbers are limited.'],
  ['Which sectors do you work with?', 'Priority sectors are agribusiness, technology, fintech, construction, logistics and FMCG. Firms from other sectors are welcome to apply.'],
  ['Where are the intensives held?', 'In Accra for cohort one. The programme also includes one market visit elsewhere in Africa.'],
  ['What does the fee cover?', 'The full twelve months, the one-year advisory board, the market visit programme, e-learning, professional fees and training discounts for your team.'],
  ['What is not covered?', 'Travel and accommodation for the market visit, and travel to the intensives.'],
  ['Will I receive a certificate?', 'Yes. Participants who complete the programme and deliver the phase outputs receive the EAGLE Certificate of Completion.'],
  ['What happens after the twelve months?', 'Your firm keeps its charter, roadmaps and plans. You can continue with short courses at a discount or engage EAGLE Advisory for help with implementation.'],
  ['Are funded places available?', 'A limited number may be, subject to partner funding. Applicants who reach interview stage will hear how to apply.'],
]

const SHORT_FAQ = [0, 1, 4, 8, 12].map((i) => FAQ[i])

export function FaqList({ variant, className, ...props }: ComponentProps<'div'> & { variant: 'all' | 'short' }) {
  const list = variant === 'all' ? FAQ : SHORT_FAQ
  return (
    <div {...props} className={className ? `${className} faq` : 'faq'}>
      {list.map(([q, a]) => (
        <details className="acc" key={q}>
          <summary>
            <span className="t">{q}</span>
            <span className="pm" aria-hidden="true" />
          </summary>
          <div className="acc-body">
            <p>{a}</p>
          </div>
        </details>
      ))}
    </div>
  )
}

/* ---------- Insights ---------- */

const ARTICLES = [
  ['Governance', 'Five signs your firm has outgrown its founder-led structure', 'How to tell when the way you built the firm has started to limit it.'],
  ['Governance', 'What an advisory board can do for a founder-led firm', 'Its role, its limits and how to choose the first members.'],
  ['Finance & capital', 'What lenders and investors check first in your numbers', 'The reporting basics that decide whether a conversation goes further.'],
  ['Governance', 'Writing a board charter: a practical outline', 'The sections every charter needs, with notes on each.'],
  ['Succession', 'Succession planning before you need it', 'Why the plan should start years before the handover.'],
  ['Governance', 'Decision rights: mapping who decides what', 'A simple method to stop decisions queuing behind one person.'],
] as const

const FILTERS = [
  ['all', 'All'],
  ['Governance', 'Governance'],
  ['Finance & capital', 'Finance & capital'],
  ['Succession', 'Succession'],
] as const

/** Topic filter buttons and the filtered article grid. */
export function InsightsArticles() {
  const [filter, setFilter] = useState<string>('all')
  return (
    <>
      <div className="filters" id="filters">
        {FILTERS.map(([value, label]) => (
          <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>
            {label}
          </button>
        ))}
      </div>
      <div className="grid g3" id="articles">
        {ARTICLES.filter(([topic]) => filter === 'all' || topic === filter).map(([topic, title, blurb]) => (
          <article className="art" key={title}>
            <p className="meta">{topic} · Forthcoming</p>
            <h3>{title}</h3>
            <p>{blurb}</p>
          </article>
        ))}
      </div>
    </>
  )
}

/* ---------- About page background video ---------- */

/** Muted, slowed background loop. Plays only while the tab is visible and motion is allowed. */
export function WalkVideo(props: ComponentProps<'video'>) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sync = () => {
      if (!document.hidden && !still) {
        v.playbackRate = 0.6
        v.play().catch(() => {})
      } else v.pause()
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => {
      document.removeEventListener('visibilitychange', sync)
      v.pause()
    }
  }, [])
  return <video {...props} ref={ref} muted loop playsInline preload="auto" aria-hidden="true" />
}
