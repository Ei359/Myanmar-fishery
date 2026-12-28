import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Layout from './components/Layout'
import Home from './pages/LegacyHome'
import { About, ExecutiveCommittee, Structure, VisionMission } from './pages/About'
import { FisheriesDetail, FisheriesIndex } from './pages/Fisheries'
import { NewsArticle, NewsIndex } from './pages/News'
import BoothPlan from './pages/BoothPlan'
import GeneralInformation from './pages/GeneralInformation'
import VisitorRegistration from './pages/VisitorRegistration'
import ParticipantRegistration from './pages/ParticipantRegistration'
import LegacyLatestNews from './pages/LegacyLatestNews'
import Publications from './pages/Publications'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Search from './pages/Search'
import MemberInfo from './pages/MemberInfo'
import ParticipantList from './pages/ParticipantList'
import NotFound from './pages/NotFound'
import { PrivacyPolicy, Terms } from './pages/Policies'

function PageMetadata() {
  const location = useLocation()
  const { i18n } = useTranslation()
  useEffect(() => {
    document.documentElement.lang = i18n.language
    const headings = document.querySelectorAll('main h1')
    const title = headings[headings.length - 1]?.textContent?.trim()
    document.title = title ? `${title} | Myanmar Fishery & Livestock Online` : 'Myanmar Fishery & Livestock Online'
    let description = document.querySelector('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.name = 'description'
      document.head.appendChild(description)
    }
    description.content = document.querySelector('main .article-deck, main .page-intro p')?.textContent?.trim()
      || 'Historical information from Myanmar Fishery & Livestock Online, presented with source context and archive limitations.'
  }, [i18n.language, location.pathname, location.search])
  return null
}

export default function App() {
  return (
    <>
      <PageMetadata />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="about/vision-mission" element={<VisionMission />} />
          <Route path="general-information" element={<GeneralInformation />} />
          <Route path="visitor-registration" element={<VisitorRegistration />} />
          <Route path="participant-registration" element={<ParticipantRegistration />} />
          <Route path="about/structure" element={<Structure />} />
          <Route path="about/member-info" element={<MemberInfo />} />
          <Route path="participants/2002" element={<ParticipantList year="2002" />} />
          <Route path="participants/2003" element={<ParticipantList year="2003" />} />
          <Route path="about/executive-committee" element={<ExecutiveCommittee />} />
          <Route path="fisheries" element={<FisheriesIndex />} />
          <Route path="fisheries/:slug" element={<FisheriesDetail />} />
          <Route path="news" element={<NewsIndex />} />
          <Route path="latest-news" element={<LegacyLatestNews />} />
          <Route path="news/:slug" element={<NewsArticle />} />
          <Route path="events" element={<LegacyLatestNews />} />
          <Route path="booth-plan" element={<BoothPlan />} />
          <Route path="publications" element={<Publications />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="search" element={<Search />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
