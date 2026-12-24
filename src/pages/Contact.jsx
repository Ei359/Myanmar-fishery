import { useState } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import PageIntro from '../components/PageIntro'

export default function Contact() {
  const { t } = useTranslation()
  const [submitted, setSubmitted] = useState(false)
  function handleSubmit(event) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setSubmitted(true)
    event.currentTarget.reset()
  }
  return (
    <>
      <PageIntro title="Contact" summary="The following details are transcribed from the historic portal’s contact panel and should not be assumed to be current." />
      <section className="section"><div className="container contact-layout">
        <div>
          <div className="historical-alert"><strong>{t('Historical listing · verify before use')}</strong><p>{t('contactNote')}</p></div>
          <div className="contact-office">
            <span className="eyebrow">{t('ARCHIVED CONTACT 01')}</span><h2>{t('Directorate of Trade')}</h2>
            <p><MapPin size={17} /> {t('No. 228/240, Strand Road, Yangon')}</p>
            <p><Phone size={17} /> {t('Tel: 283514 / 283517 / 256162 · Fax: 95-1-284823')}</p>
            <p><Mail size={17} /> <a href="mailto:com@mptmail.net.mm">com@mptmail.net.mm</a></p>
          </div>
          <div className="contact-office">
            <span className="eyebrow">{t('ARCHIVED CONTACT 02')}</span><h2>{t('Department of Fisheries')}</h2>
            <p><MapPin size={17} /> {t('Sin Min Road, Ahlone, Yangon')}</p>
            <p><Phone size={17} /> {t('Tel: 095-1-211382 / 211376 · Fax: 95-1-228258')}</p>
            <p><Mail size={17} /> <a href="mailto:dof@mptmail.net.mm">dof@mptmail.net.mm</a></p>
          </div>
          <span className="source-caption">{t('Source: archived Contact page. No current status or delivery success is implied by these historical details.')}</span>
        </div>
        <div className="contact-form-card">
          <span className="eyebrow">{t('SEND A MESSAGE')}</span><h2>{t('Contact form')}</h2>
          <p className="form-disclaimer">{t('formDemo')}</p>
          <form onSubmit={handleSubmit}>
            <label>{t('name')}<input name="name" autoComplete="name" required minLength="2" placeholder={t('Name')} /></label>
            <label>{t('email')}<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
            <label>{t('message')}<textarea name="message" rows="5" required minLength="10" placeholder={t('How can we help?')} /></label>
            <button type="submit" className="button button-primary">{t('sendMessage')} <Send size={15} /></button>
            {submitted && <p className="form-success" role="status">{t('Demo validated. No message was sent; a backend is required for delivery.')}</p>}
          </form>
        </div>
      </div></section>
    </>
  )
}
