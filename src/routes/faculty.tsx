import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/faculty')({
  head: () => ({ meta: [{ title: "Faculty · EAGLE Academy" }] }),
  component: FacultyPage,
})

function FacultyPage() {
  return (
    <section data-page="faculty">
      <div className="section">
        <div className="wrap">
          <div className="head">
            <svg className="scene" viewBox="0 0 400 250" aria-hidden="true">
              <path className="ln" d="M70 160 L84 40 M160 160 L146 40 M115 40 L115 168" />
              <rect className="ln" x="72" y="26" width="86" height="104" rx="2" />
              <g className="sc-b b1">
                <path className="ln" d="M84 116 L148 116 M84 116 L84 40" />
                <path className="acc sc-draw" d="M88 106 L104 92 L118 98 L132 72 L146 58" />
              </g>
              <g className="sc-b b2">
                <circle className="ln" cx="115" cy="78" r="30" />
                <path className="acc sc-draw dl1" d="M115 78 L115 48 A30 30 0 0 1 141 93 Z" />
              </g>
              <g className="sc-b b3">
                <path className="ln" d="M86 48 L144 48 M86 66 L136 66 M86 84 L144 84 M86 102 L126 102" />
                <path className="acc sc-draw dl2" d="M86 120 L140 120" />
              </g>
              <circle className="ln" cx="206" cy="64" r="10" />
              <path className="ln" d="M193 80 Q206 74 219 80 L222 134 L190 134 Z" />
              <path className="ln" d="M198 134 L195 196 M214 134 L217 196 M218 84 L226 116" />
              <g className="sc-armL" style={{ transformOrigin: "194px 84px" }}>
                <path className="ln" d="M194 84 L160 72" />
                <circle className="fillink" cx="158" cy="71" r="2.4" />
              </g>
              <g className="sc-nod">
                <circle className="ln" cx="250" cy="150" r="9" />
                <path className="ln" d="M234 188 Q234 163 250 163 Q266 163 266 188" />
              </g>
              <g className="sc-nod d2">
                <circle className="ln" cx="302" cy="152" r="9" />
                <path className="ln" d="M286 190 Q286 165 302 165 Q318 165 318 190" />
              </g>
              <g className="sc-nod d3">
                <circle className="ln" cx="354" cy="150" r="9" />
                <path className="ln" d="M338 188 Q338 163 354 163 Q370 163 370 188" />
              </g>
              <g className="sc-nod d4">
                <circle className="ln" cx="224" cy="196" r="9" />
                <path className="ln" d="M208 234 Q208 209 224 209 Q240 209 240 234" />
              </g>
              <g className="sc-nod d2">
                <circle className="ln" cx="276" cy="198" r="9" />
                <path className="ln" d="M260 236 Q260 211 276 211 Q292 211 292 236" />
              </g>
              <g className="sc-nod">
                <circle className="ln" cx="328" cy="196" r="9" />
                <path className="ln" d="M312 234 Q312 209 328 209 Q344 209 344 234" />
              </g>
              <g className="sc-nod d3">
                <circle className="ln" cx="380" cy="198" r="9" />
                <path className="ln" d="M364 236 Q364 211 380 211 Q396 211 396 236" />
              </g>
            </svg>
            <h1>Meet the faculty</h1>
            <p className="lede">
              EAGLE faculty have chaired boards, led a listed bank, managed an investment fund and advised some of the region's largest companies. Between them they cover governance, finance, due diligence and business development: the disciplines the programme teaches.
            </p>
          </div>
          <article className="profile">
            <div className="portrait"><img src="/images/frank-adu-jnr.jpg" alt="Portrait of Frank Adu Jnr" /></div>
            <div className="body">
              <h3>Frank Adu Jnr</h3>
              <p className="role muted" style={{ fontWeight: "600" }}>Chair of Faculty · Non-Executive Director</p>
              <p>
                Frank led CAL Bank PLC as Managing Director and CEO for 20 years. He has served as a non-executive director on more than 20 boards in Ghana and abroad, and has chaired the Ghana Stock Exchange and the National Health Insurance Authority. He was named Africa Banker of the Year in 2018, holds an honorary doctorate from the University of Ghana and is a Fellow of the Institute of Directors Ghana. At EAGLE he chairs the faculty.
              </p>
              <div className="tags">
                <span className="tag">Board governance</span>
                <span className="tag">Banking</span>
                <span className="tag">Capital markets</span>
              </div>
            </div>
          </article>
          <article className="profile">
            <div className="portrait"><img src="/images/isaac-gwumah.jpg" alt="Portrait of Isaac Gwumah" /></div>
            <div className="body">
              <h3>Isaac Gwumah, PhD FCIM</h3>
              <p className="role muted" style={{ fontWeight: "600" }}>Rector · Senior Facilitator</p>
              <p>
                Isaac is Director of the Bureau of Market &amp; Social Research. Over 17 years he has led more than 500 consulting projects for clients including MTN, Diageo, Olam, Samsung C&amp;T, CBG, Kasapreko and Access Bank. He is a Fellow of the Chartered Institute of Marketing and of the Institute of Directors Ghana, and holds a PhD in Marketing. Isaac is Rector and the Executive Head of EAGLE and is responsible for the day-to-day management of the Academy.
              </p>
              <div className="tags">
                <span className="tag">Strategy</span>
                <span className="tag">Market research</span>
                <span className="tag">Growth advisory</span>
              </div>
            </div>
          </article>
          <article className="profile">
            <div className="portrait"><img src="/images/percival-ampomah.jpg" alt="Portrait of Percival Ampomah" /></div>
            <div className="body">
              <h3>Percival Ampomah, Esq.</h3>
              <p className="role muted" style={{ fontWeight: "600" }}>Senior Facilitator · Non-Executive Director</p>
              <p>
                Percival is General Manager of the Venture Capital Trust Fund. He brings more than 20 years across private equity, venture capital, asset management and law. Before joining the Fund, he was General Manager of one of Ghana's largest asset management companies and General Manager of Prime Equity Investments at the Ghana Growth Fund, where he managed major private equity investments in financial services and agribusiness. A corporate and commercial lawyer and member of the Ghana Bar Association, he has worked in Ghana, the United Kingdom and the United States, and sits on the board of Impact Investing Ghana. He holds an MSc in Finance from Durham University and an LLB from GIMPA, is a Certified Valuation Analyst, and has completed executive programmes at Harvard and Berkeley.
              </p>
              <div className="tags">
                <span className="tag">Private equity</span>
                <span className="tag">Valuation</span>
                <span className="tag">Law</span>
              </div>
            </div>
          </article>
        </div>
      </div>
      <div className="section bg-sand">
        <div className="wrap">
          <p className="quote" style={{ marginTop: "16px" }}>
            “A board is not a formality. It is the most reliable way to deal with key-person risk for good.”
          </p>
          <p className="quote-by">Frank Adu Jnr · Chair of Faculty</p>
        </div>
      </div>
      <div className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="stack"><h2>Specialists who support each phase</h2></div>
          <div className="stack">
            <p className="lede">
              Each phase draws on specialists in law, audit, human resources and sector operations. Names are published here as they are confirmed.
            </p>
            <p><Link to="/partner" className="link">Experienced practitioner? Join the bench</Link></p>
          </div>
        </div>
      </div>
    </section>
  )
}
