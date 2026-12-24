import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Layout from './components/Layout'
import Home from './pages/LegacyHome'
import { About, ExecutiveCommittee, Structure, VisionMission } from './pages/About'
import { FisheriesDetail, FisheriesIndex } from './pages/Fisheries'
import { NewsArticle, NewsIndex } from './pages/News'
import Events from './pages/Events'
import Publications from './pages/Publications'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Search from './pages/Search'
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
          <Route path="about/structure" element={<Structure />} />
          <Route path="about/executive-committee" element={<ExecutiveCommittee />} />
          <Route path="fisheries" element={<FisheriesIndex />} />
          <Route path="fisheries/:slug" element={<FisheriesDetail />} />
          <Route path="news" element={<NewsIndex />} />
          <Route path="news/:slug" element={<NewsArticle />} />
          <Route path="events" element={<Events />} />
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
