import { Lockup } from "../Logo";
import { Slices } from "../Slices";
import { Rise } from "../Text";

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
      <div className="wrap hero-words">
        <h1><Rise text="Software for shops, schools and pockets." /></h1>
        <p className="lead hero-lead">Archer Incorporated is a software studio in Kumasi, Ghana. This is what we have built.</p>
      </div>
      <Slices />
    </div>
  );
}
