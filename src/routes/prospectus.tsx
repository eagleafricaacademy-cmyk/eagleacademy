import { createFileRoute } from '@tanstack/react-router'
import { SimpleForm } from '#/components/forms'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/prospectus')({
  head: () => ({ meta: [{ title: "Request the prospectus · EAGLE Academy" }] }),
  component: ProspectusPage,
})

function ProspectusPage() {
  return (
    <section data-page="prospectus">
      <div className="section">
        <div className="wrap contact-grid">
          <div>
            <div className="head">
              <h1>Request the prospectus</h1>
              <p className="lede">The prospectus covers the four phases, admission criteria, fees and key dates for cohort one.</p>
            </div>
            <SimpleForm className="form" id="prospForm" noValidate success={
                <div className="success" id="prospOk">
                  <h3>The prospectus is on its way</h3>
                  <p>
                    Check your inbox for an email from admissions. If you would like to talk it through,{" "}
                    <Link to="/contact">book a call with admissions</Link>
                    .
                  </p>
                </div>
              }>
              <div className="field">
                <label htmlFor="pName">Full name</label>
                <input id="pName" type="text" autoComplete="name" required />
                <span className="err">Please add your name.</span>
              </div>
              <div className="field">
                <label htmlFor="pEmail">Work email</label>
                <input id="pEmail" type="email" autoComplete="email" required />
                <span className="err">Please check the email address.</span>
              </div>
              <div className="field">
                <label htmlFor="pCo">Company and role</label>
                <input id="pCo" type="text" placeholder="e.g. Asante Foods, Managing Director" required />
                <span className="err">Please add your company and role.</span>
              </div>
              <div className="field">
                <label htmlFor="pPhone">Phone or WhatsApp{" "}<span className="hint">(optional)</span></label>
                <input id="pPhone" type="tel" autoComplete="tel" />
              </div>
              <div className="field">
                <label className="check"><input id="pConsent" type="checkbox" />{" "}Send me faculty notes once a month (optional).</label>
              </div>
              <div><button className="btn" type="submit">Send me the prospectus</button></div>
            </SimpleForm>
          </div>
          <aside className="details">
            <div><span>Inside the prospectus</span></div>
            <ul className="ticks small">
              <li>The four phases and their outputs</li>
              <li>Who the programme is for</li>
              <li>Faculty profiles</li>
              <li>Fees, inclusions and funded places</li>
              <li>Key dates for cohort one</li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
