import { Link } from 'react-router-dom'
import { ChevronRight, House } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function Breadcrumbs({ items = [] }) {
  const { t } = useTranslation()
  return (
    <nav aria-label={t('Breadcrumb')} className="breadcrumbs">
      <Link to="/" aria-label={t('Home')}><House size={15} /></Link>
      {items.map((item, index) => (
        <span className="breadcrumb-item" key={`${item.label}-${index}`}>
          <ChevronRight size={14} aria-hidden="true" />
          {item.to && index !== items.length - 1
            ? <Link to={item.to}>{t(item.label)}</Link>
            : <span aria-current="page">{t(item.label)}</span>}
        </span>
      ))}
    </nav>
  )
}
