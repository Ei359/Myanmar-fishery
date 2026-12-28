import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, CircleHelp } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import SectionHeading from '../components/SectionHeading'
import { useTranslation } from 'react-i18next'
import './LegacyIntroduction.css'
import './LegacyObjectives.css'

export function About() {
  return (
    <section className="legacy-brief-introduction" aria-labelledby="brief-introduction-title">
      <h1 id="brief-introduction-title" className="legacy-introduction-heading">Brief Introduction</h1>
      <div className="legacy-introduction-content">
        <p>Myanmar, a member of ASEAN has a long coastline of 2832 kilometers. The total area of swamps along the coast is about 0.5 million hectares which provides a very good base for the development of aquaculture including shrimp and prawn culture. According to surveys in marine fisheries, the Maximum Sustainable Yield of Myanmar is estimated at about 1.05 million tons per year, out of which one million ton was exploited last year. Inland water bodies such as natural lakes, reservoirs, river systems etc. cover an area of about 8.2 million hectares. At present, flood fisheries produce about seventy thousand tons of fish and prawn annually. To satisfy increasing demands, aquaculture, and to a lesser extent, inland fisheries will provide better opportunities for increasing Myanmar's fish production.</p>
        <p>Livestock breeding of pedigree stock cattle, buffalo, sheep, goat, pig and poultry etc... form an integral part of the rural economy. Ownership of livestock is characterized by small individual herds and flocks. For the environmentally-friendly sustainable development of the livestock breeding industry, vast pasturelands with suitable climate and animal feed are available in different unpolluted regions.</p>
        <p>To increase production of meat and fish products for domestic consumption and share the surplus with other countries is one of the sectoral policies and principle objectives of the livestock and fishery sector. This Fair is aimed to expand market share of Myanmar's surplus fishery and livestock products within the region and to visualize the investment potentials of the sector.</p>
        <p>It is hoped that Myanmar Fishery and Livestock Fair-2003 will bring about more business contacts and promote intraregional trade in the sector. For foreign entrepreneurs who wish to participate in the Fair and for those wishing to visit.</p>
      </div>
    </section>
  )
}

export function VisionMission() {
  return (
    <section className="legacy-objectives" aria-labelledby="legacy-objectives-title">
      <h1 id="legacy-objectives-title" className="legacy-objectives-heading">Objectives</h1>
      <div className="legacy-objectives-content">
        <p>To develop awareness of Myanmar’s developing fishery and livestock products internationally.</p>
        <p>To gain market access for the fishery and livestock products.</p>
        <p>To attract foreign investment in fishery and livestock sector.</p>
        <p>To obtain technical know-how of fishery and livestock production and other related manufacturing.</p>
        <p>To produce and share healthy consumer goods, including high quality value added products.</p>
      </div>
    </section>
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
