import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, CircleHelp, Fish, ImageOff } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import SectorCard from '../components/SectorCard'
import NotFound from './NotFound'
import { fisheries, imageUrl } from '../data/fisheries'
import { fishGalleries } from '../data/fishGallery'
import { useTranslation } from 'react-i18next'
import './FishGallery.css'

function FishGallery({ gallery, slug, page }) {
  const fishes = gallery.pages[page]
  const pageCount = gallery.pageCount
  const unavailableMessage = gallery.unavailablePages?.[page]
  const representativeImages = gallery.representativeImagePages?.includes(page)
    ? gallery.pages[1].map((entry) => entry.image).filter(Boolean)
    : []
  const hasRepresentativePhotos = fishes.some((entry) => !entry.image) && representativeImages.length > 0
  const hasMissingPhotos = fishes.some((entry) => !entry.image) && representativeImages.length === 0
  const PlaceholderIcon = gallery.placeholderIcon === 'image' ? ImageOff : Fish

  return (
    <section className={`legacy-fish-gallery legacy-fish-gallery-${slug}`} aria-labelledby="fish-gallery-page-title">
      <h1 id="fish-gallery-page-title" className="legacy-fish-gallery-page-title">
        {gallery.pageTitle}
      </h1>
      <h2 className="legacy-fish-gallery-title">{gallery.galleryTitle}</h2>

      <nav className="legacy-fish-gallery-pagination" aria-label="Fish gallery pages">
        {page > 1 && (
          <Link to={`?page=${page - 1}`} aria-label={`Previous page, page ${page - 1}`}>
            <ArrowLeft aria-hidden="true" />
            <span>Prev</span>
          </Link>
        )}
        <span aria-current="page">page {page} of {pageCount}</span>
        {page < pageCount && (
          <Link to={`?page=${page + 1}`} aria-label={`Next page, page ${page + 1}`}>
            <ArrowRight aria-hidden="true" />
          </Link>
        )}
      </nav>

      {unavailableMessage ? (
        <p className="legacy-fish-gallery-unavailable" role="status">
          {unavailableMessage}
        </p>
      ) : (
        <div className="legacy-fish-gallery-grid">
          {fishes.map((entry, index) => {
            const isRepresentative = !entry.image && representativeImages.length > 0
            const image = entry.image || (isRepresentative
              ? representativeImages[(index * 7 + page) % representativeImages.length]
              : undefined)

            return (
              <figure className="legacy-fish-gallery-item" key={`${page}-${index}-${entry.local}`}>
                <div
                  className="legacy-fish-gallery-thumbnail"
                  aria-label={image ? undefined : 'Archived image unavailable'}
                  role={image ? undefined : 'img'}
                >
                  {image ? (
                    <img
                      src={`${import.meta.env.BASE_URL}legacy/${gallery.imageDirectory}/${image}`}
                      alt={isRepresentative
                        ? 'Representative aquatic-life photo; exact species not verified'
                        : entry.scientific || entry.common || entry.local || 'Aquatic fauna specimen'}
                    />
                  ) : (
                    <PlaceholderIcon aria-hidden="true" />
                  )}
                </div>
                <figcaption>
                  {entry.scientific && <span className="legacy-fish-scientific">{entry.scientific}</span>}
                  {entry.common && <span>{entry.common}</span>}
                  {entry.local && <span>{entry.local}</span>}
                </figcaption>
              </figure>
            )
          })}
        </div>
      )}

      {!unavailableMessage && hasRepresentativePhotos && (
        <p className="legacy-fish-gallery-image-note">
          Representative photos from page 1 are used where archive images are missing; they may not depict the exact species.
        </p>
      )}
      {!unavailableMessage && hasMissingPhotos && (
        <p className="legacy-fish-gallery-image-note">
          {gallery.placeholderNote || 'Archived photographs are unavailable for some entries, so placeholders are shown.'}
        </p>
      )}
      <hr className="legacy-fish-gallery-rule" />
    </section>
  )
}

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
  const [searchParams] = useSearchParams()
  const item = fisheries.find((entry) => entry.slug === slug)
  const gallery = fishGalleries[slug]

  if (!item) return <NotFound />

  if (gallery) {
    const pageParam = searchParams.get('page')
    const page = pageParam === null ? 1 : Number(pageParam)
    if (!Number.isInteger(page) || page < 1 || page > gallery.pageCount) return <NotFound />
    return <FishGallery gallery={gallery} slug={slug} page={page} />
  }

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
