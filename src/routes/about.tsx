import { createFileRoute } from '@tanstack/react-router'
import { WalkVideo } from '#/components/content'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  head: () => ({ meta: [{ title: "About · EAGLE Academy" }] }),
  component: AboutPage,
})

function AboutPage() {
  return (
    <section data-page="about">
      <div className="section walk-hero">
        <WalkVideo src="/eagle-walk.mp4" className="walk-video" id="walkVideo" />
        <div className="wrap">
          <div className="head"><h1>Why Africa Needs a New Generation of EAGLEs</h1></div>
          <div className="grid g3">
            <div className="stack">
              <h3>The gap</h3>
              <p className="muted">
                African firms often scale commercially before they institutionalise. Revenue grows ahead of reporting discipline and leadership systems. Authority stays with the founder, boards stay informal if they exist at all, and succession goes unplanned.
              </p>
            </div>
            <div className="stack">
              <h3>Our response</h3>
              <p className="muted">
                A twelve-month, governance-led programme led by practitioners: a former bank CEO, a private equity leader and a private sector development consultant.
              </p>
            </div>
            <div className="stack">
              <h3>The outcome</h3>
              <p className="muted">
                Graduating firms leave with a functioning board, investor-ready reporting, documented decision rights and a succession plan.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="section bg-ink">
        <div className="wrap grid g2" style={{ gap: "48px" }}>
          <div className="stack">
            <p className="eyebrow">Vision</p>
            <p className="quote" style={{ fontSize: "clamp(24px,2.6vw,32px)", color: "var(--white)" }}>
              To become Africa's leading governance-driven, transformation-focused institute for founder-led enterprises.
            </p>
          </div>
          <div className="stack">
            <p className="eyebrow">Mission</p>
            <p className="quote" style={{ fontSize: "clamp(24px,2.6vw,32px)", color: "var(--white)" }}>
              To equip growth-stage firms with the governance, financial discipline and organisational systems required for institutional excellence.
            </p>
          </div>
        </div>
      </div>
      <div className="section">
        <div className="wrap">
          <div className="head"><h2>What we stand for</h2></div>
          <div className="grid g2">
            <div className="card"><h3>Institutional</h3><p>Composed and built to last, closer to a university than a start-up.</p></div>
            <div className="card"><h3>Practitioner-led</h3><p>Taught by people who have held the roles they teach.</p></div>
            <div className="card"><h3>Contextually African</h3><p>Designed for the firms and markets our participants work in.</p></div>
            <div className="card"><h3>Selective</h3><p>A curated peer group. Every firm earns its place.</p></div>
          </div>
          <div className="btns mt"><Link to="/faculty" className="btn">Meet the faculty</Link></div>
        </div>
      </div>
    </section>
  )
}
