import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, CircleHelp } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import SectorCard from '../components/SectorCard'
import NotFound from './NotFound'
import { fisheries, imageUrl } from '../data/fisheries'
import { useTranslation } from 'react-i18next'

export function FisheriesIndex() {
  return (
    <>
      <PageIntro title="Fisheries sector" summary="Explore topics represented on the archived Myanmar Fishery & Livestock Online portal." />
      <section className="section"><div className="container">
        <SectionHeading eyebrow="SECTOR DIRECTORY" title="Topics in the historic portal" description="The archive is a directory of historical topics, not a current sector profile. Each page notes what the source supports." />
        <div className="sector-grid sector-grid-page">{fisheries.map((item, i) => <SectorCard item={item} index={i} key={item.slug} />)}</div>
      </div></section>
    </>
  )
}

export function FisheriesDetail() {
  const { t } = useTranslation()
  const { slug } = useParams()
  const item = fisheries.find((entry) => entry.slug === slug)
  if (!item) return <NotFound />
  return (
    <>
      <PageIntro title={item.title} items={[{ label: 'Fisheries sector', to: '/fisheries' }, { label: item.title }]} summary="This topic appears in the historical portal; current statistics, regulations and programs are not verified here." />
      <section className="section"><div className="container detail-layout">
        <div className="detail-main">
          <img className="detail-image" src={imageUrl(item.image, 1300)} alt={`${t(item.title)} — ${t('Representative marine imagery · not archive photography')}`} />
          <span className="image-disclaimer">{t('Representative imagery · not identified as a photograph from the archive')}</span>
          <h2>{t(item.title)}</h2><p>{t(item.description)}</p>
          <div className="notice-box"><CircleHelp size={20} /><div><strong>{t('About this page')}</strong><p>{t('The archived source supports this topic as a portal section or stated objective. It does not provide verified current statistics, active programs, regulations or official services for this category.')}</p></div></div>
          <Link className="text-link" to="/fisheries"><ArrowLeft size={15} /> {t('Back to all sectors')}</Link>
        </div>
        <aside className="detail-aside"><span className="eyebrow">{t('Explore')}</span><h3>{t('Related portal sections')}</h3>{fisheries.filter((entry) => entry.slug !== slug).slice(0, 4).map((entry) => <Link key={entry.slug} to={`/fisheries/${entry.slug}`}>{t(entry.title)}<ArrowUpRight size={15} /></Link>)}</aside>
      </div></section>
    </>
  )
}
