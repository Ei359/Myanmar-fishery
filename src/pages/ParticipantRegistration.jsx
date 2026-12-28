import { useState } from 'react'
import './ParticipantRegistration.css'
import { saveLocalSubmission } from '../utils/localSubmissions'

export default function ParticipantRegistration() {
  const [submissionMessage, setSubmissionMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const hasExhibit = Array.from(form.querySelectorAll('input[name^="exhibit"]'))
      .some((input) => input.value.trim())
    if (!hasExhibit) {
      setSubmissionMessage('Enter at least one exhibit before saving this form.')
      form.querySelector('input[name="exhibit1"]').focus()
      return
    }
    if (!form.elements.indoorSpace.checked && !form.elements.outdoorSpace.checked) {
      setSubmissionMessage('Choose indoor space, outdoor space, or both before saving.')
      form.elements.indoorSpace.focus()
      return
    }
    try {
      saveLocalSubmission('participant-registration', form)
      setSubmissionMessage('Saved in this browser. Your form was not sent.')
    } catch {
      setSubmissionMessage('Could not save this form in local storage.')
    }
  }

  return (
    <section className="legacy-participant-registration" aria-labelledby="participant-registration-title">
      <h1 id="participant-registration-title" className="legacy-participant-registration-heading">
        Intimation Form For Participants
      </h1>

      <div className="legacy-participant-registration-copy">
        <h2>
          Preliminary Intimation Form<br />
          Myanmar Fishery and Livestock Fair - 2003<br />
          Organizing Committee
        </h2>
        <p>(This form is intended to indicate the interest in participating in Myanmar Fishery and Livestock Fair - 2003 and is not binding)</p>
      </div>

      <h3 className="legacy-participant-registration-section-title">A. For Participants</h3>

      <form
        className="legacy-participant-registration-form"
        onSubmit={handleSubmit}
        onInvalid={() => setSubmissionMessage('Please complete the required fields and correct any highlighted values.')}
        onChange={() => setSubmissionMessage('')}
      >
        <p className="legacy-participant-registration-intent">
          We intend to participate in <strong>Myanmar Fishery and Livestock Fair - 2003</strong> as an exhibitor and would like to display the following exhibits.
        </p>

        <div className="legacy-participant-registration-exhibits">
          {[1, 2, 3, 4].map((number) => (
            <label key={number} htmlFor={`exhibit-${number}`}>
              <span>({number})</span>
              <input id={`exhibit-${number}`} name={`exhibit${number}`} type="text" />
            </label>
          ))}
        </div>

        <p className="legacy-participant-registration-required">Required -</p>

        <div className="legacy-participant-registration-booths">
          <span>Exhibiting booths :</span>
          <div>
            <label htmlFor="indoor-space">Indoor space :</label>
            <input id="indoor-space" name="indoorSpace" type="checkbox" />
            <label htmlFor="outdoor-space">Outdoor space :</label>
            <input id="outdoor-space" name="outdoorSpace" type="checkbox" />
          </div>
        </div>

        <label className="legacy-participant-registration-field">
          <span>Name of Contact Person:</span>
          <input name="contactPerson" type="text" minLength={2} required />
        </label>

        <label className="legacy-participant-registration-field">
          <span>Company / Organization:</span>
          <input name="organization" type="text" required />
        </label>

        <label className="legacy-participant-registration-field">
          <span>Address :</span>
          <textarea name="address" rows="5" minLength={5} required />
        </label>

        <label className="legacy-participant-registration-field">
          <span>E-mail Address :</span>
          <input name="email" type="email" required />
        </label>

        <label className="legacy-participant-registration-field">
          <span>Telephone No.</span>
          <input name="telephone" type="tel" pattern="[0-9+() /-]{6,32}" title="Enter a valid telephone number." required />
        </label>

        <label className="legacy-participant-registration-field">
          <span>Fax No.</span>
          <input name="fax" type="text" pattern="[0-9+() /-]{6,32}" title="Enter a valid fax number." />
        </label>

        <div className="legacy-participant-registration-submit">
          <button type="submit">Submit</button>
        </div>
        {submissionMessage && <p className="legacy-participant-registration-message" role="status">{submissionMessage}</p>}
      </form>
    </section>
  )
}
