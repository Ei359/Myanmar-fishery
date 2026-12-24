import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, CircleHelp } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import { useTranslation } from 'react-i18next'

const objectives = [
  'Develop awareness of Myanmar’s fishery and livestock products internationally.',
  'Gain market access for fishery and livestock products.',
  'Attract foreign investment in the fishery and livestock sectors.',
  'Obtain technical know-how for production and related manufacturing.',
  'Produce and share healthy consumer goods, including high-quality value-added products.',
]

export function About() {
  const { t } = useTranslation()
  return (
    <>
      <PageIntro title="About the portal" summary="A modern presentation of a historic Myanmar fisheries information and trade exchange portal." />
      <section className="section">
        <div className="container about-layout">
          <div className="prose-content">
            <span className="eyebrow">{t('INTRODUCTION')}</span>
            <h2>{t('Myanmar Fishery & Livestock Online')}</h2>
            <p>{t('The archived website described itself as the home to Myanmar’s fishery business and as an online information and trade exchange portal for fishery and livestock. It presented sector information, association links, member information, news and trade notices.')}</p>
            <p>{t('This redesign preserves that historic identity and the available source material. It is not a representation that the portal, its contacts, services or listed organizations remain active today.')}</p>
            <Link to="/about/vision-mission" className="button button-primary">{t('Read original objectives')} <ArrowUpRight size={16} /></Link>
          </div>
          <aside className="archive-note">
            <span className="archive-note-icon"><CircleHelp size={20} /></span>
            <span className="eyebrow">{t('SOURCE NOTE')}</span>
            <h3>{t('Historical information, clearly marked')}</h3>
            <p>{t('The provided Wayback capture shows a legacy portal with a footer noting “Last Modified: 1st Jan, 2008.” Dated news items are presented as historical archive content.')}</p>
            <div className="note-rule" />
            <strong>{t('What’s not verified')}</strong>
            <p>{t('Current leadership, active programs, statistics, event dates and present-day contact details.')}</p>
          </aside>
        </div>
      </section>
      <section className="section section-surface">
        <div className="container">
          <SectionHeading eyebrow="THE ORIGINAL PORTAL" title="Its stated objectives" description="Transcribed and lightly edited for readability from the archived homepage." />
          <div className="objective-list">
            {objectives.map((objective, index) => <div className="objective-row" key={objective}><span>0{index + 1}</span><Check size={18} /><p>{t(objective)}</p></div>)}
          </div>
        </div>
      </section>
    </>
  )
}

export function VisionMission() {
  const { t } = useTranslation()
  return (
    <>
      <PageIntro title="Vision & objectives" items={[{ label: 'About us', to: '/about' }, { label: 'Vision & objectives' }]} summary="The objectives below are the aims published on the historical portal; they are not presented as a current strategy." />
      <section className="section"><div className="container narrow-content">
        <span className="eyebrow">{t('ARCHIVED OBJECTIVES')}</span>
        <h2>{t('Knowledge, market access and international awareness')}</h2>
        <p>{t('The archive did not publish a separate formal vision statement. It did provide the following objectives for the portal:')}</p>
        <ol className="numbered-list">{objectives.map((item) => <li key={item}>{t(item)}</li>)}</ol>
        <p className="source-caption">{t('Source: myanmarfishery.com archived homepage. The archived site footer states it was last modified 1 January 2008.')}</p>
      </div></section>
    </>
  )
}

export function Structure() {
  const { t } = useTranslation()
  return (
    <>
      <PageIntro title="Organizational structure" items={[{ label: 'About us', to: '/about' }, { label: 'Organizational structure' }]} summary="The recovered archive refers to related sector bodies, but does not provide a verified organizational chart or current reporting structure." />
      <section className="section"><div className="container narrow-content">
        <div className="notice-box"><CircleHelp size={21} /><div><strong>{t('Not available in the recovered source')}</strong><p>{t('The archived website capture supplied for this project does not contain a verified organizational chart or current structure. No roles or reporting lines have been inferred.')}</p></div></div>
        <p>{t('The archive links to government directorates, sector associations and member information. Those links do not establish the organization’s present-day structure or affiliations.')}</p>
        <Link to="/contact" className="text-link">{t('View the historical contact listing')} <ArrowUpRight size={15} /></Link>
      </div></section>
    </>
  )
}

export function ExecutiveCommittee() {
  const { t } = useTranslation()
  return (
    <>
      <PageIntro title="Executive committee" items={[{ label: 'About us', to: '/about' }, { label: 'Executive committee' }]} summary="No complete, reliable committee roster was recovered, so this page avoids presenting historical mentions as current leadership." />
      <section className="section"><div className="container narrow-content">
        <div className="notice-box"><CircleHelp size={21} /><div><strong>{t('No committee members verified')}</strong><p>{t('The supplied archived pages do not provide a complete, reliable executive committee roster. Names and titles are intentionally omitted.')}</p></div></div>
        <p>{t('Historical news articles mention association representatives, but those references are not treated as a current membership or leadership list.')}</p>
      </div></section>
    </>
  )
}
