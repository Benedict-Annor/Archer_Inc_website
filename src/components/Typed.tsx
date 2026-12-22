"use client";

import { useEffect, useRef, useState } from "react";
import { motionOn } from "@/lib/motion";

/** Types one phrase after another. The first phrase is the real text; the longest one holds the space open. */
export function Typed({ phrases }: { phrases: string[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(phrases[0]);
  const longest = phrases.reduce((a, b) => (b.length > a.length ? b : a));

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionOn()) return;
    let timer = 0;
    let which = 0;
    let length = phrases[0].length;
    let erasing = true;
    const step = () => {
      const phrase = phrases[which];
      length += erasing ? -1 : 1;
      setText(phrase.slice(0, length));
      let wait = erasing ? 26 : 62;
      if (erasing && length === 0) { erasing = false; which = (which + 1) % phrases.length; wait = 260; }
      else if (!erasing && length === phrase.length) { erasing = true; wait = 2400; }
      timer = window.setTimeout(step, wait);
    };
    // Only types while it is on screen.
    const io = new IntersectionObserver(([e]) => {
      window.clearTimeout(timer);
      if (e.isIntersecting) timer = window.setTimeout(step, 1600);
    });
    io.observe(el);
    return () => { io.disconnect(); window.clearTimeout(timer); };
  }, [phrases]);

  return (
    <span ref={ref} className="typed">
      <span className="sr-only">“{phrases[0]}”</span>
      <span aria-hidden="true" className="typed-space">“{longest}”</span>
      <span aria-hidden="true" className="typed-text">“{text}<i />”</span>
    </span>
  );
}
