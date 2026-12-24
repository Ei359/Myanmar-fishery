import { Link } from 'react-router-dom'
import { ArrowUpRight, Fish, Mail, MapPin, Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Link to="/" className="brand brand-footer">
            <span className="brand-mark"><Fish size={24} /><span /></span>
            <span className="brand-copy"><strong>MYANMAR FISHERY</strong><small>&amp; LIVESTOCK ONLINE</small></span>
          </Link>
          <p>{t('A historic information and trade exchange portal for Myanmar’s fishery and livestock sectors. This independent redesign presents archived material with its dates and limitations clearly noted.')}</p>
        </div>
        <div>
          <h3>{t('Explore')}</h3>
          <Link to="/about">{t('About the portal')}</Link>
          <Link to="/fisheries">{t('Fisheries sector')}</Link>
          <Link to="/news">{t('News archive')}</Link>
          <Link to="/gallery">{t('Gallery')}</Link>
        </div>
        <div>
          <h3>{t('Resources')}</h3>
          <Link to="/events">{t('Events')}</Link>
          <Link to="/publications">{t('Publications')}</Link>
          <Link to="/about/vision-mission">{t('Vision & objectives')}</Link>
          <Link to="/contact">{t('Contact')}</Link>
          <Link to="/privacy-policy">{t('Privacy policy')}</Link>
          <Link to="/terms">{t('Terms of use')}</Link>
        </div>
        <div className="footer-contact">
          <h3>{t('Archived contact listing')}</h3>
          <p><MapPin size={16} /> {t('Yangon, Myanmar')}</p>
          <p><Phone size={16} /> {t('Historical details on contact page')}</p>
          <p><Mail size={16} /> {t('Archived addresses; current status unverified')}</p>
          <Link className="footer-contact-link" to="/contact">{t('View details')} <ArrowUpRight size={14} /></Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>{t('© Myanmar Fishery & Livestock Online · Historical content')}</span>
        <span>{t('Archive capture last modified 1 January 2008')}</span>
      </div>
    </footer>
  )
}
