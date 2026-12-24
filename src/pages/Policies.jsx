import { useTranslation } from 'react-i18next'
import PageIntro from '../components/PageIntro'

export function PrivacyPolicy() {
  const { t } = useTranslation()
  return (
    <>
      <PageIntro title="Privacy policy" summary="A plain-language description of how this frontend demonstration handles information." />
      <section className="section">
        <div className="container narrow-content policy-content">
          <div className="notice-box"><div>
            <strong>{t('Draft notice — review before production use')}</strong>
            <p>{t('This notice describes the current frontend demo. The organization should review and approve it before publishing as an official policy.')}</p>
          </div></div>
          <h2>{t('Information you enter')}</h2>
          <p>{t('The contact form is a frontend demonstration. It validates fields in your browser and does not transmit or store your name, email address, or message.')}</p>
          <h2>{t('Language preference')}</h2>
          <p>{t('When you choose English or Burmese, the site stores that preference in your browser local storage so it can remember your choice. You can clear it through your browser settings.')}</p>
          <h2>{t('Images and external services')}</h2>
          <p>{t('Representative photographs are loaded from Unsplash. Your browser may connect to Unsplash to request those images. This demo does not include analytics or advertising trackers.')}</p>
          <h2>{t('Questions and updates')}</h2>
          <p>{t('The archived contact details on this site may be outdated and are not a verified channel for privacy requests. Add a current, approved contact method before production use.')}</p>
        </div>
      </section>
    </>
  )
}

export function Terms() {
  const { t } = useTranslation()
  return (
    <>
      <PageIntro title="Terms of use" summary="Important context for browsing this historical information portal redesign." />
      <section className="section">
        <div className="container narrow-content policy-content">
          <div className="notice-box"><div>
            <strong>{t('Draft notice — review before production use')}</strong>
            <p>{t('These plain-language terms are a starting point for this demo, not legal advice. The organization should review and approve them before publishing.')}</p>
          </div></div>
          <h2>{t('Historical information')}</h2>
          <p>{t('This site is an independent redesign using content recovered from historical archived pages. News, addresses and contact details may be outdated and must not be assumed to describe current policies, services, events, or organizational leadership.')}</p>
          <h2>{t('Verify before relying on information')}</h2>
          <p>{t('Check important, current, regulatory, commercial or safety-related information with an appropriate official source before acting on it.')}</p>
          <h2>{t('Representative images')}</h2>
          <p>{t('Images are representative stock imagery and are not claimed to be original photographs from the archived website or verified photographs of Myanmar fisheries.')}</p>
          <h2>{t('No online transaction or support service')}</h2>
          <p>{t('This demo does not sell products, accept bookings or applications, transmit contact-form submissions, or provide an active customer-support channel.')}</p>
        </div>
      </section>
    </>
  )
}
