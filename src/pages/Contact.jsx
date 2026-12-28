import { useState } from 'react'
import './Contact.css'
import { saveLocalSubmission } from '../utils/localSubmissions'

export default function Contact() {
  const [submissionMessage, setSubmissionMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    try {
      saveLocalSubmission('contact', form)
      form.reset()
      setSubmissionMessage('Saved in this browser. Your request was not sent.')
    } catch {
      setSubmissionMessage('Could not save this request in local storage.')
    }
  }

  function handleReset() {
    setSubmissionMessage('')
  }

  return (
    <section className="legacy-contact-page" aria-labelledby="contact-page-title">
      <h1 id="contact-page-title" className="legacy-contact-page-title">Contact Us</h1>

      <div className="legacy-contact-page-heading">
        <h2>
          Myanmar Fishery and Livestock Fair - 2003<br />
          Organizing Committee
        </h2>
      </div>

      <div className="legacy-contact-page-offices">
        <section>
          <strong>Directorate of Trade</strong>
          <p>No:228/240, Strand Road, Yangon, Myanmar.</p>
          <p>Fax : 95-1-284823&nbsp;&nbsp; Tel : 283514 / 283517 / 256162</p>
          <p>E-mail : <a href="mailto:com@mptmail.net.mm">com@mptmail.net.mm</a></p>
        </section>

        <section>
          <strong>Department of Fisheries</strong>
          <p>Sin Min Road, Ahlone, Yangon, Myanmar.</p>
          <p>Fax : 95-1-228258&nbsp;&nbsp; Tel : 095-1-211382 / 211376</p>
          <p>E-mail : <a href="mailto:dof@mptmail.net.mm">dof@mptmail.net.mm</a></p>
        </section>
      </div>

      <div className="legacy-contact-page-form">
        <h2>Your Special Request</h2>
        <form
          onSubmit={handleSubmit}
          onReset={handleReset}
          onInvalid={() => setSubmissionMessage('Please complete the required fields and correct any highlighted values.')}
          onChange={() => setSubmissionMessage('')}
        >
          <label htmlFor="contact-name">Your Name</label><span>:</span>
          <input id="contact-name" name="name" type="text" autoComplete="name" minLength={2} required />

          <label htmlFor="contact-organization">Organization</label><span>:</span>
          <input id="contact-organization" name="organization" type="text" autoComplete="organization" />

          <label htmlFor="contact-address">Address</label><span>:</span>
          <input id="contact-address" name="address" type="text" autoComplete="street-address" />

          <label htmlFor="contact-telephone">Tel</label><span>:</span>
          <input id="contact-telephone" name="telephone" type="tel" autoComplete="tel" pattern="[0-9+() /-]{6,32}" title="Enter a valid telephone number." />

          <label htmlFor="contact-fax">Fax</label><span>:</span>
          <input id="contact-fax" name="fax" type="text" pattern="[0-9+() /-]{6,32}" title="Enter a valid fax number." />

          <label htmlFor="contact-email">Email</label><span>:</span>
          <input id="contact-email" name="email" type="email" autoComplete="email" required />

          <label htmlFor="contact-request">Request</label><span>:</span>
          <textarea id="contact-request" name="request" rows="5" minLength={5} required />

          <span aria-hidden="true"></span><span aria-hidden="true"></span>
          <div className="legacy-contact-page-actions">
            <button type="submit">Send</button>
            <button type="reset">Cancel</button>
          </div>

          {submissionMessage && <p className="legacy-contact-page-message" role="status">{submissionMessage}</p>}
        </form>
      </div>
    </section>
  )
}
