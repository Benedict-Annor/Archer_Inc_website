import { Facts, Heading } from "../Text";
import { Till } from "../till/Till";

export function Pos() {
  return (
    <section id="pos" aria-label="Archer POS" className="pos pad">
      <div className="wrap">
        <div className="head-row">
          <Heading>Archer POS</Heading>
          <p className="lead">A till for Ghanaian shops. This one works: tap a few products, then charge the sale.</p>
        </div>
        <div className="till-rise" data-reveal=""><div><Till /></div></div>
        <Facts
          items={[
            ["Scan it or tap it", "Plug in a barcode scanner, or tap items on the screen."],
            ["Stock that counts itself", "Every sale updates your stock, and low items are flagged."],
            ["Sells without internet", "The desktop version saves sales offline and syncs them later."],
          ]}
        />
      </div>
    </section>
  );
}
