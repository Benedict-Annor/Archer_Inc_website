"use client";

import { useEffect } from "react";
import { motionOn } from "@/lib/motion";

/**
 * One observer for the whole page, so the sections can stay plain server-rendered markup.
 * - [data-reveal] gets data-in the first time it is on screen; the CSS does the rest.
 * - [data-words] gets --p, from 0 to 1, as it moves up the screen (the studio statement lights up word by word).
 */
export function Motion() {
  useEffect(() => {
    (window as unknown as { __archerMotion?: boolean }).__archerMotion = true;
    if (!motionOn()) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }
      },
      // Everything above the screen counts as seen, so jumping down the page never leaves gaps behind.
      { rootMargin: "1000000px 0px -14% 0px", threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    const words = [...document.querySelectorAll<HTMLElement>("[data-words]")];
    let frame = 0;
    const measure = () => {
      frame = 0;
      const h = window.innerHeight;
      const left = document.documentElement.scrollHeight - h - window.scrollY;
      for (const el of words) {
        const r = el.getBoundingClientRect();
        // On a very tall screen the page can run out before the text gets that high, so finish by then.
        const end = Math.max(h * 0.42, r.top - left + r.height * 0.4 + 20);
        const start = Math.max(h * 0.88, end + 1);
        const p = (start - r.top) / (start - end + r.height * 0.4);
        el.style.setProperty("--p", String(Math.min(1, Math.max(0, p))));
      }
    };
    const queue = () => { frame ||= requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);
  return null;
}
