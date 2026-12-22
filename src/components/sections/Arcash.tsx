import { Tilt } from "../Pointer";
import { AppStore, GooglePlay } from "../StoreLogos";
import { Facts, Heading } from "../Text";
import { Typed } from "../Typed";

const SPOKEN = ["Waakye, fifteen cedis", "Trotro, ten cedis", "Data bundle, fifty cedis"];

const SCREENS = [
  { file: "arcash-home", alt: "ARcash home screen: what is left this month and the latest expenses" },
  { file: "arcash-insights", alt: "ARcash insights screen: what was spent on each day of December, and what stands out" },
  { file: "arcash-where", alt: "ARcash insights screen: where the money went, split into seven categories" },
];

export function Arcash() {
  return (
    <section id="arcash" aria-label="ARcash" className="arcash">
      <div className="wrap arcash-row">
        <div className="arcash-words">
          <img src="/img/arcash-icon.png" alt="" width={76} height={76} className="arcash-icon" loading="lazy" />
          <Heading>ARcash</Heading>
          <p className="lead">An expense tracker for your phone. Type what you spent, or hold the add button and say <Typed phrases={SPOKEN} /></p>
          <div className="stores">
            <div className="store"><GooglePlay /><p><span>Coming soon on</span><strong>Google Play</strong></p></div>
            <div className="store"><AppStore /><p><span>Coming soon on</span><strong>App Store</strong></p></div>
          </div>
        </div>
        <div role="group" aria-label="Screens from ARcash" tabIndex={0} className="phones" data-reveal="">
          {SCREENS.map((s, i) => (
            <div key={s.file} className="phone-slot" style={{ "--i": i } as React.CSSProperties}>
              <div className="phone-rise">
                <Tilt><div className="phone"><img src={`/img/${s.file}.webp`} alt={s.alt} width={824} height={1834} loading="lazy" /></div></Tilt>
              </div>
            </div>
          ))}
        </div>
        <Facts
          items={[
            ["Budgets for any stretch of time", "A day, a month or one trip, for everything or a single category."],
            ["See where the money went", "Compare this month with the last one, day for day."],
          ]}
        />
      </div>
    </section>
  );
}
