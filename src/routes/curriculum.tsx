import { createFileRoute } from '@tanstack/react-router'
import { PhaseCard, PhaseDetails, PhaseProvider } from '#/components/curriculum'
import { ProgrammeTabs } from '#/components/layout'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/curriculum')({
  head: () => ({ meta: [{ title: "Curriculum · EAGLE Academy" }] }),
  component: CurriculumPage,
})

function CurriculumPage() {
  return (
    <PhaseProvider initial="p1">
      <section data-page="curriculum">
        <ProgrammeTabs />
        <div className="section">
          <div className="wrap">
            <p className="crumbs"><Link to="/programme">EAGLE Africa Track</Link>{" "}/ Curriculum</p>
            <div className="head">
              <svg className="scene" viewBox="0 0 400 250" aria-hidden="true">
                <rect className="fillink sc-step" x="20" y="220" width="90" height="8" fillOpacity=".25" />
                <rect className="fillink sc-step s2" x="110" y="175" width="90" height="8" fillOpacity=".25" />
                <rect className="fillink sc-step s3" x="200" y="130" width="90" height="8" fillOpacity=".25" />
                <rect className="fillink sc-step s4" x="290" y="85" width="90" height="8" fillOpacity=".25" />
                <path className="ln" d="M20 220 L110 220 L110 175 L200 175 L200 130 L290 130 L290 85 L380 85" />
                <text x="56" y="246">I</text>
                <text x="148" y="201">II</text>
                <text x="236" y="156">III</text>
                <text x="326" y="111">IV</text>
                <path className="acc" d="M318 46 L338 26 L358 46" />
                <g className="sc-walk">
                  <circle className="ln" cx="0" cy="-40" r="7" />
                  <path className="ln" d="M0 -33 L0 -13 M0 -13 L-7 0 M0 -13 L7 0 M0 -28 L-8 -18 M0 -28 L8 -20" />
                </g>
              </svg>
              <h1>What you will work on, phase by phase</h1>
              <p className="lede">
                The year runs in four three-month phases. Each opens with an in-person intensive, continues through monthly clinics and peer group work, and closes when your firm has produced the phase output.
              </p>
            </div>
            <div className="phase-cards" id="phaseCards">
              <PhaseCard phase="p1" className="pcard">
                <small>Phase I · Months 1 to 3</small>
                <strong>Institutional diagnostic</strong>
              </PhaseCard>
              {" "}
              <PhaseCard phase="p2" className="pcard">
                <small>Phase II · Months 4 to 6</small>
                <strong>Strategy &amp; financial discipline</strong>
              </PhaseCard>
              {" "}
              <PhaseCard phase="p3" className="pcard">
                <small>Phase III · Months 7 to 9</small>
                <strong>Governance &amp; board design</strong>
              </PhaseCard>
              {" "}
              <PhaseCard phase="p4" className="pcard">
                <small>Phase IV · Months 10 to 12</small>
                <strong>Organisational systems &amp; continuity</strong>
              </PhaseCard>
            </div>
            <div id="phaseAcc">
              <PhaseDetails className="acc" id="p1">
                <summary><span className="t">Phase I · Institutional diagnostic</span><span className="pm" aria-hidden="true" /></summary>
                <div className="acc-body">
                  <div>
                    <h4>What you work on</h4>
                    <ul className="ticks">
                      <li>Governance review</li>
                      <li>Founder-dependency audit</li>
                      <li>Decision-rights mapping</li>
                      <li>Reporting assessment</li>
                    </ul>
                  </div>
                  <div className="out-box">
                    <p className="eyebrow">Output</p>
                    <p className="t">Transformation Baseline Report</p>
                    <p>A clear record of where authority, information and risk sit in your firm today, and the gaps to close.</p>
                  </div>
                  <p className="acc-note">Delivered through one in-person intensive, three monthly clinics and peer group work.</p>
                </div>
              </PhaseDetails>
              <PhaseDetails className="acc" id="p2">
                <summary>
                  <span className="t">Phase II · Strategy &amp; financial discipline</span>
                  <span className="pm" aria-hidden="true" />
                </summary>
                <div className="acc-body">
                  <div>
                    <h4>What you work on</h4>
                    <ul className="ticks">
                      <li>Growth strategy refinement</li>
                      <li>Market intelligence</li>
                      <li>Executive dashboard</li>
                      <li>Capital readiness</li>
                    </ul>
                  </div>
                  <div className="out-box">
                    <p className="eyebrow">Outputs</p>
                    <p className="t">Strategic Growth Framework · Financial Governance Roadmap</p>
                    <p>A clear growth plan, and reporting on a footing a lender or investor will accept.</p>
                  </div>
                  <p className="acc-note">Delivered through one in-person intensive, three monthly clinics and peer group work.</p>
                </div>
              </PhaseDetails>
              <PhaseDetails className="acc" id="p3">
                <summary>
                  <span className="t">Phase III · Governance &amp; board design</span>
                  <span className="pm" aria-hidden="true" />
                </summary>
                <div className="acc-body">
                  <div>
                    <h4>What you work on</h4>
                    <ul className="ticks">
                      <li>Advisory board design</li>
                      <li>Charter drafting</li>
                      <li>Separating founder and board roles</li>
                      <li>A 24-month board pathway</li>
                    </ul>
                  </div>
                  <div className="out-box">
                    <p className="eyebrow">Outputs</p>
                    <p className="t">Advisory Board Charter · Governance Transition Roadmap</p>
                    <p>A working board with clear terms, and a path to a formal board.</p>
                  </div>
                  <p className="acc-note">Delivered through one in-person intensive, three monthly clinics and peer group work.</p>
                </div>
              </PhaseDetails>
              <PhaseDetails className="acc" id="p4">
                <summary>
                  <span className="t">Phase IV · Organisational systems &amp; continuity</span>
                  <span className="pm" aria-hidden="true" />
                </summary>
                <div className="acc-body">
                  <div>
                    <h4>What you work on</h4>
                    <ul className="ticks">
                      <li>Delegation matrix</li>
                      <li>Authority mapping</li>
                      <li>Succession planning</li>
                      <li>Institutionalisation</li>
                    </ul>
                  </div>
                  <div className="out-box">
                    <p className="eyebrow">Outputs</p>
                    <p className="t">Institutionalisation Blueprint · Succession Plan</p>
                    <p>A firm that runs through systems rather than one person, with a plan for who leads next.</p>
                  </div>
                  <p className="acc-note">Delivered through one in-person intensive, three monthly clinics and peer group work.</p>
                </div>
              </PhaseDetails>
            </div>
            <div className="head" style={{ marginTop: "72px" }}><h2>What your firm keeps</h2></div>
            <div className="tbl-wrap">
              <table>
                <thead><tr><th>Phase</th><th>Output</th><th>What it lets you do</th></tr></thead>
                <tbody>
                  <tr>
                    <th>I</th>
                    <td>Transformation Baseline Report</td>
                    <td>See where authority, information and risk sit, and agree the gaps to close</td>
                  </tr>
                  <tr>
                    <th>II</th>
                    <td>Strategic Growth Framework<br />Financial Governance Roadmap</td>
                    <td>Set a growth plan and put reporting on a footing lenders and investors accept</td>
                  </tr>
                  <tr>
                    <th>III</th>
                    <td>Advisory Board Charter<br />Governance Transition Roadmap</td>
                    <td>Stand up a working board with clear terms, and a path to a formal board</td>
                  </tr>
                  <tr>
                    <th>IV</th>
                    <td>Institutionalisation Blueprint<br />Succession Plan</td>
                    <td>Run the firm through systems rather than one person, and plan who leads next</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="section bg-paper" style={{ paddingBlock: "56px" }}>
          <div className="wrap band">
            <h2 style={{ fontSize: "clamp(26px,3vw,34px)" }}>See how admissions work</h2>
            <Link to="/admissions" className="btn">Admissions ›</Link>
          </div>
        </div>
      </section>
    </PhaseProvider>
  )
}
