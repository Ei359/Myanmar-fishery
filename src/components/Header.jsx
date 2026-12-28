import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ChevronDown, Fish, Menu, Search, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About us', to: '/about', children: [
    { label: 'Introduction', to: '/about' },
    { label: 'Vision & objectives', to: '/about/vision-mission' },
    { label: 'Organization structure', to: '/about/structure' },
    { label: 'Member info', to: '/about/member-info' },
    { label: 'Executive committee', to: '/about/executive-committee' },
  ] },
  { label: 'Fisheries sector', to: '/fisheries', children: [
    { label: 'Freshwater fisheries', to: '/fisheries/freshwater-fishes' },
    { label: 'Marine fisheries', to: '/fisheries/marine-fisheries' },
    { label: 'Aquatic fauna', to: '/fisheries/aquatic-fauna' },
    { label: 'Products & trade', to: '/fisheries/fishery-products' },
  ] },
  { label: 'News & stories', to: '/news' },
  { label: 'Resources', to: '/publications', children: [
    { label: 'Publications', to: '/publications' },
    { label: 'Events', to: '/events' },
    { label: 'Gallery', to: '/gallery' },
  ] },
  { label: 'Contact', to: '/contact' },
]

export default function Header() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')

  function submitSearch(event) {
    event.preventDefault()
    if (!query.trim()) {
      const input = event.currentTarget.querySelector('input')
      input.setCustomValidity('Enter a search term.')
      input.reportValidity()
      return
    }
    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    setSearchOpen(false)
    setMobileOpen(false)
  }

  function toggleLanguage() {
    i18n.changeLanguage(i18n.language === 'en' ? 'my' : 'en')
  }

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-inner">
          <div className="utility-note"><span className="status-dot" />{t('Information & trade for Myanmar’s fishery and livestock industries')}</div>
          <div className="utility-actions">
            <span className="utility-social-note">{t('Social profiles not verified')}</span>
            <button type="button" className="language-toggle" onClick={toggleLanguage} aria-label={t('Change language')}>
              {i18n.language === 'en' ? 'မြန်မာ' : 'English'}
            </button>
          </div>
        </div>
      </div>
      <div className="main-header container">
        <Link to="/" className="brand" aria-label={t('Myanmar Fishery and Livestock Online home')}>
          <span className="brand-mark"><Fish size={25} strokeWidth={1.8} /><span /></span>
          <span className="brand-copy">
            <strong>MYANMAR FISHERY</strong>
            <small>&amp; LIVESTOCK ONLINE</small>
          </span>
        </Link>
        <nav className={`desktop-nav ${mobileOpen ? 'mobile-nav-open' : ''}`} aria-label={t('Main navigation')}>
          {navItems.map((item) => (
            <div className="nav-item-wrap" key={item.to}
              onMouseEnter={() => item.children && setOpenMenu(item.label)}
              onMouseLeave={() => setOpenMenu('')}>
              <NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'nav-active' : ''}`}
                onClick={() => { setMobileOpen(false); setOpenMenu('') }}>
                {t(item.label === 'Home' ? 'home' : item.label === 'About us' ? 'about' : item.label === 'Fisheries sector' ? 'sectors' : item.label === 'News & stories' ? 'news' : item.label === 'Resources' ? 'resources' : 'contact')}
              </NavLink>
              {item.children && <button type="button" className="nav-expand" aria-label={t('Toggle {{label}} submenu', { label: t(item.label) })}
                aria-expanded={openMenu === item.label} onClick={() => setOpenMenu(openMenu === item.label ? '' : item.label)}><ChevronDown size={15} /></button>}
              {item.children && (
                <div className={`dropdown ${openMenu === item.label ? 'dropdown-visible' : ''}`}>
                  {item.children.map((child) => <Link key={child.to} to={child.to} onClick={() => setMobileOpen(false)}>{t(child.label)}</Link>)}
                </div>
              )}
            </div>
          ))}
          <button type="button" className="nav-search" aria-label={t('Open search')} onClick={() => { setSearchOpen(!searchOpen); setMobileOpen(false) }}>
            <Search size={18} />
          </button>
        </nav>
        <button type="button" className="mobile-toggle" aria-label={t(mobileOpen ? 'Close menu' : 'Open menu')} aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      {searchOpen && (
        <div className="search-panel">
          <form className="container search-form" onSubmit={submitSearch}>
            <Search size={19} />
            <input autoFocus required aria-label={t('searchPlaceholder')} placeholder={t('searchPlaceholder')} value={query} onChange={(e) => { e.currentTarget.setCustomValidity(''); setQuery(e.target.value) }} />
            <button className="button button-primary button-small" type="submit">{t('search')}</button>
            <button className="icon-button" type="button" aria-label={t('Close search')} onClick={() => setSearchOpen(false)}><X size={19} /></button>
          </form>
        </div>
      )}
    </header>
  )
}
