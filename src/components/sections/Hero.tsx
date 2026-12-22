import { Lockup } from "../Logo";
import { Showcase } from "../Showcase";

export function Hero() {
  return (
    <div id="projects" className="hero">
      <header className="wrap header">
        <a href="#top" aria-label="Archer Incorporated, home" className="home-link"><Lockup tone="light" /></a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#studio">Studio</a>
          <a href="#contact" className="nav-button">Contact</a>
        </nav>
      </header>
      <Showcase />
    </div>
  );
}
