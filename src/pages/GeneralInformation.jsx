import './GeneralInformation.css'

const objectives = [
  "To development awareness of Myanmar's developing fishery and livestock industries internationally.",
  'To gain market access for the fishery and livestock products.',
  'To attract foreign investment in fishery and livestock sector.',
  'To obtain technical know-how of fishery and livestock production and other related manufacturing.',
  'To produce and share healthy consumer goods, including high quality value added products.',
]

const bankTeletypes = [
  '21300 BANKFE BM',
  '21332 BANKFE BM',
  '21348 BANKFE BM',
  '21349 BANKFE BM',
  '21444 BANKFE BM',
  '21454 BANKFE BM',
]

function InformationRow({ label, children }) {
  return (
    <tr>
      <th scope="row">{label}</th>
      <td>{children}</td>
    </tr>
  )
}

export default function GeneralInformation() {
  return (
    <section className="legacy-general-information" aria-labelledby="general-information-title">
      <h1 id="general-information-title" className="legacy-general-information-heading">
        General Information
      </h1>

      <div className="legacy-general-information-table-wrap">
        <table className="legacy-general-information-table">
          <tbody>
            <InformationRow label="Name">
              <strong className="legacy-general-information-name">Myanmar Fishery and Livestock Fair - 2003</strong>
            </InformationRow>
            <InformationRow label="Objectives">
              <ul className="legacy-general-information-objectives">
                {objectives.map((objective) => <li key={objective}>{objective}</li>)}
              </ul>
            </InformationRow>
            <InformationRow label="Period"><strong>25 February - 1 March 2003</strong></InformationRow>
            <InformationRow label="Time">09:00 hrs. to 17:00 hrs.</InformationRow>
            <InformationRow label="Duration">5 days</InformationRow>
            <InformationRow label="Organizer">
              Jointly organized by the Ministry of Commerce and the Ministry of Livestock and Fisheries.
            </InformationRow>
            <InformationRow label="Venue">
              Yangon Trade Centre, Upper Pazundaung Road, Yangon, Myanmar.
            </InformationRow>
            <InformationRow label="Exhibition Area">
              <p>Three exhibition halls with indoor area of 89088 sq.ft.</p>
              <p>(Approx 8280 sq.metre)</p>
              <p>3m x 3m standard size booths will be provided. Outdoor space will be provided for heavy exhibits. Detailed particulars are to be sent to the Organizing Committee in advance for confirmation.</p>
            </InformationRow>
            <InformationRow label="Participation fee for foreign exhibition">
              <table className="legacy-general-information-fees">
                <thead>
                  <tr>
                    <th aria-label="Exhibition space"></th>
                    <th>Before<br />(31-12-2001)</th>
                    <th>After<br />(31-12-2001)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Bare Space 9 sq/m</td><td>US$ 750</td><td>US$ 1000</td></tr>
                  <tr><td>Space with standard<br />booth 9 sq/m</td><td>US$ 1000</td><td>US$ 1250</td></tr>
                  <tr><td>Outdoor Space 1 sq/m</td><td>US$ 15</td><td>US$ 30</td></tr>
                </tbody>
              </table>
              <p>(Available outdoor space is two segments of 111.48 sq.metre and 148.64 sq.metre respectively.)</p>
              <div className="legacy-general-information-note">
                <strong>Note:</strong>
                <p>(1) Bare Space means, area where no booths can be installed.</p>
                <p>(2) 50 % of the participation fee shall be paid with the application for space / booth and the balance not later than 31 January 2003.</p>
                <p>(3) Full amount of hiring charges for booths must be paid before booths are to be installed.</p>
              </div>
            </InformationRow>
            <InformationRow label="Exhibition Booths">
              Facilities including three partition walls, ceramic tile floor, two fluorescent lamps, a table and two chairs will be provided. Fascia carrying the exhibitor's name is to be decorated by the exhibitor.
            </InformationRow>
            <InformationRow label="Exhibitors">
              Manufacturers, traders, sale representatives, agents, associations, public organizations in the fishery and livestock business from Myanmar and abroad.
            </InformationRow>
            <InformationRow label="Clearing and Forwarding">
              <p>NMT Ltd. (International Freight Forwarding and Moving Services) is the official freight forwarder of the Fair and shall be responsible for the clearing, forwarding and on-site handling of the exhibits to the Fair. NMT Ltd. shall provide services, which include customs clearance, transportation, on-site handling and re-export arrangements.</p>
              <address className="legacy-general-information-address">
                No.477, Merchant Street, 1st Floor (left),<br />
                Botataung Township,<br />
                Yangon, Myanmar.
              </address>
              <dl className="legacy-general-information-contact">
                <dt>Tel:</dt><dd>095 - 1 - 295387, 706735, 201277</dd>
                <dt>Mobile:</dt><dd>095 - 9 - 99 - 25963</dd>
                <dt>Fax:</dt><dd>095 - 1 - 201277</dd>
                <dt>Tlx:</dt><dd>21201 BM (2059)</dd>
                <dt>E-mail:</dt><dd><a href="mailto:nmt@mptmail.net.mm">nmt@mptmail.net.mm</a></dd>
              </dl>
            </InformationRow>
            <InformationRow label="Remittance">
              <span className="legacy-general-information-remittance">Organizing Committee</span>
            </InformationRow>
            <InformationRow label="Bank">
              <p>Myanmar Fishery and Livestock Fair - 2003<br />
                Account No. 94553<br />
                The Myanmar Foreign Trade Bank<br />
                No. 80/86, Maha Bandoola Garden Street,<br />
                Yangon, Myanmar.</p>
              <dl className="legacy-general-information-contact">
                <dt>Tel:</dt><dd>095 - 1 - 284911</dd>
                <dt>Tlx:</dt>
                <dd>{bankTeletypes.map((number) => <span key={number}>{number}</span>)}</dd>
              </dl>
            </InformationRow>
            <InformationRow label="Advertising">
              <p>Each exhibitor has the right to request a full-page or shorter advertisement to be inserted in the Official Handbook of Myanmar Fishery and Livestock Fair - 2003 and will be charged accordingly. To ensure inserting an advertisement, interested parties should contact the following address.</p>
              <address>
                <strong>Directorate of Trade,<br />
                  228/240, Strand Road,<br />
                  Yangon, Myanmar.</strong><br />
                Tel : 095 - 1 - 283514 / 283517 / 256162<br />
                Fax : 095 - 1 - 284823<br />
                E-mail : <a href="mailto:com@mptmail.net.mm">com@mptmail.net.mm</a>
              </address>
            </InformationRow>
          </tbody>
        </table>
      </div>
    </section>
  )
}
