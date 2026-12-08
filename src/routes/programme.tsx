import { createFileRoute } from '@tanstack/react-router'
import { ProgrammeTabs } from '#/components/layout'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/programme')({
  head: () => ({ meta: [{ title: "EAGLE Africa Track · EAGLE Academy" }] }),
  component: ProgrammePage,
})

function ProgrammePage() {
  return (
    <section data-page="programme">
      <div className="hero page-hero">
        <div className="hero-img" style={{ backgroundImage: "url('/images/an-empty-boardroom-prepared-for-a-meeting.jpg')" }} role="img" aria-label="Boardroom table and chairs" />
        <div className="wrap hero-in">
          <div className="panel">
            <h1>EAGLE Africa Track</h1>
            <p>A twelve-month, governance-led programme for founder-led firms ready to institutionalise.</p>
          </div>
        </div>
      </div>
      <ProgrammeTabs />
      <div className="section">
        <div className="wrap intro-grid">
          <div className="prose">
            <h2>A year of guided work on your own company</h2>
            <p>
              Most growth-stage firms in Africa were built by a founder who made every important call. That is often how they got this far. It is also what holds many of them back from raising capital, entering new markets or coping with a change at the top.
            </p>
            <p>
              The EAGLE Africa Track gives founders and their senior executives a structured year to change that. You work on your own firm throughout, using its real numbers and structures. Each phase ends with a document your board, lenders and investors can read.
            </p>
            <p>
              Teaching comes from practitioners who have chaired boards, led a listed bank and invested in growing firms. You work alongside 17 other firms in a peer group that stays confidential and senior.
            </p>
          </div>
          <aside className="facts">
            <h3>Key facts</h3>
            <dl>
              <div><dt>Duration</dt><dd>12 months in four phases</dd></div>
              <div><dt>Format</dt><dd>4 in-person intensives and 12 monthly virtual clinics</dd></div>
              <div><dt>Cohort</dt><dd>18 firms, up to 36 participants</dd></div>
              <div><dt>Fee</dt><dd className="tnum">US$6,900 one executive<br />US$9,800 up to two</dd></div>
              <div><dt>Next intake</dt><dd>Cohort one, Accra, 2027{" "}<span className="tba">Dates to follow</span></dd></div>
              <div><dt>Sectors</dt><dd>Agribusiness, technology, fintech, construction, logistics and FMCG</dd></div>
            </dl>
            <Link to="/prospectus" className="btn">Download the prospectus</Link>
          </aside>
        </div>
      </div>
      <div className="section bg-paper">
        <div className="wrap">
          <div className="head"><h2>What your firm gains</h2></div>
          <div className="grid g3">
            <div className="card">
              <div className="icon"><svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6" /></svg></div>
              <h3>Work on your own firm</h3>
              <p>Every session applies to your governance, your numbers and your structure.</p>
            </div>
            <div className="card">
              <div className="icon">
                <svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="1" /><path d="M8.5 8h7M8.5 12h7M8.5 16h4" /></svg>
              </div>
              <h3>Leave with working documents</h3>
              <p>A board charter, governance and financial roadmaps, a delegation matrix and a succession plan.</p>
            </div>
            <div className="card">
              <div className="icon">
                <svg viewBox="0 0 24 24">
                  <circle cx="8" cy="8" r="3" />
                  <circle cx="16" cy="8" r="3" />
                  <path d="M2.5 19c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5M10.5 19c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" />
                </svg>
              </div>
              <h3>Bring a second executive</h3>
              <p>A second place helps your firm carry the reforms through once the founder is back at the desk.</p>
            </div>
            <div className="card">
              <div className="icon">
                <svg viewBox="0 0 24 24"><path d="M3 9l9-5 9 5" /><path d="M4 9h16v11H4z" /><path d="M8 12v5M12 12v5M16 12v5" /></svg>
              </div>
              <h3>A one-year advisory board</h3>
              <p>Your firm has an advisory board for a year, meeting quarterly.</p>
            </div>
            <div className="card">
              <div className="icon">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="3" />
                  <circle cx="4.5" cy="7" r="2" />
                  <circle cx="19.5" cy="7" r="2" />
                  <circle cx="12" cy="20.5" r="2" />
                  <path d="M6.2 8l3.3 2.4M17.8 8l-3.3 2.4M12 15v3.5" />
                </svg>
              </div>
              <h3>A senior peer group</h3>
              <p>Firms facing the same questions, working in small accountability groups.</p>
            </div>
            <div className="card">
              <div className="icon">
                <svg viewBox="0 0 24 24">
                  <path d="M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4z" />
                  <path d="M20 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z" />
                </svg>
              </div>
              <h3>Training for your team</h3>
              <p>50% off EAGLE training programmes for your firm and 20% off training for other staff.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="section">
        <div className="wrap">
          <div className="head"><h2>How the programme is delivered</h2></div>
          <div className="delivery tnum">
            <div className="del"><b>4</b><strong>In-person intensives</strong><p>One at the start of each phase, in Accra.</p></div>
            <div className="del">
              <b>12</b>
              <strong>Monthly virtual clinics</strong>
              <p>Practical sessions on the work each firm has in hand.</p>
            </div>
            <div className="del"><b>Peer</b><strong>Accountability groups</strong><p>Small groups that meet between sessions.</p></div>
            <div className="del">
              <b>Expert</b>
              <strong>Advisory access</strong>
              <p>Structured time with faculty and specialists on your firm's own issues.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="section bg-paper">
        <div className="wrap">
          <div className="head"><h2>What the fee covers</h2></div>
          <div className="tbl-wrap" style={{ border: "0" }}>
            <table className="kv">
              <tbody>
                <tr><td>Training programmes for the firm</td><td>50% discount</td></tr>
                <tr><td>Training for other company staff</td><td>20% discount</td></tr>
                <tr><td>One-year advisory board</td><td>Quarterly meetings</td></tr>
                <tr><td>One African market visit</td><td>Networking with firms and investors</td></tr>
                <tr><td>E-learning library and professional fees</td><td>Included or waived</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small muted mt">Travel and accommodation for the market visit are not included.</p>
        </div>
      </div>
      <div className="section">
        <div className="wrap">
          <div className="cohort">
            <div className="meta">
              <h2 style={{ fontSize: "clamp(28px,3vw,38px)" }}>Cohort one · Accra</h2>
              <p className="muted">2027 · In-person and online ·{" "}<span className="tba">Dates to follow</span></p>
              <p className="fee tnum">US$6,900 one executive · US$9,800 up to two executives</p>
              <p className="small muted">
                A limited number of partner-funded places may be available. See{" "}
                <Link to="/fees">Fees &amp; funding</Link>
                .
              </p>
            </div>
            <div className="btns">
              <Link to="/apply" className="btn">Start your application</Link>
              <Link to="/contact" className="btn ghost">Talk to admissions</Link>
            </div>
          </div>
          <div className="grid g3" style={{ marginTop: "48px" }}>
            <Link to="/curriculum" className="card">
              <h3>Curriculum</h3>
              <p>The four phases and what your firm produces in each.</p>
              <span className="more">Read the curriculum ›</span>
            </Link>
            {" "}
            <Link to="/admissions" className="card">
              <h3>Admissions</h3>
              <p>Criteria, process and key dates.</p>
              <span className="more">How to apply ›</span>
            </Link>
            {" "}
            <Link to="/programme-faculty" className="card">
              <h3>Faculty</h3>
              <p>The practitioners who lead the programme.</p>
              <span className="more">Meet the faculty ›</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
