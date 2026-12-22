import { Mark } from "../Logo";
import { Heading } from "../Text";

export function Lotnis() {
  return (
    <section id="lotnis" aria-label="Lotnis" className="lotnis">
      <div className="wrap lotnis-row">
        <div className="lotnis-pictures" data-reveal="">
          <div className="lotnis-desktop"><img src="/img/lotnis-market.webp" alt="Lotnis home page: Everything you need, from people you can trust, over a photo of a night market" width={1920} height={1133} loading="lazy" /></div>
          <div className="phone phone-over lotnis-phone"><img src="/img/lotnis-sunset.webp" alt="Lotnis on a phone, with a search for a space to rent" width={780} height={1688} loading="lazy" /></div>
        </div>
        <div className="lotnis-words">
          <div role="img" aria-label="Archer Incorporated and Lotnis" className="meet" data-reveal="">
            <Mark size={68} tone="light" />
            <svg className="meet-x" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2 16 16M16 2 2 16" stroke="#101820" strokeWidth="2.4" /></svg>
            <svg className="meet-l" width="56" height="56" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#173B37" /><text x="32" y="45" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="40" fill="#FFFFFF">L</text></svg>
          </div>
          <Heading>Lotnis</Heading>
          <p className="lead">A collaboration between Archer Inc and Lotnis. Rent a space, find an event or book a local pro, and pay by mobile money or card, across Ghana.</p>
          <p className="lotnis-next">Food is coming next.</p>
        </div>
      </div>
    </section>
  );
}
