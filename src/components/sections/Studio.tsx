import { Heading, ScrollWords } from "../Text";

export function Studio() {
  return (
    <section id="studio" aria-label="Studio" className="studio">
      <div className="team"><img src="/img/team.webp" alt="Four members of the Archer team in Archer Incorporated hoodies, in front of an Archer banner" width={1448} height={1086} loading="lazy" /></div>
      <div className="wrap studio-row">
        <Heading>Made in Kumasi</Heading>
        <div className="studio-words">
          <ScrollWords text="Archer Incorporated started at KNUST. Our mission is to harness technology to solve problems of any scale, from one shop counter to a whole group of schools." />
          <p className="founder"><strong>Benedict Owusu Annor</strong><br />Founder and CEO</p>
        </div>
      </div>
    </section>
  );
}
