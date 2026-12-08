import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title: 'EAGLE Academy' }] }),
  component: HomePage,
})

function HomePage() {
  return (
    <section data-page="home">
      <div className="hero">
        <div className="hero-img" style={{ backgroundImage: "url('/images/executives-in-discussion-around-a-meeting-table.jpg')" }} role="img" aria-label="Executives in discussion around a meeting table" />
        <div className="wrap hero-in">
          <div className="panel">
            <h1>Helping founders build companies that run well without them</h1>
            <p>
              The EAGLE Africa Track helps growth-stage firms build the board, reporting and systems they need to grow beyond one person. Admissions for cohort one open in Accra.
            </p>
            <div className="btns">
              <Link to="/prospectus" className="btn light">Request the prospectus</Link>
              <Link to="/admissions" className="btn ghost-light">Check eligibility</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-sand" style={{ paddingBlock: "44px" }}>
        <div className="wrap stats tnum">
          <div className="stat"><b>12</b><span>months</span></div>
          <div className="stat"><b>4</b><span>phases</span></div>
          <div className="stat"><b>18</b><span>firms per cohort</span></div>
          <div className="stat"><b>1 year</b><span>advisory board included</span></div>
        </div>
      </div>
      <div className="section">
        <div className="wrap">
          <div className="head">
            <svg className="scene" viewBox="0 0 400 250" aria-hidden="true">
              <rect className="ln" x="150" y="16" width="214" height="130" rx="3" />
              <path className="ln" d="M176 146 L168 200 M338 146 L346 200" />
              <line className="ln" x1="160" y1="150" x2="354" y2="150" strokeWidth="3" />
              <g className="sc-b b1">
                <path className="ln" d="M172 132 L344 132 M172 132 L172 34" />
                <rect className="ln sc-grow" x="190" y="102" width="22" height="30" />
                <rect className="ln sc-grow g2" x="226" y="86" width="22" height="46" />
                <rect className="ln sc-grow g3" x="262" y="68" width="22" height="64" />
                <rect className="ln sc-grow g4" x="298" y="46" width="22" height="86" />
                <path className="acc sc-draw" d="M184 104 L236 84 L272 66 L322 38" />
              </g>
              <g className="sc-b b2">
                <rect className="ln" x="234" y="30" width="46" height="20" />
                <path className="ln sc-draw dl1" d="M257 50 L257 64 M202 64 L312 64 M202 64 L202 78 M257 64 L257 78 M312 64 L312 78" />
                <rect className="ln" x="182" y="78" width="40" height="18" />
                <rect className="ln" x="237" y="78" width="40" height="18" />
                <rect className="ln" x="292" y="78" width="40" height="18" />
                <path className="acc" d="M232 124 L257 106 L282 124" />
              </g>
              <g className="sc-b b3">
                <rect className="ln" x="180" y="38" width="14" height="14" />
                <path className="ln" d="M206 45 L320 45" />
                <rect className="ln" x="180" y="72" width="14" height="14" />
                <path className="ln" d="M206 79 L300 79" />
                <rect className="ln" x="180" y="106" width="14" height="14" />
                <path className="ln" d="M206 113 L310 113" />
                <path className="acc sc-draw dl2" d="M182 45 L187 50 L198 36 M182 79 L187 84 L198 70 M182 113 L187 118 L198 104" />
              </g>
              <circle className="ln" cx="112" cy="70" r="10" />
              <path className="ln" d="M99 86 Q112 80 125 86 L128 140 L96 140 Z" />
              <path className="ln" d="M104 140 L101 200 M120 140 L123 200" />
              <path className="ln" d="M100 90 L93 124" />
              <g className="sc-arm" style={{ transformOrigin: "123px 90px" }}>
                <path className="ln" d="M123 90 L158 76" />
                <circle className="fillink" cx="160" cy="75" r="2.4" />
              </g>
              <g className="sc-nod">
                <circle className="ln" cx="168" cy="188" r="9" />
                <path className="ln" d="M152 226 Q152 201 168 201 Q184 201 184 226" />
              </g>
              <g className="sc-nod d2">
                <circle className="ln" cx="222" cy="184" r="9" />
                <path className="ln" d="M206 222 Q206 197 222 197 Q238 197 238 222" />
              </g>
              <g className="sc-nod d3">
                <circle className="ln" cx="276" cy="186" r="9" />
                <path className="ln" d="M260 224 Q260 199 276 199 Q292 199 292 224" />
              </g>
              <g className="sc-nod d4">
                <circle className="ln" cx="330" cy="190" r="9" />
                <path className="ln" d="M314 228 Q314 203 330 203 Q346 203 346 228" />
              </g>
              <path className="ln" d="M60 238 Q230 214 392 238" />
            </svg>
            {" "}
            <h2>Many growing firms still depend on one person</h2>
            <p className="lede">
              Revenue often grows faster than reporting discipline and leadership systems. The same five weaknesses appear again and again, and each one makes a firm harder to finance, harder to sell and harder to hand on.
            </p>
          </div>
          <div className="grid g5">
            <div className="card">
              <div className="icon">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="3.5" /><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" /></svg>
              </div>
              <h3>Key-person risk</h3>
              <p>Decisions queue behind one person. When the founder is away, the business waits.</p>
            </div>
            <div className="card">
              <div className="icon">
                <svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="1" /><path d="M8.5 8h7M8.5 12h7M8.5 16h4" /></svg>
              </div>
              <h3>Weak financial reporting</h3>
              <p>The numbers arrive late and would not satisfy an investor or a lender.</p>
            </div>
            <div className="card">
              <div className="icon">
                <svg viewBox="0 0 24 24"><path d="M3 9l9-5 9 5" /><path d="M4 9h16v11H4z" /><path d="M8 12v5M12 12v5M16 12v5" /></svg>
              </div>
              <h3>No functioning board</h3>
              <p>Oversight is absent or informal, so no one tests the big decisions.</p>
            </div>
            <div className="card">
              <div className="icon">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="5" r="2" />
                  <path d="M12 7v5M5 12h14M5 12v4M19 12v4M12 12v4" />
                  <circle cx="5" cy="18" r="2" />
                  <circle cx="12" cy="18" r="2" />
                  <circle cx="19" cy="18" r="2" />
                </svg>
              </div>
              <h3>Informal governance</h3>
              <p>Roles and decision rights live in people's heads rather than on paper.</p>
            </div>
            <div className="card">
              <div className="icon">
                <svg viewBox="0 0 24 24"><path d="M4 20h16" /><path d="M6 20V11h4v9M14 20V6h4v14" /><path d="M10 13l4-4" /></svg>
              </div>
              <h3>No succession plan</h3>
              <p>Little delegation today and no clear answer to who leads tomorrow.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="section bg-paper">
        <div className="wrap split">
          <div className="photo" style={{ backgroundImage: "url('/images/an-empty-boardroom-prepared-for-a-meeting.jpg')" }} role="img" aria-label="An empty boardroom prepared for a meeting" />
          <div className="stack" style={{ gap: "22px" }}>
            <h2>EAGLE Africa Track</h2>
            <p className="lede">
              A structured twelve-month programme for founders and senior executives of growth-stage firms. Each cohort of 18 firms works through four phases, and every phase ends with a document the firm keeps and uses.
            </p>
            <div className="phases">
              <div className="phase"><small>Months 1 to 3</small><strong>Institutional diagnostic</strong></div>
              <div className="phase"><small>Months 4 to 6</small><strong>Strategy &amp; financial discipline</strong></div>
              <div className="phase"><small>Months 7 to 9</small><strong>Governance &amp; board design</strong></div>
              <div className="phase"><small>Months 10 to 12</small><strong>Systems &amp; continuity</strong></div>
            </div>
            <div className="btns"><Link to="/programme" className="btn">Explore the programme</Link></div>
          </div>
        </div>
      </div>
      <div className="section">
        <div className="wrap">
          <div className="head"><h2>What your firm will have at the end</h2></div>
          <div className="outputs">
            <div className="output">
              <div className="icon">
                <svg viewBox="0 0 24 24"><path d="M3 9l9-5 9 5" /><path d="M4 9h16v11H4z" /><path d="M8 12v5M12 12v5M16 12v5" /></svg>
              </div>
              <p>A functioning advisory or formal board, with a signed charter</p>
            </div>
            <div className="output">
              <div className="icon">
                <svg viewBox="0 0 24 24"><path d="M4 20V4" /><path d="M4 20h16" /><path d="M7 15l4-4 3 3 5-6" /></svg>
              </div>
              <p>Investor-grade reporting and an executive dashboard</p>
            </div>
            <div className="output">
              <div className="icon">
                <svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="1" /><path d="M4 10h16M10 10v10" /></svg>
              </div>
              <p>Documented decision rights and a delegation matrix</p>
            </div>
            <div className="output">
              <div className="icon">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="6" r="2.5" />
                  <path d="M12 8.5V13M6 13h12M6 13v4M18 13v4" />
                  <circle cx="6" cy="19" r="2" />
                  <circle cx="18" cy="19" r="2" />
                </svg>
              </div>
              <p>A succession and continuity plan</p>
            </div>
            <div className="output">
              <div className="icon">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" /><path d="M8.5 12.5l2.3 2.3 4.7-5" /></svg>
              </div>
              <p>Evidence of capital readiness that a lender or investor can check</p>
            </div>
          </div>
        </div>
      </div>
      <div className="section bg-paper">
        <div className="wrap">
          <div className="head"><h2>Who the programme is for</h2></div>
          <div className="grid g2">
            <div className="card" style={{ padding: "32px" }}>
              <h3>Who is admitted</h3>
              <ul className="ticks">
                <li>Founders serving as executive directors</li>
                <li>CEOs of founder-led enterprises</li>
                <li>Senior executives with strategic authority</li>
                <li>By exception, a small number of high-growth early-stage ventures and scalable social enterprises</li>
              </ul>
            </div>
            <div className="card" style={{ padding: "32px" }}>
              <h3>Participating firms typically show</h3>
              <ul className="ticks">
                <li>At least five years of operating history</li>
                <li>An established revenue base</li>
                <li>A growth-stage position</li>
                <li>Structural complexity that now needs formal systems</li>
                <li>A real intent to institutionalise</li>
              </ul>
            </div>
          </div>
          <div className="btns mt"><Link to="/admissions" className="btn ghost">Check eligibility</Link></div>
        </div>
      </div>
      <div className="section">
        <div className="wrap">
          <div className="head"><h2>Learn from experienced board leaders</h2></div>
          <div className="grid g3">
            <div className="fac">
              <div className="portrait"><img src="/images/frank-adu-jnr.jpg" alt="Portrait of Frank Adu Jnr" /></div>
              <h3>Frank Adu Jnr</h3>
              <p className="role">Chair of Faculty</p>
              <p>Twenty years as Managing Director and CEO of CAL Bank PLC; former Chair of the Ghana Stock Exchange.</p>
            </div>
            <div className="fac">
              <div className="portrait"><img src="/images/isaac-gwumah.jpg" alt="Portrait of Isaac Gwumah" /></div>
              <h3>Isaac Gwumah, PhD FCIM</h3>
              <p className="role">Rector · Senior Facilitator</p>
              <p>Director of the Bureau of Market &amp; Social Research, with more than 500 consulting projects over 17 years.</p>
            </div>
            <div className="fac">
              <div className="portrait"><img src="/images/percival-ampomah.jpg" alt="Portrait of Percival Ampomah" /></div>
              <h3>Percival Ampomah, Esq.</h3>
              <p className="role">Senior Facilitator</p>
              <p>General Manager of the Venture Capital Trust Fund, with more than 20 years in private equity, venture capital and law.</p>
            </div>
          </div>
          <div className="btns mt"><Link to="/faculty" className="btn ghost">Meet the faculty</Link></div>
        </div>
      </div>
      <div className="section bg-paper">
        <div className="wrap">
          <div className="head"><h2>How EAGLE compares</h2></div>
          <div className="tbl-wrap">
            <table>
              <thead>
                <tr><th /><th>Local workshops</th><th className="col-us">EAGLE Africa Track</th><th>International programmes</th></tr>
              </thead>
              <tbody>
                <tr>
                  <th>Depth</th>
                  <td>Short, one-off sessions</td>
                  <td className="col-us">Twelve months in four phases</td>
                  <td>Deep but general</td>
                </tr>
                <tr>
                  <th>Focus</th>
                  <td>General skills</td>
                  <td className="col-us">Governance, reporting and succession</td>
                  <td>Broad executive education</td>
                </tr>
                <tr>
                  <th>Context</th>
                  <td>Local but thin</td>
                  <td className="col-us">Built around African founder-led firms</td>
                  <td>Often designed for other markets</td>
                </tr>
                <tr>
                  <th>Access</th>
                  <td>Low cost</td>
                  <td className="col-us">Premium and within reach</td>
                  <td>Out of reach for most founders</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="section">
        <div className="wrap">
          <div className="head"><h2>Other ways to work with EAGLE</h2></div>
          <div className="grid g3">
            <Link to="/courses" className="card">
              <div className="icon">
                <svg viewBox="0 0 24 24">
                  <path d="M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4z" />
                  <path d="M20 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z" />
                </svg>
              </div>
              <h3>Short courses</h3>
              <p>
                Focused courses on board effectiveness, financial governance, succession and capital readiness, open to all or run in-company.
              </p>
              <span className="more">See short courses ›</span>
            </Link>
            {" "}
            <Link to="/advisory" className="card">
              <div className="icon"><svg viewBox="0 0 24 24"><path d="M14.5 5.5l4 4L9 19H5v-4z" /><path d="M12.5 7.5l4 4" /></svg></div>
              <h3>Advisory</h3>
              <p>Hands-on help to put the work into practice: board set-up, reporting systems, valuation and capital raising.</p>
              <span className="more">Explore advisory ›</span>
            </Link>
            {" "}
            <Link to="/partner" className="card">
              <div className="icon">
                <svg viewBox="0 0 24 24">
                  <circle cx="8" cy="8" r="3" />
                  <circle cx="16" cy="8" r="3" />
                  <path d="M2.5 19c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5M10.5 19c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" />
                </svg>
              </div>
              <h3>Partner with us</h3>
              <p>Fund places for high-potential founders or sponsor a sector cohort.</p>
              <span className="more">Partner with EAGLE ›</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="section bg-ink">
        <div className="wrap band">
          <div className="stack">
            <h2>Applications for the first cohort open soon</h2>
            <p className="lede">Eighteen firms, four phases and a year of advisory board support. Places are limited.</p>
          </div>
          <div className="btns">
            <Link to="/prospectus" className="btn light">Request the prospectus</Link>
            <Link to="/contact" className="btn ghost-light">Speak to admissions</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
