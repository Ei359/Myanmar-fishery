import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { imageUrl } from '../data/fisheries'
import { useTranslation } from 'react-i18next'

export default function NewsCard({ article, featured = false }) {
  const { t } = useTranslation()
  return (
    <article className={`news-card ${featured ? 'news-card-featured' : ''}`}>
      <Link to={`/news/${article.slug}`} className="news-image">
        <img src={imageUrl(article.image, featured ? 1100 : 680)} alt="" loading="lazy" />
        <span className="news-category">{t(article.category)}</span>
      </Link>
      <div className="news-copy">
        <span className="news-date"><CalendarDays size={14} /> {t(article.displayDate)}</span>
        <h3><Link to={`/news/${article.slug}`}>{t(article.title)}</Link></h3>
        <p>{t(article.excerpt)}</p>
        <Link className="text-link" to={`/news/${article.slug}`}>{t('Read story')} <ArrowUpRight size={15} /></Link>
      </div>
    </article>
  )
}
