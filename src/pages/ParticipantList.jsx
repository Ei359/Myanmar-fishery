import { participants2002, participants2003 } from '../data/participants'
import './ParticipantList.css'

const participantLists = {
  2002: {
    sectionHeading: 'Myanmar Fishery Products Processors & Exporters Association (MPEA)',
    sectionLabel: 'Participants List (2002)',
    companyHeading: 'CO: Name',
    entries: participants2002
  },
  2003: {
    sectionHeading: 'List of Exhibitors (By Business Type) in Alphabetical Order',
    sectionLabel: 'Fish & Fishery Product Business',
    companyHeading: 'Company Name',
    entries: participants2003
  }
}

export default function ParticipantList({ year }) {
  const list = participantLists[year]

  return (
    <section className="legacy-participant-list" aria-labelledby="participant-list-title">
      <h1 className="legacy-participant-list-heading" id="participant-list-title">
        Participants List {year}
      </h1>
      <h2 className="legacy-participant-list-section-heading">{list.sectionHeading}</h2>
      <p className="legacy-participant-list-section-label">{list.sectionLabel}</p>
      <div className="legacy-participant-list-table-wrap">
        <table className="legacy-participant-list-table">
          <caption className="legacy-participant-list-caption">
            Participants List {year}
          </caption>
          <colgroup>
            <col className="legacy-participant-list-number-column" />
            <col className="legacy-participant-list-company-column" />
            <col className="legacy-participant-list-booth-column" />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">No.</th>
              <th scope="col">{list.companyHeading}</th>
              <th scope="col">Booth</th>
            </tr>
          </thead>
          <tbody>
            {list.entries.map(([company, booth], index) => (
              <tr key={`${index + 1}-${company}`}>
                <td>{index + 1}{year === '2003' ? '.' : ''}</td>
                <td>{company}</td>
                <td>{booth}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
