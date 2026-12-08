import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/partner')({
  head: () => ({ meta: [{ title: "Partner with us · EAGLE Academy" }] }),
  component: PartnerPage,
})

function PartnerPage() {
  return (
    <section data-page="partner">
      <div className="section">
        <div className="wrap">
          <div className="head">
            <svg className="scene" viewBox="0 0 400 250" aria-hidden="true">
              <path id="nl0" className="ln" d="M200 125 L70 60" />
              <path id="nl1" className="ln" d="M200 125 L330 55" />
              <path id="nl2" className="ln" d="M200 125 L60 200" />
              <path id="nl3" className="ln" d="M200 125 L340 205" />
              <path id="nl4" className="ln" d="M200 125 L200 22" />
              <path id="nl5" className="ln" d="M200 125 L200 228" />
              <circle className="ln sc-pulse p1" cx="70" cy="60" r="15" />
              <circle className="ln sc-pulse p2" cx="330" cy="55" r="15" />
              <circle className="ln sc-pulse p3" cx="60" cy="200" r="15" />
              <circle className="ln sc-pulse p4" cx="340" cy="205" r="15" />
              <circle className="ln sc-pulse p1" cx="200" cy="22" r="15" />
              <circle className="ln sc-pulse p2" cx="200" cy="228" r="15" />
              <path className="ln" d="M182 104 H218 V128 C218 140 210 147 200 151 C190 147 182 140 182 128 Z" fill="var(--white)" />
              <path className="acc" d="M190 124 L200 114 L210 124" />
              <circle className="fillacc" r="3.2">
                <animateMotion dur="3.0s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                  <mpath href="#nl0" />
                </animateMotion>
              </circle>
              <circle className="fillacc" r="3.2">
                <animateMotion dur="3.6s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                  <mpath href="#nl1" />
                </animateMotion>
              </circle>
              <circle className="fillacc" r="3.2">
                <animateMotion dur="4.2s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                  <mpath href="#nl2" />
                </animateMotion>
              </circle>
              <circle className="fillacc" r="3.2">
                <animateMotion dur="4.8s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                  <mpath href="#nl3" />
                </animateMotion>
              </circle>
              <circle className="fillacc" r="3.2">
                <animateMotion dur="5.4s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                  <mpath href="#nl4" />
                </animateMotion>
              </circle>
              <circle className="fillacc" r="3.2">
                <animateMotion dur="6.0s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                  <mpath href="#nl5" />
                </animateMotion>
              </circle>
              <path className="ln" d="M62 56 a6 6 0 1 0 0.1 0 M322 51 a6 6 0 1 0 0.1 0" />
            </svg>
            <h1>Help us reach more founders</h1>
            <p className="lede">
              Many firms that would gain most from the EAGLE Africa Track cannot yet meet the full fee. Partners help us widen access without lowering the standard.
            </p>
          </div>
          <div className="grid g3">
            <div className="card"><h3>Fund places</h3><p>Sponsor places for high-potential founders from underserved segments.</p></div>
            <div className="card"><h3>Sponsor a sector cohort</h3><p>Back a dedicated cohort, for example in agribusiness.</p></div>
            <div className="card">
              <h3>Support research and market visits</h3>
              <p>Fund curriculum research and the annual African market visit.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="section bg-paper">
        <div className="wrap grid g2" style={{ gap: "48px" }}>
          <div className="stack">
            <h3>Who partners with us</h3>
            <ul className="ticks">
              <li>Development finance institutions and donor SME programmes</li>
              <li>Banks and telcos through corporate social responsibility</li>
              <li>Government agencies and development partners</li>
            </ul>
          </div>
          <div className="stack">
            <h3>What partners receive</h3>
            <ul className="ticks">
              <li>Selection criteria agreed with you</li>
              <li>Regular reports on participating firms' progress</li>
              <li>Recognition in line with our brand rules</li>
              <li>An invitation to graduation</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="stack">
            <h2>Teach with EAGLE</h2>
            <p className="muted">
              Experienced directors, auditors, lawyers and sector leaders who want to teach can join our specialist faculty bench.
            </p>
          </div>
          <div className="stack">
            <p className="lede">Tell us how you would like to work with EAGLE and we will arrange a conversation.</p>
            <div className="btns">
              <Link to="/contact" search={{ topic: "Partnerships" }} className="btn">Arrange a conversation</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
