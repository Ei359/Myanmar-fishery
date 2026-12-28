
import { Link } from 'react-router-dom'

const assetPath = `${import.meta.env.BASE_URL}legacy/`

const buyingLeads = [
  {
    name: "Buy Basa Fish And Basa's Products",
    posted: 'October 23, 2003',
    expiry: 'March 08, 2004'
  },
  {
    name: 'Buy Live Pet Fish And Aquarium Products',
    posted: 'October 20, 2003',
    expiry: 'April 03, 2004'
  },
  {
    name: 'Buy Surimi Of Belt Fish',
    posted: 'October 18, 2003',
    expiry: 'April 14, 2004'
  },
  {
    name: 'Buy Tilapia Fish',
    posted: 'October 22, 2003',
    expiry: 'April 18, 2004'
  }
]

export default function LegacyHome() {
  return (
    <div className="legacy-home">

      <h2>Myanmar Fishery News</h2>
      <p>
        This archive homepage brings together historical industry news,
        trade notices and the portal’s original information aims. Dates and
        notices are shown for historical context, not as current updates.
      </p>

      {/* English news article */}
      <article className="legacy-article">

        <h3>
          The Representative Group from Myanmar Fishing
          Enterprise Association has travelled to Vietnam
          for an excursion tour
        </h3>

        <div className="legacy-date">
          18th June, 2015, Yangon
        </div>

        <div className="legacy-story-layout">
          <div className="legacy-story-copy">
            <p>
              The general secretary of Myanmar Fishing
              Enterprise Association, the main association
              and the concerned associations, and the
              Excursion Representative Group from Myanmar
              Fishing Enterprise Association containing
              22 members from the Regional Fishing
              Enterprises’ Main Association have departed
              to Hochiminh city, Vietnam on 16th June for
              an excursion tour in Vietnam from 16th to
              23rd June to discover the Fishing Enterprise
              of Vietnam, where Marine Life Enterprise is
              developing and which has the same soil and
              water conditions as Myanmar, with the intention
              of the development of Myanmar Fishing Enterprise.
            </p>

            <p>
              That group has already discovered the Hochiminh
              city till 18th June and will discover the
              Kantho University from 19th to 22nd June.
            </p>

            <p>
              The Representative Group concerning Myanmar
              Fishing Enterprise Association which contains
              14 members has already gone on a excursion tour
              to Vietnam for the 1st time from 24th to
              31st March 2015.
            </p>

            <p>
              Reportedly, Myanmar Fishing Enterprise
              Association is planning to go on excursion
              tours to Vietnam in 2015 by dividing the
              Representative Groups concerning Myanmar
              Fishing Enterprise.
            </p>

            <p className="credit">(The Global New Light Myanmar)</p>
          </div>

          <figure className="legacy-story-figure legacy-story-figure-delegation">
            <img
              className="delegation"
              src={`${assetPath}delegation.webp`}
              alt="Myanmar Fishing Enterprise delegation"
            />
          </figure>
        </div>

      </article>

      {/* Burmese news article */}
      <article className="burmese" lang="my">

        <h3>
          မြန်မာနိုင်ငံ ငါးလုပ်ငန်းအဖွဲ့ချုပ်မှ
          ကိုယ်စားလှယ်အဖွဲ့ ဗီယက်နမ်နိုင်ငံသို့
          လေ့လာရေးခရီးစဉ်သွားရောက်
        </h3>

        <div>ရန်ကုန် ဇွန် ၁၈</div>

        <p>
          မြန်မာနိုင်ငံ၏ ငါးလုပ်ငန်း
          ဖွံ့ဖြိုးတိုးတက်ရေးအတွက် မြန်မာနိုင်ငံ
          ငါးလုပ်ငန်းအဖွဲ့ချုပ်မှ ကိုယ်စားလှယ်
          ၂၂ ဦး ပါဝင်သော အဖွဲ့သည်
          ဗီယက်နမ်နိုင်ငံသို့ ဇွန်လ ၁၆ ရက်မှ
          ၂၃ ရက်အထိ လေ့လာရေးခရီး
          သွားရောက်ခဲ့သည်။
        </p>

        <p>
          ကိုယ်စားလှယ်အဖွဲ့သည် ဟိုချီမင်းမြို့နှင့်
          ကန်သိုတက္ကသိုလ်တို့တွင်
          ငါးမွေးမြူရေးလုပ်ငန်းများကို
          လေ့လာရန် စီစဉ်ထားသည်။
        </p>

        <p className="credit">(မြန်မာ့အလင်း)</p>

      </article>

      <hr />

      {/* Additional industry news */}
      <article className="legacy-article">
        <div className="legacy-story-layout legacy-story-layout-media-first">
          <figure className="legacy-story-figure legacy-story-figure-boats">
            <img
              className="boats"
              src={`${assetPath}boats.webp`}
              alt="Myanmar fishing boats"
            />
          </figure>

          <div className="legacy-story-copy">
            <h3>
              Government is planning to loosen tie on
              fuel import procedure
            </h3>

            <p>
              It means that the permission for fuel import
              would be allowed to organizations and private
              businesses to apply to the Trade Council.
              The private sectors that would be given
              permission are the mining, gems, forestry,
              fishery and livestock sectors.
              [Source: Myanmar times]
            </p>

            <h3>
              Legal experts are expecting Trademark act
            </h3>

            <p>
              Legal experts last week said Acts must be put
              in action to protect trademarks if the country
              is going to attract the foreign investment.
              It is also an important task to educate the
              people about the trademark act.
              [Source: Myanmar times]
            </p>
          </div>
        </div>
      </article>

      <hr />

      <h3>
        <Link to="/latest-news">
          Myanmar Fishery Products Processors &amp; Exporters Association Meeting
        </Link>
      </h3>

      <p className="credit">
        <Link to="/latest-news">more »</Link>
      </p>

      <hr />

      {/* Portal introduction */}
      <section className="legacy-introduction">

        <h3>
          Myanmar Fishery Industry News and Trade
          Exchange Portal
        </h3>

        <p>
          Welcome to <strong>Myanmar Fishery Online
          Portal</strong> site. This is the home to
          Myanmar Fishery Business in Myanmar - Burma.
          Myanmar (Burma) a member of ASEAN has about
          0.5 million hectares of base for the development
          of fish, shrimp and prawn culture. Myanmar -
          Burma marine products such as fishes and prawns
          are well known in such international markets
          as USA, Germany, Japan, Middle-East,
          Singapore and China.
        </p>

        <p>
          The web site is maintained with following
          objectives:
        </p>

        <p>
          To develop awareness of Myanmar’s developing
          fishery and livestock products internationally.
        </p>

        <p>
          To gain market access for the fishery and
          livestock products. To attract foreign
          investment in fishery and livestock sector.
        </p>

        <p>
          To obtain technical know-how of fishery
          and livestock production and other related
          manufacturing.
        </p>

        <p>
          To produce and share healthy consumer goods,
          including high quality value added products.
        </p>

      </section>

      <hr />

      {/* Alibaba buying leads */}
      <section className="legacy-trade">

        <h3 className="alibaba-title">
          <a
            href="https://www.alibaba.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Alibaba
          </a>
        </h3>

        <h3 className="buying-title">
          "Buying Leads"
        </h3>

        <div className="legacy-table-wrapper">

          <table className="legacy-table">
            <thead>
              <tr>
                <th>Particular</th>
                <th>Post Date</th>
                <th>Expiry Date</th>
              </tr>
            </thead>

            <tbody>
              {buyingLeads.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{item.posted}</td>
                  <td>{item.expiry}</td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>

        <p className="credit">
          <a
            href="https://www.alibaba.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            more »
          </a>
        </p>

      </section>

      <hr />

      {/* Bottom advertisements */}
      <section className="legacy-bottom-ads">

        <img
          src={`${assetPath}worldking.webp`}
          alt="World King International Construction and Trading"
        />

        <img
          src={`${assetPath}seafood.webp`}
          alt="Myanmar seafood products"
        />

        <img
          src={`${assetPath}association.webp`}
          alt="Myanmar Fishery Products Processors and Exporters Association"
        />

      </section>

      <hr />

    </div>
  )
}
