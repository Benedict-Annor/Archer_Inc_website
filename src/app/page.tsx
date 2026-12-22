import { Arcash } from "@/components/sections/Arcash";
import { Contact, Footer } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Hills } from "@/components/sections/Hills";
import { Invoice } from "@/components/sections/Invoice";
import { Lbc } from "@/components/sections/Lbc";
import { Lotnis } from "@/components/sections/Lotnis";
import { Pos } from "@/components/sections/Pos";
import { Studio } from "@/components/sections/Studio";
import { Bar } from "@/components/Bar";
import { Motion } from "@/components/Motion";
import { Splash } from "@/components/Splash";

export default function Page() {
  return (
    <>
      <Splash />
      <Bar />
      <div id="top" className="page">
        <Hero />
        <main>
          <Arcash />
          <Hills />
          <Lbc />
          <Invoice />
          <Lotnis />
          <Pos />
          <Studio />
          <Contact />
        </main>
        <Footer />
      </div>
      <Motion />
    </>
  );
}
