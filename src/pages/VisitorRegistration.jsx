import { useState } from 'react'
import './VisitorRegistration.css'
import { saveLocalSubmission } from '../utils/localSubmissions'

export default function VisitorRegistration() {
  const [submissionMessage, setSubmissionMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const from = form.elements.stayFrom.value
    const to = form.elements.stayTo.value
    const endDate = form.elements.stayTo
    endDate.setCustomValidity('')
    if (from && to && from > to) {
      endDate.setCustomValidity('The end date must be on or after the start date.')
      endDate.reportValidity()
      setSubmissionMessage('Check the duration dates and try again.')
      return
    }
    try {
      saveLocalSubmission('visitor-registration', form)
      setSubmissionMessage('Saved in this browser. Your form was not sent.')
    } catch {
      setSubmissionMessage('Could not save this form in local storage.')
    }
  }

  return (
    <section className="legacy-visitor-registration" aria-labelledby="visitor-registration-title">
      <h1 id="visitor-registration-title" className="legacy-visitor-registration-heading">
        Intimation Form For Visitors
      </h1>

      <div className="legacy-visitor-registration-copy">
        <h2>
          Preliminary Intimation Form<br />
          Myanmar Fishery and Livestock Fair - 2003<br />
          Organizing Committee
        </h2>
        <p>(This form is intended to indicate the interest in participating in Myanmar Fishery and Livestock Fair - 2003 and is not binding)</p>
      </div>

      <h3 className="legacy-visitor-registration-section-title">A. For Visitors</h3>

      <form
        className="legacy-visitor-registration-form"
        onSubmit={handleSubmit}
        onInvalid={() => setSubmissionMessage('Please complete the required fields and correct any highlighted values.')}
        onChange={() => setSubmissionMessage('')}
      >
        <p className="legacy-visitor-registration-intent">
          We intend to visit <strong>Myanmar Fishery and Livestock Fair - 2003</strong>
        </p>

        <div className="legacy-visitor-registration-number">
          <label htmlFor="visitor-count">(1) Number of visitors :</label>
          <input id="visitor-count" name="visitorCount" type="number" min="1" step="1" required />
        </div>

        <div className="legacy-visitor-registration-duration">
          <label htmlFor="stay-from">(2) Duration of stay : From</label>
          <input id="stay-from" name="stayFrom" type="date" required />
          <label htmlFor="stay-to">to</label>
          <input id="stay-to" name="stayTo" type="date" required onChange={(event) => event.currentTarget.setCustomValidity('')} />
          <label htmlFor="stay-days">Days</label>
          <input id="stay-days" name="stayDays" type="number" min="1" step="1" required />
        </div>

        <label className="legacy-visitor-registration-field">
          <span>Name of Contact Person</span>
          <input name="contactPerson" type="text" minLength={2} required />
        </label>

        <label className="legacy-visitor-registration-field">
          <span>Company / Organization</span>
          <input name="organization" type="text" required />
        </label>

        <label className="legacy-visitor-registration-field">
          <span>Address :</span>
          <textarea name="address" rows="5" minLength={5} required />
        </label>

        <label className="legacy-visitor-registration-field">
          <span>E-mail Address :</span>
          <input name="email" type="email" required />
        </label>

        <label className="legacy-visitor-registration-field">
          <span>Telephone No.</span>
          <input name="telephone" type="tel" pattern="[0-9+() /-]{6,32}" title="Enter a valid telephone number." required />
        </label>

        <label className="legacy-visitor-registration-field">
          <span>Fax No.</span>
          <input name="fax" type="text" pattern="[0-9+() /-]{6,32}" title="Enter a valid fax number." />
        </label>

        <div className="legacy-visitor-registration-submit">
          <button type="submit">Submit</button>
        </div>
        {submissionMessage && <p className="legacy-visitor-registration-message" role="status">{submissionMessage}</p>}
      </form>
    </section>
  )
}
