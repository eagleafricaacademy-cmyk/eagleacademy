import { createFileRoute } from '@tanstack/react-router'
import { ProgrammeTabs } from '#/components/layout'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/programme-faculty')({
  head: () => ({ meta: [{ title: "Programme faculty · EAGLE Academy" }] }),
  component: ProgrammeFacultyPage,
})

function ProgrammeFacultyPage() {
  return (
    <section data-page="programme-faculty">
      <ProgrammeTabs />
      <div className="section">
        <div className="wrap">
          <p className="crumbs"><Link to="/programme">EAGLE Africa Track</Link>{" "}/ Faculty</p>
          <div className="head">
            <h1>Who leads the programme</h1>
            <p className="lede">
              Our faculty teach and facilitate each phase, supported by a bench of vetted specialists in law, audit, human resources and sector operations.
            </p>
          </div>
          <div className="grid g3">
            <div className="fac">
              <div className="portrait"><img src="/images/frank-adu-jnr.jpg" alt="Portrait of Frank Adu Jnr" /></div>
              <h3>Frank Adu Jnr</h3>
              <p className="role">Chair of Faculty</p>
              <p>Board governance, banking and capital markets.</p>
            </div>
            <div className="fac">
              <div className="portrait"><img src="/images/isaac-gwumah.jpg" alt="Portrait of Isaac Gwumah" /></div>
              <h3>Isaac Gwumah, PhD FCIM</h3>
              <p className="role">Rector · Senior Facilitator</p>
              <p>Strategy, market research and growth advisory.</p>
            </div>
            <div className="fac">
              <div className="portrait"><img src="/images/percival-ampomah.jpg" alt="Portrait of Percival Ampomah" /></div>
              <h3>Percival Ampomah, Esq.</h3>
              <p className="role">Senior Facilitator</p>
              <p>Private equity, valuation and law.</p>
            </div>
          </div>
          <div className="btns mt"><Link to="/faculty" className="btn ghost">Read full profiles</Link></div>
        </div>
      </div>
    </section>
  )
}
