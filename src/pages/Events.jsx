import { CalendarDays, CircleHelp } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import PageIntro from '../components/PageIntro'
import { events } from '../data/events'

export default function Events() {
  const { t } = useTranslation()
  return (
    <>
      <PageIntro title="Events & activities" summary="Workshops, meetings and industry activities are shown here only when a reliable date and source can be verified." />
      <section className="section"><div className="container">
        {events.length ? <div className="event-list">{events.map((event) => <article key={event.id}><CalendarDays /><h2>{event.title}</h2></article>)}</div> :
          <div className="empty-state empty-state-large"><span className="empty-icon"><CalendarDays size={22} /></span><h2>{t('No upcoming events verified')}</h2><p>{t('noUpcoming')}</p><span className="source-caption"><CircleHelp size={14} /> {t('Event dates are not available in the supplied archive.')}</span></div>}
      </div></section>
    </>
  )
}
