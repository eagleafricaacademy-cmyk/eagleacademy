import { createFileRoute } from '@tanstack/react-router'
import { CopyButton, SimpleForm, TopicSelect } from '#/components/forms'

export const Route = createFileRoute('/contact')({
  validateSearch: (search: Record<string, unknown>): { topic?: string } =>
    typeof search.topic === 'string' ? { topic: search.topic } : {},
  head: () => ({ meta: [{ title: "Contact · EAGLE Academy" }] }),
  component: ContactPage,
})

function ContactPage() {
  return (
    <section data-page="contact">
      <div className="section">
        <div className="wrap">
          <div className="head"><h1>Get in touch</h1><p className="lede">We reply within two working days.</p></div>
          <div className="contact-grid">
            <div>
              <SimpleForm className="form" id="contactForm" noValidate success={
                  <div className="success" id="contactOk">
                    <h3>Thank you</h3>
                    <p>Your message has reached the right team, and we will reply within two working days.</p>
                  </div>
                }>
                <div className="row2">
                  <div className="field">
                    <label htmlFor="cName">Name</label>
                    <input id="cName" type="text" autoComplete="name" required />
                    <span className="err">Please add your name.</span>
                  </div>
                  <div className="field">
                    <label htmlFor="cEmail">Email</label>
                    <input id="cEmail" type="email" autoComplete="email" required />
                    <span className="err">Please check the email address.</span>
                  </div>
                </div>
                <div className="row2">
                  <div className="field">
                    <label htmlFor="cPhone">Phone or WhatsApp{" "}<span className="hint">(optional)</span></label>
                    <input id="cPhone" type="tel" autoComplete="tel" />
                  </div>
                  <div className="field">
                    <label htmlFor="cOrg">Organisation</label>
                    <input id="cOrg" type="text" autoComplete="organization" required />
                    <span className="err">Please add your organisation.</span>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="cTopic">Topic</label>
                  {" "}
                  <TopicSelect id="cTopic" required>
                    <option value="">Choose a topic</option>
                    <option>EAGLE Africa Track admissions</option>
                    <option>Short courses</option>
                    <option>Advisory</option>
                    <option>Partnerships</option>
                    <option>Media</option>
                    <option>Other</option>
                  </TopicSelect>
                  <span className="err">Please choose a topic.</span>
                </div>
                <div className="field">
                  <label htmlFor="cMsg">Message</label>
                  <textarea id="cMsg" required />
                  <span className="err">Please add a message.</span>
                </div>
                <div className="field">
                  <label className="check">
                    <input id="cConsent" type="checkbox" required />
                    {" "}I agree that EAGLE may contact me about this enquiry.
                  </label>
                  <span className="err">Please tick to let us reply.</span>
                </div>
                <div><button className="btn" type="submit">Send message</button></div>
              </SimpleForm>
            </div>
            <aside className="details">
              <div>
                <span>Admissions</span>
                <b>admissions@eagleacademy.africa{" "}<CopyButton text="admissions@eagleacademy.africa" className="copy" /></b>
              </div>
              <div>
                <span>General</span>
                <b>hello@eagleacademy.africa{" "}<CopyButton text="hello@eagleacademy.africa" className="copy" /></b>
              </div>
              <div>
                <span>Advisory and partnerships</span>
                <b>partners@eagleacademy.africa{" "}<CopyButton text="partners@eagleacademy.africa" className="copy" /></b>
              </div>
              <div><span>Location</span><b>Accra, Ghana</b></div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}
