import { createFileRoute } from '@tanstack/react-router'
import { SignOutLink } from '#/components/forms'
import { requireRole } from '#/lib/session'
import { Portal, PortalPanel, PortalTab } from '#/components/portal'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/staff-portal')({
  beforeLoad: () => requireRole('staff'),
  head: () => ({ meta: [{ title: "Staff portal · EAGLE Academy" }] }),
  component: StaffPortalPage,
})

function StaffPortalPage() {
  const { user } = Route.useRouteContext()
  return (
    <section data-page="staff-portal">
      <div className="section">
        <div className="wrap">
          <p className="crumbs"><Link to="/staff-login">Staff login</Link>{" "}/ Staff portal (preview)</p>
          <div className="head">
            <h1>Staff portal</h1>
            <p className="lede">
              Everything faculty and the programme team need to run each phase. Items below are examples of what the portal will hold.
            </p>
          </div>
          <Portal initial="st-res" className="portal">
            <div className="p-side" role="tablist" aria-label="Staff portal sections">
              <div className="p-who">Signed in as<br /><b>{user.name}</b></div>
              {" "}
              <PortalTab panel="st-res">Teaching resources</PortalTab>
              {" "}
              <PortalTab panel="st-eagles">The EAGLEs</PortalTab>
              {" "}
              <PortalTab panel="st-sched">Schedule</PortalTab>
              {" "}
              <PortalTab panel="st-notices">Notices</PortalTab>
              {" "}
              <SignOutLink role="staff" className="signout link" style={{ padding: "10px 12px" }}>Sign out</SignOutLink>
            </div>
            <div>
              <PortalPanel className="p-panel" id="st-res">
                <h2>Teaching resources</h2>
                <p className="p-example">Example list. Files are added by the programme team.</p>
                <div className="res-list">
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24">
                        <rect x="5" y="3" width="14" height="18" rx="1" />
                        <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
                      </svg>
                    </div>
                    <div>
                      <b>Phase I session plan</b>
                      <span>Governance review, founder-dependency audit and decision-rights mapping</span>
                    </div>
                    <span className="fmt">Plan</span>
                  </div>
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="1" /><path d="M12 16v4M8 20h8" /></svg>
                    </div>
                    <div><b>Phase I intensive slides</b><span>Day one and day two decks in the EAGLE template</span></div>
                    <span className="fmt">Slides</span>
                  </div>
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="12" rx="1" /><path d="M9 8V5h6v3" /></svg>
                    </div>
                    <div>
                      <b>Case: the founder who could not take leave</b>
                      <span>Teaching case on key-person risk, with facilitator notes</span>
                    </div>
                    <span className="fmt">Case</span>
                  </div>
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24">
                        <rect x="5" y="3" width="14" height="18" rx="1" />
                        <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
                      </svg>
                    </div>
                    <div><b>Phase II session plan</b><span>Growth strategy, executive dashboard and capital readiness</span></div>
                    <span className="fmt">Plan</span>
                  </div>
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="1" /><path d="M12 16v4M8 20h8" /></svg>
                    </div>
                    <div><b>Board design workshop slides</b><span>Phase III advisory board design and charter drafting</span></div>
                    <span className="fmt">Slides</span>
                  </div>
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="1" /><path d="M4 10h16M10 10v10" /></svg>
                    </div>
                    <div><b>Phase output marking rubric</b><span>How to review each firm's phase outputs</span></div>
                    <span className="fmt">Rubric</span>
                  </div>
                  <div className="res">
                    <div className="icon">
                      <svg viewBox="0 0 24 24">
                        <rect x="5" y="3" width="14" height="18" rx="1" />
                        <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
                      </svg>
                    </div>
                    <div><b>Clinic facilitation guide</b><span>Running the monthly virtual clinics and peer groups</span></div>
                    <span className="fmt">Guide</span>
                  </div>
                </div>
              </PortalPanel>
              <PortalPanel className="p-panel" id="st-eagles">
                <h2>The EAGLEs</h2>
                <p className="p-example">
                  Profiles of cohort one appear here once firms enrol. The cards below show the layout with example entries.
                </p>
                <div className="grid g3">
                  <div className="prof">
                    <span className="p-example">Example</span>
                    <h3>Founder &amp; CEO</h3>
                    <p className="muted small">Agribusiness · Accra · 11 years trading</p>
                    <div className="row"><span>Board status</span><b>Informal</b></div>
                    <div className="row"><span>Second executive</span><b>Finance lead</b></div>
                    <div className="row"><span>Phase</span><b>I of IV</b></div>
                    <div className="meter" aria-label="Progress 20%"><i style={{ width: "20%" }} /></div>
                  </div>
                  <div className="prof">
                    <span className="p-example">Example</span>
                    <h3>Managing Director</h3>
                    <p className="muted small">Logistics · Tema · 8 years trading</p>
                    <div className="row"><span>Board status</span><b>None</b></div>
                    <div className="row"><span>Second executive</span><b>None</b></div>
                    <div className="row"><span>Phase</span><b>I of IV</b></div>
                    <div className="meter" aria-label="Progress 15%"><i style={{ width: "15%" }} /></div>
                  </div>
                  <div className="prof">
                    <span className="p-example">Example</span>
                    <h3>Executive Chair</h3>
                    <p className="muted small">Construction · Kumasi · 14 years trading</p>
                    <div className="row"><span>Board status</span><b>Advisory</b></div>
                    <div className="row"><span>Second executive</span><b>COO</b></div>
                    <div className="row"><span>Phase</span><b>I of IV</b></div>
                    <div className="meter" aria-label="Progress 25%"><i style={{ width: "25%" }} /></div>
                  </div>
                </div>
              </PortalPanel>
              <PortalPanel className="p-panel" id="st-sched">
                <h2>Schedule</h2>
                <div className="tbl-wrap">
                  <table className="kv">
                    <tbody>
                      <tr><td>Phase I intensive, Accra</td><td><span className="tba">Dates to follow</span></td></tr>
                      <tr><td>Monthly virtual clinics</td><td>First week of each month</td></tr>
                      <tr><td>Peer group check-ins</td><td>Fortnightly</td></tr>
                      <tr><td>Faculty planning meeting</td><td><span className="tba">Dates to follow</span></td></tr>
                    </tbody>
                  </table>
                </div>
              </PortalPanel>
              <PortalPanel className="p-panel" id="st-notices">
                <h2>Notices</h2>
                <p className="p-example">Example notices.</p>
                <div className="notice-item">
                  <b>Phase I materials due</b>
                  <span className="muted">Please upload final session plans two weeks before the first intensive.</span>
                  <small>From the Rector's office</small>
                </div>
                <div className="notice-item">
                  <b>Specialist bench</b>
                  <span className="muted">Send names of law, audit and HR specialists you would like to invite.</span>
                  <small>Programme team</small>
                </div>
              </PortalPanel>
            </div>
          </Portal>
        </div>
      </div>
    </section>
  )
}
