import { createFileRoute } from '@tanstack/react-router'
import { LoginForm } from '#/components/forms'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/staff-login')({
  head: () => ({ meta: [{ title: "Staff login · EAGLE Academy" }] }),
  component: StaffLoginPage,
})

function StaffLoginPage() {
  return (
    <section data-page="staff-login">
      <div className="section">
        <div className="wrap">
          <div className="head"><h1>Staff login</h1><p className="lede">For EAGLE faculty, facilitators and the programme team.</p></div>
          <div className="login-grid">
            <LoginForm to="/staff-portal" className="login-card" id="staffLoginForm" noValidate>
              <div className="field">
                <label htmlFor="staffEmail">Email</label>
                <input id="staffEmail" type="email" autoComplete="username" required />
                <span className="err">Please check the email address.</span>
              </div>
              <div className="field">
                <label htmlFor="staffPass">Password</label>
                <input id="staffPass" type="password" autoComplete="current-password" required />
                <span className="err">Please enter your password.</span>
              </div>
              <div><button className="btn" type="submit">Sign in</button></div>
              <p className="login-note">
                Sign-in opens with cohort one. Until then, this preview shows what the staff portal will contain. Nothing you type here is stored or sent.
              </p>
              <p className="switch"><Link to="/staff-portal" className="link">Preview the staff portal</Link></p>
            </LoginForm>
            <aside className="login-side">
              <h3>Inside the staff portal</h3>
              <ul className="ticks">
                <li>Teaching resources for each phase</li>
                <li>Profiles of the EAGLEs in your cohort</li>
                <li>Session schedule and room details</li>
                <li>Notices from the Rector's office</li>
              </ul>
              <p className="switch muted">Taking part in the programme? Use the{" "}<Link to="/eagle-login">EAGLE login</Link>.</p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}
