import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/courses')({
  head: () => ({ meta: [{ title: "Short courses · EAGLE Academy" }] }),
  component: CoursesPage,
})

function CoursesPage() {
  return (
    <section data-page="courses">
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
            <h1>Short courses for boards, founders and staff</h1>
            <p className="lede">
              Our short courses take one part of the EAGLE Africa Track and teach it in depth. Join an open course or ask us to run one for your company.
            </p>
            <div className="btns">
              <Link to="/contact" search={{ topic: "Short courses" }} className="btn">Join the course list</Link>
              <Link to="/contact" search={{ topic: "Short courses" }} className="btn ghost">Enquire about in-company training</Link>
            </div>
          </div>
          <div className="grid g3">
            <div className="card">
              <h3>Corporate Governance Certificate</h3>
              <p><b>For</b>{" "}sitting and aspiring board members.</p>
              <p>Directors' duties and how to make a board effective.</p>
              <span className="tba" style={{ justifySelf: "start" }}>Dates to follow</span>
            </div>
            <div className="card">
              <h3>Financial Governance for Founders</h3>
              <p><b>For</b>{" "}founders and finance leads.</p>
              <p>Investor-grade reporting, controls and management accounts.</p>
              <span className="tba" style={{ justifySelf: "start" }}>Dates to follow</span>
            </div>
            <div className="card">
              <h3>Family Business &amp; Succession</h3>
              <p><b>For</b>{" "}family owners and next-generation leaders.</p>
              <p>Continuity, next-generation leadership and ownership transition.</p>
              <span className="tba" style={{ justifySelf: "start" }}>Dates to follow</span>
            </div>
            <div className="card">
              <h3>Capital-Readiness Bootcamp</h3>
              <p><b>For</b>{" "}founders preparing to raise equity or debt.</p>
              <p>Getting the firm and its numbers ready for investors and lenders.</p>
              <span className="tba" style={{ justifySelf: "start" }}>Dates to follow</span>
            </div>
            <div className="card">
              <h3>Sector Governance Labs</h3>
              <p><b>For</b>{" "}firms in one sector.</p>
              <p>Short clinics for agribusiness, fintech and other priority sectors.</p>
              <span className="tba" style={{ justifySelf: "start" }}>Dates to follow</span>
            </div>
            <div className="card">
              <h3>In-company and e-learning</h3>
              <p><b>For</b>{" "}staff at any level.</p>
              <p>Tailored training on site and through the EAGLE e-learning library.</p>
              <span className="tba" style={{ justifySelf: "start" }}>On request</span>
            </div>
          </div>
          <p className="small muted mt">
            EAGLE Africa Track participants receive 50% off training programmes for their firm and 20% off training for other staff.
          </p>
        </div>
      </div>
    </section>
  )
}
