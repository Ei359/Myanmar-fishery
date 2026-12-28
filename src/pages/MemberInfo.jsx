import { memberInfo } from '../data/memberInfo'
import './MemberInfo.css'

export default function MemberInfo() {
  return (
    <section className="legacy-member-info" aria-labelledby="legacy-member-info-title">
      <h1 id="legacy-member-info-title" className="legacy-member-info-heading">
        Member Info
      </h1>
      <div className="legacy-member-info-table-wrap">
        <table className="legacy-member-info-table">
          <caption className="legacy-member-info-caption">Historical member company listing</caption>
          <colgroup>
            <col className="legacy-member-info-number-column" />
            <col className="legacy-member-info-company-column" />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">No.</th>
              <th scope="col">Company Name</th>
              <th scope="col">Address</th>
            </tr>
          </thead>
          <tbody>
            {memberInfo.map((member, index) => (
              <tr key={member.company}>
                <td>{index + 1}</td>
                <td>{member.company}</td>
                <td>{member.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
