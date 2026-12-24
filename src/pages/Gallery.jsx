import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import { galleryImages } from '../data/gallery'
import { imageUrl } from '../data/fisheries'
import { useTranslation } from 'react-i18next'

export default function Gallery() {
  const { t } = useTranslation()
  const [selected, setSelected] = useState(-1)
  useEffect(() => {
    if (selected < 0) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') setSelected(-1)
      if (event.key === 'ArrowRight') setSelected((index) => (index + 1) % galleryImages.length)
      if (event.key === 'ArrowLeft') setSelected((index) => (index - 1 + galleryImages.length) % galleryImages.length)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [selected])
  return (
    <>
      <PageIntro title="Photo gallery" summary="A small visual collection for this redesigned portal. These are representative images and are not represented as photographs recovered from the original site." />
      <section className="section"><div className="container">
        <div className="gallery-grid">{galleryImages.map((item, index) => <button key={item.id} className="gallery-item" type="button" onClick={() => setSelected(index)} aria-label={t('View {{title}}', { title: t(item.title) })}>
          <img src={imageUrl(item.id, 900)} alt={t(item.title)} loading="lazy" /><span><strong>{t(item.title)}</strong><small>{t('Representative imagery')}</small></span>
        </button>)}</div>
      </div></section>
      {selected >= 0 && <div className="lightbox" role="dialog" aria-modal="true" aria-label={t('Image preview')} onClick={() => setSelected(-1)}>
        <button className="lightbox-close" type="button" aria-label={t('Close image')} onClick={() => setSelected(-1)}><X /></button>
        <button className="lightbox-prev" type="button" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); setSelected((selected - 1 + galleryImages.length) % galleryImages.length) }}><ArrowLeft /></button>
        <figure onClick={(event) => event.stopPropagation()}><img src={imageUrl(galleryImages[selected].id, 1600)} alt={t(galleryImages[selected].title)} /><figcaption>{t(galleryImages[selected].title)} — {t('Representative imagery · not identified as a photograph from the archive')}</figcaption></figure>
        <button className="lightbox-next" type="button" aria-label="Next image" onClick={(event) => { event.stopPropagation(); setSelected((selected + 1) % galleryImages.length) }}><ArrowRight /></button>
      </div>}
    </>
  )
}
