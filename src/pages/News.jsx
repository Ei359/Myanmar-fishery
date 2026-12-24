import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import NewsCard from '../components/NewsCard'
import { news } from '../data/news'
import { imageUrl } from '../data/fisheries'
import NotFound from './NotFound'
import { useTranslation } from 'react-i18next'

const PAGE_SIZE = 1

export function NewsIndex() {
  const { t } = useTranslation()
  const [category, setCategory] = useState('All')
  const [page, setPage] = useState(1)
  const categories = ['All', ...new Set(news.map((item) => item.category))]
  const filtered = useMemo(() => news.filter((item) => category === 'All' || item.category === category), [category])
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  return (
    <>
      <PageIntro title="News & stories" summary="Historical news items recovered from the archived portal. No current announcements are implied." />
      <section className="section"><div className="container">
        <div className="section-heading-row news-filter-heading">
          <SectionHeading eyebrow="ARCHIVE" title="Stories from the sector" />
          <div className="filter-tabs" role="group" aria-label={t('Filter news by category')}>
            {categories.map((name) => <button key={name} type="button" className={category === name ? 'filter-active' : ''} onClick={() => { setCategory(name); setPage(1) }}>{t(name)}</button>)}
          </div>
        </div>
        {filtered.length ? <>
          <div className="news-grid news-list-grid">{filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE).map((article) => <NewsCard key={article.slug} article={article} />)}</div>
          {pageCount > 1 && <nav className="pagination" aria-label={t('News pages')}><button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} aria-label={t('Previous page')}><ArrowLeft size={16} /></button><span>{t('Page {{page}} of {{count}}', { page: currentPage, count: pageCount })}</span><button disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)} aria-label={t('Next page')}><ArrowRight size={16} /></button></nav>}
        </> : <div className="empty-state"><strong>{t('No news in this category')}</strong><p>{t('Try a different filter.')}</p></div>}
      </div></section>
    </>
  )
}

export function NewsArticle() {
  const { t } = useTranslation()
  const { slug } = useParams()
  const article = news.find((entry) => entry.slug === slug)
  if (!article) return <NotFound />
  return (
    <>
      <PageIntro title="News & stories" items={[{ label: 'News & stories', to: '/news' }, { label: article.title }]} summary="An archived story with its historical source and date; it should not be read as a current announcement." />
      <article className="section article-section"><div className="container article-container">
        <div className="article-meta"><span>{t(article.category)}</span><span><CalendarDays size={15} />{t(article.displayDate)}</span></div>
        <h1 className="article-title">{t(article.title)}</h1>
        <p className="article-deck">{t(article.excerpt)}</p>
        <figure className="article-figure"><img src={imageUrl(article.image, 1500)} alt={t('Representative marine imagery · not archive photography')} /><figcaption>{t('Representative imagery · not identified as a photograph from the archive')}</figcaption></figure>
        <div className="article-body">{article.body.map((paragraph) => <p key={paragraph}>{t(paragraph)}</p>)}<p className="source-caption">{t('Source: {{source}}. Historical archive item.', { source: t(article.source) })}</p></div>
        <Link to="/news" className="text-link"><ArrowLeft size={15} /> {t('Back to news archive')}</Link>
      </div></article>
    </>
  )
}
