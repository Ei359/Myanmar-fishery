import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, Search as SearchIcon } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import NewsCard from '../components/NewsCard'
import { news } from '../data/news'
import { fisheries } from '../data/fisheries'
import { useTranslation } from 'react-i18next'

export default function Search() {
  const { t } = useTranslation()
  const [params] = useSearchParams()
  const query = params.get('q')?.trim() || ''
  const matches = useMemo(() => {
    const term = query.toLocaleLowerCase()
    if (!term) return { stories: [], sectors: [] }
    return {
      stories: news.filter((item) => [item.title, item.category, item.excerpt, ...item.body]
        .some((value) => `${value} ${t(value)}`.toLocaleLowerCase().includes(term))),
      sectors: fisheries.filter((item) => [item.title, item.description]
        .some((value) => `${value} ${t(value)}`.toLocaleLowerCase().includes(term))),
    }
  }, [query, t])
  const count = matches.stories.length + matches.sectors.length
  return (
    <>
      <PageIntro title="Search results" items={[{ label: 'Search results' }]} summary={query ? t('Showing matches for “{{query}}”.', { query }) : t('Enter a keyword to search the available archive content.')} />
      <section className="section"><div className="container">
        {!query ? <div className="empty-state"><SearchIcon size={24} /><h2>{t('Search the portal')}</h2><p>{t('Use the search button in the main navigation to enter a keyword.')}</p></div> :
          count === 0 ? <div className="empty-state"><SearchIcon size={24} /><h2>{t('No results found')}</h2><p>{t('Try a different word or browse the archive sections.')}</p></div> :
            <div className="search-results">
              <p className="results-count">{t(count === 1 ? '{{count}} result' : '{{count}} results', { count })}</p>
              {matches.stories.length > 0 && <><h2>{t('Stories')}</h2><div className="news-grid news-list-grid">{matches.stories.map((item) => <NewsCard key={item.slug} article={item} />)}</div></>}
              {matches.sectors.length > 0 && <><h2 className="search-result-heading">{t('Sectors')}</h2><div className="search-sector-list">{matches.sectors.map((item) => <Link key={item.slug} to={`/fisheries/${item.slug}`}><span><strong>{t(item.title)}</strong><small>{t(item.description)}</small></span><ArrowUpRight size={17} /></Link>)}</div></>}
            </div>}
      </div></section>
    </>
  )
}
