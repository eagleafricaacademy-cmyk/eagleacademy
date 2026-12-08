import { createFileRoute } from '@tanstack/react-router'
import { ProgrammeTabs } from '#/components/layout'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/fees')({
  head: () => ({ meta: [{ title: "Fees & funding · EAGLE Academy" }] }),
  component: FeesPage,
})

function FeesPage() {
  return (
    <section data-page="fees">
      <ProgrammeTabs />
      <div className="section">
        <div className="wrap">
          <p className="crumbs"><Link to="/programme">EAGLE Africa Track</Link>{" "}/ Fees &amp; funding</p>
          <div className="head">
            <h1>Fees and funding</h1>
            <p className="lede">
              One flat fee per firm covers the full twelve months. Fees are in US dollars; Ghana cedi invoices use the rate on the invoice date.
            </p>
          </div>
          <div className="tbl-wrap">
            <table>
              <thead><tr><th>Participation</th><th>Fee</th><th>Cedi guide</th></tr></thead>
              <tbody className="tnum">
                <tr><th>One executive</th><td>US$6,900</td><td>About GHS 81,100</td></tr>
                <tr><th>Up to two executives</th><td>US$9,800</td><td>About GHS 115,200</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: "10px" }}>Cedi guide uses GHS 11.75 to US$1 (August 2026).</p>
          <div className="grid g2" style={{ marginTop: "48px" }}>
            <div className="card" style={{ padding: "32px" }}>
              <h3>Included</h3>
              <ul className="ticks">
                <li>Four in-person intensives and 12 virtual clinics</li>
                <li>Peer groups and expert advisory access</li>
                <li>A one-year advisory board, meeting quarterly</li>
                <li>One African market visit programme</li>
                <li>E-learning library and professional fees</li>
                <li>Training discounts for your team</li>
              </ul>
            </div>
            <div className="card" style={{ padding: "32px" }}>
              <h3>Not included</h3>
              <ul className="ticks"><li>Travel and accommodation for the market visit</li><li>Travel to the intensives</li></ul>
              <h3 style={{ marginTop: "18px" }}>Paid by your firm</h3>
              <p>
                Invoices can be issued in the firm's name. We can provide a letter for your board or finance team setting out what the fee covers.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="section bg-paper">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="stack"><h2>Funded places for promising founders</h2></div>
          <div className="stack">
            <p className="lede">
              EAGLE is working with development partners and corporate sponsors to fund places for high-potential founders from underserved segments. Where places are available, they are awarded on the admission criteria plus need. Details are shared at interview.
            </p>
            <p><Link to="/partner" className="link">Interested in funding places? Partner with us</Link></p>
          </div>
        </div>
      </div>
    </section>
  )
}
