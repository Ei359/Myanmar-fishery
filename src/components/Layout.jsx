
import { useState, useEffect } from 'react'
import {
  Outlet,
  Link,
  useNavigate,
  useLocation
} from 'react-router-dom'

const navigation = [
  ['Home', '/'],
  ['Objective', '/about/vision-mission'],
  ['Freshwater Fishes', '/fisheries/freshwater-fishes'],
  ['Marine Fishes', '/fisheries/marine-fisheries'],
  ['Aquatic Fauna', '/fisheries/aquatic-fauna'],
  ['Introduction', '/about'],
  ['Participants List 2003', '/participants/2003'],
  ['Booth Plan', '/booth-plan'],
  ['General Information', '/general-information'],
  ['Intimation Form For Participants', '/participant-registration'],
  ['Intimation Form For Visitors', '/visitor-registration'],
  ['Participants List 2002', '/participants/2002'],
  [
    'Myanmar Fishery Products Processors & Exporters Association',
    '/about'
  ],
  ['Member Info', '/about/member-info'],
  ['Contact Us', '/contact']
]

const topNavigation = [
  ['Home', '/'],
  ['Introduction', '/about'],
  ['General Information', '/general-information'],
  ['Exhibitor Registration', '/participant-registration'],
  ['Visitor Registration', '/visitor-registration'],
  ['Contact Us', '/contact']
]

const buyingLeads = [
  "Buy Basa Fish And Basa's Products",
  'Buy Live Pet Fish And Aquarium Products',
  'Buy Surimi Of Belt Fish',
  'Buy Tilapia Fish'
]

const advertisements = [
  { image: 'shweying', name: 'Myanmar Shweying' },
  { image: 'larba', name: 'Myanmar Lar Ba' },
  { image: 'dps', name: 'DPS Map' },
  { image: 'visa', name: 'Myanmar Visa' },
  { image: 'myanmarca', name: 'Myanmar CA' }
]

const introductionAdvertisements = [
  { image: 'kitchenmart', name: 'Kitchen Mart Super Market' },
  { image: 'shweacademy', name: 'Shwe Academy' },
  { image: 'shweying', name: 'Myanmar Shweying' },
  { image: 'larba', name: 'Myanmar Lar Ba' }
]

const assetPath = `${import.meta.env.BASE_URL}legacy/`

export default function Layout() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const displayedAdvertisements = location.pathname === '/about'
    ? introductionAdvertisements
    : advertisements

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname, location.search])

  function handleSearch(event) {
    event.preventDefault()

    if (!query.trim()) {
      const input = event.currentTarget.querySelector('input')
      input.setCustomValidity('Enter a search term.')
      input.reportValidity()
      return
    }

    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <div className="legacy-shell">

      {/* Dark gray top header */}
      <header className="legacy-top">
        <Link to="/" className="legacy-brand">
          Myanmar Fishery & Livestock Online
        </Link>

        <span className="legacy-domain">
          www.myanmarfishery.com
        </span>

        <form
          className="legacy-search"
          onSubmit={handleSearch}
        >
          <label htmlFor="legacy-search">
            Search:
          </label>

          <input
            id="legacy-search"
            type="text"
            required
            value={query}
            onChange={(event) => {
              event.currentTarget.setCustomValidity('')
              setQuery(event.target.value)
            }}
          />

          <button type="submit">Go</button>
        </form>
      </header>

      {/* Red horizontal navigation */}
      <nav
        className="legacy-red-nav"
        aria-label="Main navigation"
      >
        {topNavigation.map(([label, path]) => (
          <Link key={label} to={path}>
            {label}
          </Link>
        ))}
      </nav>

      {/* Original blue banner */}
      <Link to="/" className="legacy-banner">
        <img
          src={`${assetPath}banner.webp`}
          alt="Myanmar Fishery & Livestock Online"
        />
      </Link>

      {/* Three-column website layout */}
      <div className="legacy-columns">

        {/* Left sidebar */}
        <aside className="legacy-left">

          <h2>Myanmar Fishery</h2>

          <nav className="legacy-side-navigation">
            {navigation.map(([label, path]) => (
              <Link key={label} to={path}>
                <span className="legacy-arrow">»</span>
                <span>{label}</span>
              </Link>
            ))}
          </nav>

          <h2>Contact</h2>

          <div className="legacy-contact">
            <p>
              <strong>Directorate of Trade</strong>
              <br />
              No. 228/240, Strand Road, Yangon.
              <br />
              Fax : 95-1-284823
              <br />
              Tel : 283514 / 283517 / 256162
              <br />
              E-mail : com@mptmail.net.mm
            </p>

            <p>
              <strong>Department of Fisheries</strong>
              <br />
              Sin Min Road, Ahlone, Yangon.
              <br />
              Fax : 95-1-228258
              <br />
              Tel : 095-1-211382 / 211376
              <br />
              E-mail : dof@mptmail.net.mm
            </p>
          </div>

        </aside>

        {/* Main page content */}
        <main id="main-content">
          <Outlet />
        </main>

        {/* Right sidebar */}
        <aside className="legacy-right">

          <h2>Latest News:</h2>

          <div className="legacy-right-links">
            <Link to="/events">
              » MPEA Meeting - 15th Dec, 07
            </Link>

            <Link to="/gallery">
              » Myanmar Fishery and Livestock Fair -
              2003 (Photo.)
            </Link>

            <Link to="/news" className="legacy-more">
              more »
            </Link>
          </div>

          <h2>Forum:</h2>

          <p className="legacy-forum">
            Now, we are discussing about Myanmar Fishery,
            and Export, Import. If you interest, you can
            join and discuss with us.
          </p>

          <h2>Alibaba:</h2>

          <div className="legacy-buying-leads">
            <strong>" Buying Leads "</strong>

            {buyingLeads.map((item) => (
              <a
                key={item}
                href="https://www.alibaba.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                » {item}
              </a>
            ))}

            <a
              className="legacy-more"
              href="https://www.alibaba.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              more »
            </a>
          </div>

          <h2>Classified Ads</h2>

          {displayedAdvertisements.map((ad) => (
            <div className="legacy-ad" key={ad.image}>
              {ad.image === 'kitchenmart' ? (
                <div className="legacy-ad-wordmark legacy-ad-kitchen" role="img" aria-label={ad.name}>
                  <strong>Kitchen Mart</strong><span>Super Market</span>
                </div>
              ) : ad.image === 'shweacademy' ? (
                <div className="legacy-ad-wordmark legacy-ad-academy" role="img" aria-label={ad.name}>
                  <strong>Shwe Academy</strong>
                  <span>Furniture, Export &amp; Import</span>
                  <span>Trading, Fishery &amp; Marine</span>
                </div>
              ) : (
                <img src={`${assetPath}${ad.image}.webp`} alt={ad.name} />
              )}
            </div>
          ))}

        </aside>
      </div>

      {/* Footer */}
      <footer className="legacy-footer">
        <span>Statcounter</span>

        <span>
          Copyright © 2003 by Myanmar Fishery.
          Prepared by DPS.
          Last Modified : 1st Jan, 2008 (slm)
        </span>
        <span className="legacy-footer-counter" aria-hidden="true" />
      </footer>

    </div>
  )
}
