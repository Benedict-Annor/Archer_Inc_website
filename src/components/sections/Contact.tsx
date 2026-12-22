import { BAR, LEGS, Lockup } from "../Logo";
import { Magnet } from "../Pointer";
import { Heading } from "../Text";

export function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="contact pad">
      <div className="wrap contact-row">
        <div className="contact-words">
          <Heading className="contact-title">What should we build next?</Heading>
          <p className="lead">Ask for a demo of anything on this page, or tell us about a problem you want solved.</p>
          <Magnet><a href="mailto:archerinc@gmail.com" className="email">archerinc@gmail.com</a></Magnet>
        </div>
        <div className="contact-mark" data-reveal="">
          <svg viewBox="20 16 260 224" aria-hidden="true">
            <path className="contact-legs" d={LEGS} />
            <g className="contact-arrow"><path d={BAR} /></g>
          </svg>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <Lockup size={48} tone="dark" />
        <span>© 2026 Archer Incorporated, Kumasi, Ghana</span>
        <a href="https://github.com/Benedict-Annor">GitHub</a>
        <a href="https://linkedin.com/in/benedict-owusu-annor">LinkedIn</a>
      </div>
    </footer>
  );
}
