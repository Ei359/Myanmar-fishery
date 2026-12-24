import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function NotFound() {
  const { t } = useTranslation()
  return <section className="not-found"><div className="container"><Compass size={36} /><span className="eyebrow">{t('404 · PAGE NOT FOUND')}</span><h1>{t('This page isn’t in the chart.')}</h1><p>{t('The address may be outdated or the page may not exist in this archive.')}</p><Link className="button button-primary" to="/"><ArrowLeft size={16} /> {t('Return home')}</Link></div></section>
}
