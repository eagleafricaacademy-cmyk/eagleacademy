import { NewsletterForm } from '#/components/forms'
import { MobileBar } from '#/components/layout'
import { Link } from '@tanstack/react-router'

export function SiteBottom() {
  return (
    <>
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link to="/" activeOptions={{ exact: true }} className="brand">
              <svg viewBox="0 0 172 204" style={{ width: "30px" }}><use href="#crest-dark" /></svg>
              <span className="wordmark" style={{ color: "var(--white)" }}>EAGLE</span>
            </Link>
            {" "}
            <p>Executive Academy for Governance &amp; Leadership Excellence</p>
            <p style={{ marginTop: "22px", color: "var(--white)", fontWeight: "600" }}>Our monthly newsletter on governance and growth.</p>
            <NewsletterForm className="news" noValidate>
              <label htmlFor="nEmail" style={{ position: "absolute", left: "-9999px" }}>Your email</label>
              <input id="nEmail" type="email" placeholder="Your email" required />
              <button className="btn light" type="submit">Join</button>
            </NewsletterForm>
          </div>
          <div>
            <h4>Programme</h4>
            <ul>
              <li><Link to="/programme">EAGLE Africa Track</Link></li>
              <li><Link to="/curriculum">Curriculum</Link></li>
              <li><Link to="/admissions">Admissions</Link></li>
              <li><Link to="/fees">Fees &amp; funding</Link></li>
              <li><Link to="/faq">FAQs</Link></li>
            </ul>
          </div>
          <div>
            <h4>Academy</h4>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/faculty">Faculty</Link></li>
              <li><Link to="/courses">Short courses</Link></li>
              <li><Link to="/advisory">Advisory</Link></li>
              <li><Link to="/insights">Insights</Link></li>
            </ul>
          </div>
          <div>
            <h4>Connect</h4>
            <ul>
              <li><Link to="/partner">Partner with us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/prospectus">Prospectus</Link></li>
              <li><Link to="/apply">Apply</Link></li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© 2026 EAGLE, Executive Academy for Governance &amp; Leadership Excellence</span>
          <span>Accra, Ghana</span>
          <span>Privacy</span>
          <span>Terms</span>
          <span>Accessibility</span>
        </div>
      </div>
    </footer>
    <MobileBar className="mbar">
      <div className="btns">
        <Link to="/contact" className="btn ghost">Connect</Link>
        <Link to="/apply" className="btn ember">Apply</Link>
      </div>
    </MobileBar>
    </>
  )
}
