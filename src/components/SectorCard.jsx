import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { imageUrl } from '../data/fisheries'
import { useTranslation } from 'react-i18next'

export default function SectorCard({ item, index = 0 }) {
  const { t } = useTranslation()
  return (
    <Link className="sector-card" to={`/fisheries/${item.slug}`}>
      <img src={imageUrl(item.image, 700)} alt="" loading="lazy" />
      <span className="sector-number">0{index + 1}</span>
      <span className="sector-content">
        <strong>{t(item.title)}</strong>
        <span className="sector-link">{t('Explore')} <ArrowUpRight size={15} /></span>
      </span>
    </Link>
  )
}
