import { Facts, Heading } from "../Text";

/** Where the five ticks sit on the register picture, as shares of its height. */
const TICKS = [39.7, 46.6, 60.3, 67.2, 81];

export function Lbc() {
  return (
    <section id="lbc" aria-label="LBC Teens" className="lbc">
      <div className="wrap lbc-row">
        <div className="lbc-words">
          <div className="church">
            <span><img src="/img/lbc-emblem.webp" alt="Lighthouse Baptist Church emblem, a lighthouse with a cross" width={58} height={58} loading="lazy" /></span>
            <p><strong>Lighthouse Baptist Church (TUC)</strong><br />Teens Ministry, Kumasi</p>
          </div>
          <Heading>LBC Teens</Heading>
          <p className="lead">The Sunday register. Leaders tap who came, on their own phones, at the door.</p>
          <Facts
            className="facts-stack"
            items={[
              ["Works without internet", "Marks stay on the phone and send when the connection is back."],
              ["One text for each family", "Choose a group and see the cost before anything is sent."],
              ["Nobody slips away", "Anyone who misses three Sundays goes on a list to call."],
            ]}
          />
        </div>
        <div className="lbc-pictures" data-reveal="">
          <img src="/img/lbc-overview.webp" alt="LBC Teens overview: today’s register, attendance for the last 12 Sundays and who needs attention" width={1920} height={1040} loading="lazy" className="lbc-overview" />
          <p className="caption">Every name shown is made up. The real register is private.</p>
          <div className="phone phone-over lbc-phone">
            <div className="lbc-screen">
              <img src="/img/lbc-phone.webp" alt="The Sunday register on a phone, with a tick beside each teen who came" width={780} height={1688} loading="lazy" />
              {TICKS.map((top, i) => <i key={top} aria-hidden="true" className="ping" style={{ top: `${top}%`, "--i": i } as React.CSSProperties} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
