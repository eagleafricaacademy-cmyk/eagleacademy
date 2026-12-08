import { createFileRoute } from '@tanstack/react-router'
import { ApplyNav, ApplyProgress, ApplyReview, ApplyStep, ApplyStepLabel, ApplyWizard, SecondExec } from '#/components/apply'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/apply')({
  head: () => ({ meta: [{ title: "Apply · EAGLE Academy" }] }),
  component: ApplyPage,
})

function ApplyPage() {
  return (
    <section data-page="apply">
      <div className="section">
        <div className="wrap" style={{ maxWidth: "820px" }}>
          <p className="crumbs"><Link to="/programme">EAGLE Africa Track</Link>{" "}/ Apply</p>
          <div className="head">
            <h1>Apply for cohort one</h1>
            <p className="lede">Six short steps. About 30 minutes. Your answers are saved on this device as you go.</p>
          </div>
          <ApplyWizard id="applyForm" noValidate success={
              <div className="success" id="applyOk">
                <h3>Application received</h3>
                <p>
                  Thank you. We have your application for cohort one. Admissions will contact you within five working days to arrange an interview.
                </p>
                <div className="btns"><Link to="/programme" className="btn ghost">Back to the programme</Link></div>
              </div>
            }>
            <ApplyProgress steps={6} className="progress" id="prog" aria-hidden="true" />
            <ApplyStepLabel className="step-label" id="stepLabel" aria-live="polite" />
            <ApplyStep step={1} className="apply-step" data-step="1">
              <h2 style={{ fontSize: "30px" }}>About you</h2>
              <div className="row2">
                <div className="field">
                  <label htmlFor="aName">Full name</label>
                  <input id="aName" type="text" required />
                  <span className="err">Please add your name.</span>
                </div>
                <div className="field">
                  <label htmlFor="aRole">Role</label>
                  <input id="aRole" type="text" placeholder="e.g. Founder and CEO" required />
                  <span className="err">Please add your role.</span>
                </div>
              </div>
              <div className="row2">
                <div className="field">
                  <label htmlFor="aEmail">Email</label>
                  <input id="aEmail" type="email" required />
                  <span className="err">Please check the email address.</span>
                </div>
                <div className="field">
                  <label htmlFor="aPhone">Phone or WhatsApp</label>
                  <input id="aPhone" type="tel" required />
                  <span className="err">Please add a phone number.</span>
                </div>
              </div>
              <div className="row2">
                <div className="field">
                  <label htmlFor="aLinked">LinkedIn profile{" "}<span className="hint">(optional)</span></label>
                  <input id="aLinked" type="url" placeholder="https://" />
                </div>
                <div className="field">
                  <label htmlFor="aYears">Years with the firm</label>
                  <input id="aYears" type="number" min="0" max="80" required />
                  <span className="err">Please add a number.</span>
                </div>
              </div>
            </ApplyStep>
            <ApplyStep step={2} className="apply-step" data-step="2">
              <h2 style={{ fontSize: "30px" }}>About the firm</h2>
              <div className="row2">
                <div className="field">
                  <label htmlFor="fName">Firm name</label>
                  <input id="fName" type="text" required />
                  <span className="err">Please add the firm's name.</span>
                </div>
                <div className="field">
                  <label htmlFor="fCountry">Country</label>
                  <input id="fCountry" type="text" defaultValue="Ghana" required />
                  <span className="err">Please add the country.</span>
                </div>
              </div>
              <div className="row2">
                <div className="field">
                  <label htmlFor="fSector">Sector</label>
                  <select id="fSector" required>
                    <option value="">Choose a sector</option>
                    <option>Agribusiness</option>
                    <option>Technology</option>
                    <option>Fintech</option>
                    <option>Construction</option>
                    <option>Logistics</option>
                    <option>FMCG</option>
                    <option>Other</option>
                  </select>
                  <span className="err">Please choose a sector.</span>
                </div>
                <div className="field">
                  <label htmlFor="fYear">Year founded</label>
                  <input id="fYear" type="number" min="1900" max="2026" required />
                  <span className="err">Please add the year.</span>
                </div>
              </div>
              <div className="row2">
                <div className="field">
                  <label htmlFor="fStaff">Number of employees</label>
                  <select id="fStaff" required>
                    <option value="">Choose a range</option>
                    <option>Under 20</option>
                    <option>20 to 49</option>
                    <option>50 to 99</option>
                    <option>100 to 249</option>
                    <option>250 or more</option>
                  </select>
                  <span className="err">Please choose a range.</span>
                </div>
                <div className="field">
                  <label htmlFor="fRev">Annual revenue (US$)</label>
                  <select id="fRev" required>
                    <option value="">Choose a band</option>
                    <option>Under 250,000</option>
                    <option>250,000 to 1 million</option>
                    <option>1 to 5 million</option>
                    <option>5 to 15 million</option>
                    <option>Over 15 million</option>
                  </select>
                  <span className="err">Please choose a band.</span>
                </div>
              </div>
              <div className="field">
                <label htmlFor="fOwn">Ownership structure</label>
                <input id="fOwn" type="text" placeholder="e.g. Founder 70%, two partners 15% each" required />
                <span className="err">Please describe the ownership.</span>
              </div>
            </ApplyStep>
            <ApplyStep step={3} className="apply-step" data-step="3">
              <h2 style={{ fontSize: "30px" }}>Governance today</h2>
              <fieldset className="field">
                <legend>Board status</legend>
                <div className="radios">
                  <label><input type="radio" name="gBoard" value="None" required />{" "}None</label>
                  <label><input type="radio" name="gBoard" value="Informal" />{" "}Informal</label>
                  <label><input type="radio" name="gBoard" value="Advisory" />{" "}Advisory</label>
                  <label><input type="radio" name="gBoard" value="Formal" />{" "}Formal</label>
                </div>
                <span className="err">Please choose one.</span>
              </fieldset>
              <fieldset className="field">
                <legend>Is there a dedicated finance lead?</legend>
                <div className="radios">
                  <label><input type="radio" name="gFin" value="Yes" required />{" "}Yes</label>
                  <label><input type="radio" name="gFin" value="No" />{" "}No</label>
                </div>
                <span className="err">Please choose one.</span>
              </fieldset>
              <fieldset className="field">
                <legend>Are the accounts audited?</legend>
                <div className="radios">
                  <label><input type="radio" name="gAudit" value="Yes" required />{" "}Yes</label>
                  <label><input type="radio" name="gAudit" value="No" />{" "}No</label>
                </div>
                <span className="err">Please choose one.</span>
              </fieldset>
              <div className="field">
                <label htmlFor="gDecide">Who makes the main decisions today?</label>
                <textarea id="gDecide" required />
                <span className="err">Please add a short answer.</span>
              </div>
            </ApplyStep>
            <ApplyStep step={4} className="apply-step" data-step="4">
              <h2 style={{ fontSize: "30px" }}>Your aims</h2>
              <div className="field">
                <label htmlFor="aimChange">
                  What do you want to change in the firm?{" "}
                  <span className="hint">(up to 300 words)</span>
                </label>
                <textarea id="aimChange" required style={{ minHeight: "170px" }} />
                <span className="err">Please add a short answer.</span>
              </div>
              <div className="field">
                <label htmlFor="aimSuccess">
                  What would success look like after twelve months?{" "}
                  <span className="hint">(up to 200 words)</span>
                </label>
                <textarea id="aimSuccess" required />
                <span className="err">Please add a short answer.</span>
              </div>
            </ApplyStep>
            <ApplyStep step={5} className="apply-step" data-step="5">
              <h2 style={{ fontSize: "30px" }}>Participation</h2>
              <fieldset className="field">
                <legend>How many executives will take part?</legend>
                <div className="radios">
                  <label><input type="radio" name="pCount" value="One executive (US$6,900)" required />{" "}One (US$6,900)</label>
                  <label><input type="radio" name="pCount" value="Two executives (US$9,800)" />{" "}Two (US$9,800)</label>
                </div>
                <span className="err">Please choose one.</span>
              </fieldset>
              <SecondExec className="row2" id="secondExec">
                <div className="field">
                  <label htmlFor="sName">Second executive's name</label>
                  <input id="sName" type="text" />
                  <span className="err">Please add a name.</span>
                </div>
                <div className="field">
                  <label htmlFor="sRole">Their role</label>
                  <input id="sRole" type="text" />
                  <span className="err">Please add a role.</span>
                </div>
              </SecondExec>
              <fieldset className="field">
                <legend>How will the fee be paid?</legend>
                <div className="radios">
                  <label><input type="radio" name="pPay" value="Paid by the firm" required />{" "}Paid by the firm</label>
                  <label><input type="radio" name="pPay" value="Applying for a funded place" />{" "}Applying for a funded place</label>
                </div>
                <span className="err">Please choose one.</span>
              </fieldset>
            </ApplyStep>
            <ApplyStep step={6} className="apply-step" data-step="6">
              <h2 style={{ fontSize: "30px" }}>Review and submit</h2>
              <ApplyReview className="review" id="review" />
              <div className="field">
                <label className="check">
                  <input id="aConsent" type="checkbox" required />
                  {" "}I agree that EAGLE may use this information to assess my application.
                </label>
                <span className="err">Please tick to continue.</span>
              </div>
            </ApplyStep>
            <ApplyNav className="apply-nav" />
          </ApplyWizard>
        </div>
      </div>
    </section>
  )
}
