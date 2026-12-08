import { createFileRoute } from '@tanstack/react-router'
import { SignOutLink } from '#/components/forms'
import { requireRole } from '#/lib/session'
import { Portal, PortalPanel, PortalTab } from '#/components/portal'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/eagle-portal')({
  beforeLoad: () => requireRole('eagle'),
  head: () => ({ meta: [{ title: "EAGLE portal · EAGLE Academy" }] }),
  component: EaglePortalPage,
})

function EaglePortalPage() {
  const { user } = Route.useRouteContext()
  return (
    <section data-page="eagle-portal">
      <div className="section">
        <div className="wrap">
          <p className="crumbs"><Link to="/eagle-login">EAGLE login</Link>{" "}/ EAGLE portal (preview)</p>
          <div className="head">
            <h1>EAGLE portal</h1>
            <p className="lede">
              Your learning resources, notices and progress through the EAGLE Africa Track. Items below are examples of what the portal will hold.
            </p>
          </div>
          <Portal initial="eg-learn" className="portal">
            <div className="p-side" role="tablist" aria-label="EAGLE portal sections">
              <div className="p-who">Signed in as<br /><b>{user.name}</b></div>
              {" "}
              <PortalTab panel="eg-learn">Learning resources</PortalTab>
              {" "}
              <PortalTab panel="eg-notices">Notices</PortalTab>
              {" "}
              <PortalTab panel="eg-outputs">My outputs</PortalTab>
              {" "}
              <PortalTab panel="eg-prosp">Prospectus</PortalTab>
              {" "}
              <SignOutLink role="eagle" className="signout link" style={{ padding: "10px 12px" }}>Sign out</SignOutLink>
            </div>
            <div>
              <PortalPanel className="p-panel" id="eg-learn">
                <h2>Learning resources</h2>
                <p className="p-example">Example list. Resources open phase by phase.</p>
                <div className="res-list">
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24">
                        <rect x="5" y="3" width="14" height="18" rx="1" />
                        <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
                      </svg>
                    </div>
                    <div><b>Pre-reading: why firms outgrow their founders</b><span>Short reading before the Phase I intensive</span></div>
                    <span className="fmt">Reading</span>
                  </div>
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="1" /><path d="M4 10h16M10 10v10" /></svg>
                    </div>
                    <div><b>Decision-rights mapping template</b><span>Map who decides what in your firm today</span></div>
                    <span className="fmt">Template</span>
                  </div>
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="1" /><path d="M4 10h16M10 10v10" /></svg>
                    </div>
                    <div><b>Executive dashboard template</b><span>Monthly figures your board and lenders will ask for</span></div>
                    <span className="fmt">Template</span>
                  </div>
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24">
                        <rect x="5" y="3" width="14" height="18" rx="1" />
                        <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
                      </svg>
                    </div>
                    <div><b>Advisory board charter template</b><span>A starting draft for your Phase III charter</span></div>
                    <span className="fmt">Template</span>
                  </div>
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="1" /><path d="M4 10h16M10 10v10" /></svg>
                    </div>
                    <div><b>Delegation matrix template</b><span>Set authority limits by role and value</span></div>
                    <span className="fmt">Template</span>
                  </div>
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24">
                        <rect x="5" y="3" width="14" height="18" rx="1" />
                        <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
                      </svg>
                    </div>
                    <div><b>Succession plan template</b><span>Phase IV continuity and leadership plan</span></div>
                    <span className="fmt">Template</span>
                  </div>
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="1" /><path d="M12 16v4M8 20h8" /></svg>
                    </div>
                    <div><b>Recorded clinics</b><span>Catch up on monthly virtual clinics</span></div>
                    <span className="fmt">Video</span>
                  </div>
                </div>
              </PortalPanel>
              <PortalPanel className="p-panel" id="eg-notices">
                <h2>Notices</h2>
                <p className="p-example">Example notices.</p>
                <div className="notice-item">
                  <b>Welcome to cohort one</b>
                  <span className="muted">Your Phase I preparation pack will be posted here after enrolment.</span>
                  <small>Admissions</small>
                </div>
                <div className="notice-item">
                  <b>Bring your numbers</b>
                  <span className="muted">Please bring your last two years of management accounts to the first intensive.</span>
                  <small>Programme team</small>
                </div>
              </PortalPanel>
              <PortalPanel className="p-panel" id="eg-outputs">
                <h2>My outputs</h2>
                <p className="p-example">Example progress.</p>
                <div className="res-list">
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24">
                        <rect x="5" y="3" width="14" height="18" rx="1" />
                        <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
                      </svg>
                    </div>
                    <div><b>Transformation Baseline Report</b><span>Phase I</span></div>
                    <span className="status now">In progress</span>
                  </div>
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24">
                        <rect x="5" y="3" width="14" height="18" rx="1" />
                        <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
                      </svg>
                    </div>
                    <div><b>Strategic Growth Framework and Financial Governance Roadmap</b><span>Phase II</span></div>
                    <span className="status next">Not started</span>
                  </div>
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24">
                        <rect x="5" y="3" width="14" height="18" rx="1" />
                        <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
                      </svg>
                    </div>
                    <div><b>Advisory Board Charter and Governance Transition Roadmap</b><span>Phase III</span></div>
                    <span className="status next">Not started</span>
                  </div>
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24">
                        <rect x="5" y="3" width="14" height="18" rx="1" />
                        <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
                      </svg>
                    </div>
                    <div><b>Institutionalisation Blueprint and Succession Plan</b><span>Phase IV</span></div>
                    <span className="status next">Not started</span>
                  </div>
                </div>
              </PortalPanel>
              <PortalPanel className="p-panel" id="eg-prosp">
                <h2>Prospectus</h2>
                <p className="muted">
                  The EAGLE Africa Track prospectus covers the four phases, admission criteria, fees and key dates for cohort one.
                </p>
                <div className="btns">
                  <Link to="/prospectus" className="btn">Get the prospectus</Link>
                  <Link to="/curriculum" className="btn ghost">View the curriculum</Link>
                </div>
              </PortalPanel>
            </div>
          </Portal>
        </div>
      </div>
    </section>
  )
}
