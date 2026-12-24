import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Waves } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'
import NewsCard from '../components/NewsCard'
import SectorCard from '../components/SectorCard'
import { fisheries, imageUrl } from '../data/fisheries'
import { news } from '../data/news'

const slides = [
  {
    image: 'photo-1500375592092-40eb2168fd21',
    eyebrow: 'MYANMAR FISHERY & LIVESTOCK ONLINE',
    title: 'Connecting Myanmar’s fisheries to the world.',
    copy: 'A historic information and trade exchange portal for fishery and livestock businesses in Myanmar.',
  },
  {
    image: 'photo-1518837695005-2083093ee35b',
    eyebrow: 'A PORTAL FOR INDUSTRY',
    title: 'Explore the sectors, stories and legacy.',
    copy: 'Discover the archived objectives and sector resources of Myanmar Fishery & Livestock Online.',
  },
]

export default function Home() {
  const { t } = useTranslation()
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  useEffect(() => {
    if (!playing) return undefined
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 7000)
    return () => window.clearInterval(timer)
  }, [playing])
  const slide = slides[active]
  return (
    <>
      <section className="hero">
        <AnimatePresence mode="wait">
          <motion.div key={active} className="hero-image" initial={{ opacity: 0.65 }} animate={{ opacity: 1 }} exit={{ opacity: 0.7 }} transition={{ duration: 0.65 }}
            style={{ backgroundImage: `url("${imageUrl(slide.image, 2000)}")` }} />
        </AnimatePresence>
        <div className="hero-shade" />
        <div className="container hero-inner">
          <motion.div className="hero-copy" key={`copy-${active}`} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <span className="hero-eyebrow"><span />{t(slide.eyebrow)}</span>
            <h1>{t(slide.title)}</h1>
            <p>{t(slide.copy)}</p>
            <div className="hero-actions">
              <Link to="/fisheries" className="button button-light">{t('Explore fisheries sector')} <ArrowUpRight size={17} /></Link>
              <Link to="/news" className="button button-outline-light">{t('latestNews')}</Link>
            </div>
          </motion.div>
          <div className="hero-bottom">
            <a className="scroll-cue" href="#introduction"><ArrowDown size={15} /> {t('Scroll to explore')}</a>
            <div className="hero-controls" aria-label={t('Carousel controls')}>
              <span className="slide-count">0{active + 1}<i />0{slides.length}</span>
              <button type="button" aria-label={t('Previous slide')} onClick={() => setActive((active + slides.length - 1) % slides.length)}><ArrowLeft size={17} /></button>
              <button type="button" aria-label={t('Next slide')} onClick={() => setActive((active + 1) % slides.length)}><ArrowRight size={17} /></button>
              <button type="button" aria-label={t(playing ? 'Pause carousel' : 'Play carousel')} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>
            </div>
          </div>
        </div>
        <div className="hero-caption">{t('Representative marine imagery · not archive photography')}</div>
      </section>

      <section id="introduction" className="section section-intro">
        <div className="container intro-grid">
          <div className="intro-visual">
            <img src={imageUrl('photo-1498623116890-37e912163d5d', 1000)} alt={t('Representative marine imagery · not archive photography')} loading="lazy" />
            <div className="image-note"><Waves size={17} />{t('Historical industry portal')}</div>
            <span className="intro-stamp">MYANMAR<br /><b>FISHERY</b></span>
          </div>
          <div className="intro-copy">
            <span className="eyebrow">{t('ABOUT THE PORTAL')}</span>
            <h2>{t('Trade, knowledge and opportunity across the sector.')}</h2>
            <p>{t('The archived website described Myanmar Fishery as an online information and trade exchange portal for fishery and livestock businesses in Myanmar.')}</p>
            <p>{t('Its stated objectives included raising awareness of Myanmar’s products internationally, supporting market access and investment, sharing technical know-how, and encouraging healthy, value-added consumer goods.')}</p>
            <Link to="/about" className="button button-primary">{t('learnMore')} <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section audience-section">
        <div className="container">
          <SectionHeading eyebrow="INTENDED AUDIENCE" title="Who this portal is for" description="Audience groups proposed for this redesigned information portal; they are not a verified list from the historical organization." />
          <div className="audience-grid">
            <article><span>01</span><h3>Fishery &amp; livestock businesses</h3><p>Explore archived sector topics and industry information.</p></article>
            <article><span>02</span><h3>Associations &amp; sector participants</h3><p>Find historical portal sections, objectives and related stories.</p></article>
            <article><span>03</span><h3>Buyers, researchers &amp; readers</h3><p>Browse available archive content and source notes.</p></article>
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading eyebrow="SECTOR OVERVIEW" title="Explore Myanmar’s fisheries" description="Browse the topics and categories represented in the original portal. Current program details are not available in the archive." />
            <Link to="/fisheries" className="text-link view-link">{t('All sectors')} <ArrowUpRight size={15} /></Link>
          </div>
          <div className="sector-grid">{fisheries.map((item, i) => <SectorCard item={item} index={i} key={item.slug} />)}</div>
        </div>
      </section>

      <section className="section section-news">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading eyebrow="FROM THE ARCHIVE" title="News & stories" description="Historical articles and clippings recovered from the archived homepage." />
            <Link to="/news" className="text-link view-link">{t('viewAll')} <ArrowUpRight size={15} /></Link>
          </div>
          <div className="news-grid">{news.slice(0, 3).map((article, i) => <NewsCard key={article.slug} article={article} featured={i === 0} />)}</div>
        </div>
      </section>

      <section className="objectives-band">
        <div className="container objectives-inner">
          <div><span className="eyebrow eyebrow-on-dark">{t('ORIGINAL OBJECTIVES')}</span><h2>{t('Knowledge that helps the industry move forward.')}</h2></div>
          <p>{t('The portal’s archived mission focused on international awareness, market access, investment, technical knowledge and quality value-added products.')}</p>
          <Link to="/about/vision-mission" className="button button-outline-light">{t('Explore objectives')} <ArrowUpRight size={16} /></Link>
        </div>
        <div className="band-index">၀၁ — ၀၅ <span>{t('ARCHIVED AIMS')}</span></div>
      </section>

      <section className="section events-preview">
        <div className="container events-preview-grid">
          <div>
            <SectionHeading eyebrow="INDUSTRY CALENDAR" title="Events & activities" description="Upcoming dates were not present in the recovered archive, so this page does not list unverified events." />
            <Link className="text-link" to="/events">{t('View events')} <ArrowUpRight size={15} /></Link>
          </div>
          <div className="empty-feature">
            <span className="empty-icon"><Waves size={21} /></span>
            <div><strong>{t('No upcoming events verified')}</strong><p>{t('We’ll only publish dates and activities supported by a reliable source.')}</p></div>
            <Link to="/events" aria-label={t('View events')}><ArrowUpRight size={18} /></Link>
          </div>
        </div>
      </section>
      <section className="section resources-strip">
        <div className="container resources-strip-inner">
          <div><span className="eyebrow">{t('ARCHIVE STATUS')}</span><h2>{t('Built on historical sources. Clear about what’s missing.')}</h2></div>
          <p>{t('Current office holders, official statistics, active programs, downloadable publications and partner affiliations were not verified in the provided archived capture.')}</p>
          <Link to="/about/structure" className="button button-primary">{t('See archive notes')} <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  )
}
