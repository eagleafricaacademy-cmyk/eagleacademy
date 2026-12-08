import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/advisory')({
  head: () => ({ meta: [{ title: "Advisory · EAGLE Academy" }] }),
  component: AdvisoryPage,
})

function AdvisoryPage() {
  return (
    <section data-page="advisory">
      <div className="section">
        <div className="wrap">
          <div className="head">
            <svg className="scene" viewBox="0 0 400 250" aria-hidden="true">
              <path className="ln" d="M90 168 L310 168 M110 168 L110 226 M290 168 L290 226" />
              <rect className="ln" x="176" y="120" width="52" height="40" rx="2" />
              <path className="ln" d="M168 166 L236 166" />
              <path className="acc sc-draw" d="M182 150 L194 140 L204 144 L222 128" />
              <g className="sc-nod">
                <circle className="ln" cx="112" cy="96" r="11" />
                <path className="ln" d="M98 112 Q112 106 126 112 L130 166 L94 166 Z" />
              </g>
              <g className="sc-armL" style={{ transformOrigin: "126px 122px" }}><path className="ln" d="M126 122 L168 138" /></g>
              <path className="ln" d="M100 166 L96 226 M124 166 L128 196 L150 196 L150 226" />
              <g className="sc-nod d3">
                <circle className="ln" cx="288" cy="96" r="11" />
                <path className="ln" d="M274 112 Q288 106 302 112 L306 166 L270 166 Z" />
              </g>
              <path className="ln" d="M274 122 L238 146 M276 166 L272 196 L250 196 L250 226 M300 166 L304 226" />
              <g className="sc-bubble">
                <rect className="ln" x="60" y="30" width="96" height="42" rx="10" />
                <path className="ln" d="M96 72 L104 84 L110 72 M74 46 L140 46 M74 58 L124 58" />
              </g>
              <g className="sc-bubble r">
                <rect className="ln" x="244" y="30" width="96" height="42" rx="10" />
                <path className="ln" d="M290 72 L296 84 L304 72 M258 46 L324 46 M258 58 L306 58" />
              </g>
            </svg>
            <h1>Hands-on support for your firm</h1>
            <p className="lede">
              Firms often need hands-on support to put in place what they design. EAGLE Advisory provides it, drawing on our faculty's experience in banking, private equity and more than 500 research and consulting assignments.
            </p>
          </div>
          <div className="grid g3">
            <div className="card"><h3>Governance &amp; board set-up</h3><p>Charters, board recruitment and committee design.</p></div>
            <div className="card"><h3>Financial reporting &amp; controls</h3><p>Management accounts, dashboards and systems.</p></div>
            <div className="card"><h3>Strategy &amp; growth advisory</h3><p>Market entry, scaling and operating models.</p></div>
            <div className="card">
              <h3>Market research &amp; feasibility</h3>
              <p>Evidence for decisions, drawn from more than 500 prior research engagements.</p>
            </div>
            <div className="card"><h3>Valuation &amp; capital raising</h3><p>Deal readiness, valuation and investor support.</p></div>
            <div className="card"><h3>Succession &amp; organisation design</h3><p>Delegation, structure and continuity planning.</p></div>
          </div>
        </div>
      </div>
      <div className="section bg-paper">
        <div className="wrap">
          <div className="head"><h2>A senior partner leads your project from start to finish</h2></div>
          <ol className="steps" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
            <li><strong>Scoping call</strong><p>We agree the question and what a good answer looks like.</p></li>
            <li><strong>Written proposal</strong><p>A fixed scope, timetable and fee.</p></li>
            <li><strong>Delivery</strong><p>Led by a named partner, working with your team.</p></li>
            <li><strong>Handover</strong><p>Your team can run what we built.</p></li>
          </ol>
          <p className="muted mt" style={{ maxWidth: "70ch" }}>
            Our partners have worked with organisations including MTN, Diageo, Olam, Samsung C&amp;T, CBG, Kasapreko and Access Bank.
          </p>
        </div>
      </div>
      <div className="section bg-ink" style={{ paddingBlock: "64px" }}>
        <div className="wrap band">
          <div className="stack">
            <h2>Talk to us about your firm</h2>
            <p className="lede">Tell us what you are working on. We reply within two working days.</p>
          </div>
          <Link to="/contact" search={{ topic: "Advisory" }} className="btn light">Book a consultation</Link>
        </div>
      </div>
    </section>
  )
}
