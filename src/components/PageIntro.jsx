import Breadcrumbs from './Breadcrumbs'
import { useTranslation } from 'react-i18next'

export default function PageIntro({ title, eyebrow = 'Myanmar Fishery & Livestock Online', items = [], summary }) {
  const { t } = useTranslation()
  return (
    <section className="page-intro">
      <div className="container">
        <Breadcrumbs items={items.length ? items : [{ label: title }]} />
        <span className="eyebrow">{t(eyebrow)}</span>
        <h1>{t(title)}</h1>
        {summary && <p>{t(summary)}</p>}
      </div>
    </section>
  )
}
