import { createFileRoute } from '@tanstack/react-router'
import { LoginForm } from '#/components/forms'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/eagle-login')({
  head: () => ({ meta: [{ title: "EAGLE login · EAGLE Academy" }] }),
  component: EagleLoginPage,
})

function EagleLoginPage() {
  return (
    <section data-page="eagle-login">
      <div className="section">
        <div className="wrap">
          <div className="head">
            <h1>EAGLE login</h1>
            <p className="lede">For founders and executives taking part in the EAGLE Africa Track.</p>
          </div>
          <div className="login-grid">
            <LoginForm to="/eagle-portal" className="login-card" id="eagleLoginForm" noValidate>
              <div className="field">
                <label htmlFor="eagleEmail">Email</label>
                <input id="eagleEmail" type="email" autoComplete="username" required />
                <span className="err">Please check the email address.</span>
              </div>
              <div className="field">
                <label htmlFor="eaglePass">Password</label>
                <input id="eaglePass" type="password" autoComplete="current-password" required />
                <span className="err">Please enter your password.</span>
              </div>
              <div><button className="btn" type="submit">Sign in</button></div>
              <p className="login-note">
                Sign-in opens with cohort one. Until then, this preview shows what the EAGLE portal will contain. Nothing you type here is stored or sent.
              </p>
              <p className="switch"><Link to="/eagle-portal" className="link">Preview the EAGLE portal</Link></p>
            </LoginForm>
            <aside className="login-side">
              <h3>Inside the EAGLE portal</h3>
              <ul className="ticks">
                <li>Learning resources and templates for each phase</li>
                <li>Notices and session reminders</li>
                <li>The programme prospectus</li>
                <li>Your phase outputs and progress</li>
              </ul>
              <p className="switch muted">EAGLE faculty and staff should use the{" "}<Link to="/staff-login">Staff login</Link>.</p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}
