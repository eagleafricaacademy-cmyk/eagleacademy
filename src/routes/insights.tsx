import { createFileRoute } from '@tanstack/react-router'
import { InsightsArticles } from '#/components/content'
import { NewsletterForm } from '#/components/forms'

export const Route = createFileRoute('/insights')({
  head: () => ({ meta: [{ title: "Insights · EAGLE Academy" }] }),
  component: InsightsPage,
})

function InsightsPage() {
  return (
    <section data-page="insights">
      <div className="section">
        <div className="wrap">
          <div className="head">
            <svg className="scene" viewBox="0 0 400 250" aria-hidden="true">
              <path className="ln" d="M110 14 L266 14 L292 40 L292 236 L110 236 Z M266 14 L266 40 L292 40" />
              <path className="ln" d="M130 44 L230 44" strokeWidth="3" />
              <path className="ln sc-write" d="M130 78 L272 78" />
              <path className="ln sc-write w2" d="M130 100 L262 100" />
              <path className="ln sc-write w3" d="M130 122 L272 122" />
              <path className="ln sc-write w4" d="M130 144 L240 144" />
              <rect className="ln" x="130" y="164" width="60" height="50" />
              <path className="acc sc-write w5" d="M136 206 L150 192 L162 198 L184 172" />
              <path className="ln sc-write w6" d="M202 172 L272 172 M202 192 L262 192 M202 212 L268 212" />
              <path className="ln" d="M312 150 L344 70 L354 74 L322 154 Z M312 150 L310 164 L322 154" />
            </svg>
            <h1>Articles from our faculty</h1>
            <p className="lede">
              Short pieces from EAGLE faculty on boards, reporting, capital and succession in African founder-led firms. The first articles publish ahead of cohort one.
            </p>
          </div>
          <InsightsArticles />
        </div>
      </div>
      <div className="section bg-paper">
        <div className="wrap band">
          <div className="stack">
            <h2>Get our monthly newsletter</h2>
            <p className="lede">Get new articles by email when they publish.</p>
          </div>
          <NewsletterForm className="news" style={{ maxWidth: "420px", width: "100%" }} noValidate>
            <label htmlFor="insEmail" className="sr" style={{ position: "absolute", left: "-9999px" }}>Email</label>
            <input id="insEmail" type="email" placeholder="Your email" required />
            <button className="btn" type="submit">Join</button>
          </NewsletterForm>
        </div>
      </div>
    </section>
  )
}
