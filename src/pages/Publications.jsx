import { Download, FileText } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import PageIntro from '../components/PageIntro'
import { publications } from '../data/publications'

export default function Publications() {
  const { t } = useTranslation()
  return (
    <>
      <PageIntro title="Publications & resources" summary="Reports, guidelines and documents will be listed here once a source and downloadable file can be verified." />
      <section className="section"><div className="container">
        {publications.length ? <div className="publication-list">{publications.map((item) => <article key={item.id}><FileText /><h2>{t(item.title)}</h2><span>{t(item.date)}</span><a href={item.url} download><Download size={16} />{t('Download')}</a></article>)}</div> :
          <div className="empty-state empty-state-large"><span className="empty-icon"><FileText size={22} /></span><h2>{t('No verified downloads')}</h2><p>{t('noPublications')}</p><span className="source-caption">{t('The archive includes links to general information, but no verified publication files were recovered for this page.')}</span></div>}
      </div></section>
    </>
  )
}
