import { useTranslation } from 'react-i18next'

export default function SectionHeading({ eyebrow, title, description, light = false }) {
  const { t } = useTranslation()
  return (
    <div className={`section-heading ${light ? 'section-heading-light' : ''}`}>
      {eyebrow && <span className="eyebrow">{t(eyebrow)}</span>}
      <h2>{t(title)}</h2>
      {description && <p>{t(description)}</p>}
    </div>
  )
}
