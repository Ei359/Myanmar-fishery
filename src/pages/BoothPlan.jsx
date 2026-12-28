import { Link } from 'react-router-dom'
import './BoothPlan.css'

export default function BoothPlan() {
  return (
    <section className="legacy-booth-plan" aria-labelledby="booth-plan-title">
      <h1 id="booth-plan-title" className="legacy-booth-plan-heading">
        Booth Plan
      </h1>

      <p className="legacy-booth-plan-intro">
        Myanmar Fishery and Livestock Fair - 2003
      </p>

      <table className="legacy-booth-plan-table">
        <tbody>
          <tr>
            <th scope="row">Exhibition halls</th>
            <td>Three indoor exhibition halls</td>
          </tr>
          <tr>
            <th scope="row">Indoor exhibition area</th>
            <td>89,088 sq. ft. (approximately 8,280 sq. m.)</td>
          </tr>
          <tr>
            <th scope="row">Standard booth</th>
            <td>3 m × 3 m (9 sq. m.)</td>
          </tr>
          <tr>
            <th scope="row">Outdoor exhibition</th>
            <td>Outdoor space was available for heavy exhibits.</td>
          </tr>
        </tbody>
      </table>

      <p className="legacy-booth-plan-note">
        The archived link does not provide a recoverable floor-plan drawing. Hall-by-hall booth positions and booth numbers are not shown here because they could not be verified.
      </p>

      <p className="legacy-booth-plan-source">
        See <Link to="/general-information">General Information</Link> for the archived fair details.
      </p>
    </section>
  )
}
