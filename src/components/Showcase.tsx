"use client";

import { useState } from "react";
import { Rise } from "./Text";

/**
 * `problem` takes the place of the last word of the headline while someone points at that project.
 *
 * How much of a picture shows depends on its slice: a full slant on a computer, a corner beside the page edge on
 * smaller screens. Pictures with writing in them come in a version for each: `medium` when the slices sit three
 * to a row, `small` when they sit two to a row.
 */
const MEDIUM = "(max-width: 819px)";
const SMALL = "(max-width: 519px)";

const PROJECTS = [
  { id: "arcash", name: "ARcash", note: "Coming soon", problem: "spending", crops: [["small", MEDIUM]] },
  { id: "hills", name: "Hills Educational Consult", note: "Live website", problem: "books" },
  { id: "lbc", name: "LBC Teens", note: "Sunday register", problem: "register", crops: [["small", SMALL], ["medium", MEDIUM]] },
  { id: "invoice", name: "Invoice Calculator", note: "Excel workbook", problem: "invoices", crops: [["small", SMALL], ["medium", MEDIUM]] },
  { id: "lotnis", name: "Lotnis", note: "Our collaboration", problem: "rentals", crops: [["small", SMALL], ["medium", MEDIUM]] },
  { id: "pos", name: "Archer POS", note: "Try the till", problem: "counter", crops: [["small", SMALL], ["medium", MEDIUM]] },
];

/** The slanted project pictures, the headline and the list of names. Pointing at a picture or a name widens the picture, marks the name and finishes the headline with that project's problem. */
export function Showcase() {
  const [active, setActive] = useState<string | null>(null);
  const point = (id: string) => ({
    "data-active": active === id || undefined,
    onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType !== "touch") setActive(id); },
    onPointerLeave: () => setActive(null),
    onFocus: () => setActive(id),
    onBlur: () => setActive(null),
  });
  return (
    <>
      <div className="slices-clip">
        <div className="slices">
          {PROJECTS.map((p, i) => (
            <a key={p.id} href={`#${p.id}`} aria-label={`Go to ${p.name}`} className="slice" data-composed={p.crops ? "" : undefined} style={{ "--i": i } as React.CSSProperties} {...point(p.id)}>
              <span className="slice-drop">
                <picture>
                  {p.crops?.map(([size, media]) => <source key={size} media={media} srcSet={`/img/slice-${p.id}-${size}.webp`} />)}
                  <img src={`/img/slice-${p.id}.webp`} alt="" width={1280} height={1000} fetchPriority="high" />
                </picture>
              </span>
            </a>
          ))}
        </div>
      </div>
      <div className="wrap hero-words">
        <h1>
          <Rise text="Point us at the" />{" "}
          <span className="rise">
            <span style={{ "--i": 4 } as React.CSSProperties}>
              <span className="swap" data-swapped={active ? "" : undefined}>
                <span>problem.</span>
                {PROJECTS.map((p) => <i key={p.id} aria-hidden="true" data-word={`${p.problem}.`} data-on={active === p.id ? "" : undefined} />)}
              </span>
            </span>
          </span>
        </h1>
        <div className="hero-foot">
          <p className="lead">Archer Incorporated builds the software that solves it. We are a studio in Kumasi, Ghana, and these six projects are our work.</p>
          <a href="mailto:archerinc@gmail.com" className="hero-button">Email us</a>
        </div>
      </div>
      <div className="wrap index">
        {PROJECTS.map((p, i) => (
          <a key={p.id} href={`#${p.id}`} style={{ "--i": i } as React.CSSProperties} {...point(p.id)}>
            <span className="index-name">{p.name}</span>
            <span className="index-note">{p.note}</span>
          </a>
        ))}
      </div>
    </>
  );
}
