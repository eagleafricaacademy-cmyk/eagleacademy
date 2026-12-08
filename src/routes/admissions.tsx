import { createFileRoute } from '@tanstack/react-router'
import { FaqList } from '#/components/content'
import { ProgrammeTabs } from '#/components/layout'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/admissions')({
  head: () => ({ meta: [{ title: "Admissions · EAGLE Academy" }] }),
  component: AdmissionsPage,
})

function AdmissionsPage() {
  return (
    <section data-page="admissions">
      <ProgrammeTabs />
      <div className="section">
        <div className="wrap">
          <p className="crumbs"><Link to="/programme">EAGLE Africa Track</Link>{" "}/ Admissions</p>
          <div className="head">
            <svg className="scene" viewBox="0 0 400 250" aria-hidden="true">
              <path id="scpath" className="ln" d="M30 210 C 80 210, 90 170, 115 170 S 170 135, 200 132 S 260 96, 285 94 S 340 58, 370 56" />
              <circle className="ln fillink sc-node" cx="30" cy="210" r="14" fillOpacity=".05" />
              <circle className="ln fillink sc-node n2" cx="115" cy="170" r="14" fillOpacity=".05" />
              <circle className="ln fillink sc-node n3" cx="200" cy="132" r="14" fillOpacity=".05" />
              <circle className="ln fillink sc-node n4" cx="285" cy="94" r="14" fillOpacity=".05" />
              <circle className="ln fillink sc-node n5" cx="370" cy="56" r="14" fillOpacity=".05" />
              <text x="26" y="242">1</text>
              <text x="111" y="202">2</text>
              <text x="196" y="164">3</text>
              <text x="281" y="126">4</text>
              <text x="366" y="88">5</text>
              <circle className="fillacc" r="5">
                <animateMotion dur="10s" repeatCount="indefinite" rotate="auto"><mpath href="#scpath" /></animateMotion>
              </circle>
              <path className="acc" d="M352 26 L370 8 L388 26" />
            </svg>
            <h1>Who can join</h1>
            <p className="lede">
              Each cohort is a curated group of 18 firms. We look for firms that are ready for the work and that will add to the peer group.
            </p>
          </div>
          <div className="grid g2">
            <div className="card" style={{ padding: "32px" }}>
              <h3>Who can apply</h3>
              <ul className="ticks">
                <li>Founders serving as executive directors</li>
                <li>CEOs of founder-led enterprises</li>
                <li>Senior executives with strategic authority</li>
                <li>
                  By exception, high-growth early-stage ventures with clear traction and scalable social enterprises, in small numbers
                </li>
              </ul>
            </div>
            <div className="card" style={{ padding: "32px" }}>
              <h3>What we look for in the firm</h3>
              <ul className="ticks">
                <li>At least five years of operating history</li>
                <li>An established revenue base</li>
                <li>A growth-stage position</li>
                <li>Structural complexity that now needs formal systems</li>
                <li>A real intent to institutionalise</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="section bg-paper">
        <div className="wrap">
          <div className="head"><h2>How to apply</h2></div>
          <ol className="steps">
            <li><strong>Express interest</strong><p>Request the prospectus or book a call with admissions.</p></li>
            <li>
              <strong>Apply</strong>
              <p>Complete the online form about the firm, its leadership and what you want to change. It takes about 30 minutes.</p>
            </li>
            <li><strong>Interview</strong><p>A conversation with a member of faculty about your firm and its readiness.</p></li>
            <li><strong>Offer</strong><p>A written offer with the participation agreement and invoice.</p></li>
            <li><strong>Enrol</strong><p>Confirm payment and receive your Phase I preparation pack.</p></li>
          </ol>
        </div>
      </div>
      <div className="section">
        <div className="wrap">
          <div className="head">
            <h2>Key dates for cohort one</h2>
            <p className="muted">Dates will be published here once confirmed. Request the prospectus to hear first.</p>
          </div>
          <div className="tbl-wrap" style={{ border: "0" }}>
            <table className="kv">
              <tbody>
                <tr><td>Applications open</td><td><span className="tba">To follow</span></td></tr>
                <tr><td>First-round deadline</td><td><span className="tba">To follow</span></td></tr>
                <tr><td>Final deadline</td><td><span className="tba">To follow</span></td></tr>
                <tr><td>Offers sent by</td><td><span className="tba">To follow</span></td></tr>
                <tr><td>Phase I intensive, Accra</td><td><span className="tba">To follow</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="section bg-paper">
        <div className="wrap">
          <div className="head"><h2>Fees</h2></div>
          <div className="fees tnum">
            <div className="feecard"><b>US$6,900</b><span>One executive</span></div>
            <div className="feecard"><b>US$9,800</b><span>Up to two executives from the same firm</span></div>
            <div className="card">
              <h3>Partner-funded places</h3>
              <p>
                A limited number of partner-funded places may be offered to high-potential founders, subject to funding. Applicants who reach interview stage will hear how to apply for one.
              </p>
              <Link to="/fees" className="more">Fees &amp; funding ›</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="section">
        <div className="wrap">
          <div className="head"><h2>Common questions</h2></div>
          <FaqList variant="short" id="faqShort" />
          <p className="mt"><Link to="/faq" className="link">All questions</Link></p>
        </div>
      </div>
      <div className="section bg-ink" style={{ paddingBlock: "64px" }}>
        <div className="wrap band">
          <div className="stack">
            <h2>Ready to apply?</h2>
            <p className="lede">The form takes about 30 minutes. You can save it and come back.</p>
          </div>
          <Link to="/apply" className="btn light">Start your application</Link>
        </div>
      </div>
    </section>
  )
}
