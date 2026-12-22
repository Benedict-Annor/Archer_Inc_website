"use client";

import { useEffect, useRef, useState } from "react";
import { motionOn } from "@/lib/motion";
import { Mark } from "./Logo";

const STOPS = [
  ["arcash", "ARcash"],
  ["hills", "Hills"],
  ["lbc", "LBC Teens"],
  ["invoice", "Invoice Calculator"],
  ["lotnis", "Lotnis"],
  ["pos", "Archer POS"],
  ["studio", "Studio"],
  ["contact", "Contact"],
];

/** A slim menu that takes over once the top of the page has scrolled away, and marks the section on screen. */
export function Bar() {
  const names = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const top = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { rootMargin: "-64px 0px 0px 0px" });
    top.observe(document.querySelector(".hero")!);
    // A line 40% of the way down the screen: the section it crosses is the one being read.
    const line = new IntersectionObserver(
      (entries) => { for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id); },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    for (const [id] of STOPS) line.observe(document.getElementById(id)!);
    return () => { top.disconnect(); line.disconnect(); };
  }, []);

  // On a phone the names do not all fit, so the current one is brought to the middle.
  useEffect(() => {
    const row = names.current;
    const link = row?.querySelector<HTMLElement>("[aria-current]");
    if (!row || !link) return;
    row.scrollTo({ left: link.offsetLeft - (row.clientWidth - link.offsetWidth) / 2, behavior: motionOn() ? "smooth" : "auto" });
  }, [current]);

  return (
    <nav aria-label="Sections" className="bar" data-show={show ? "" : undefined}>
      <div className="wrap bar-row">
        <a href="#top" aria-label="Back to the top" className="bar-home"><Mark size={42} tone="light" /></a>
        <div ref={names} className="bar-names">
          {STOPS.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined}>{name}</a>)}
        </div>
      </div>
    </nav>
  );
}
