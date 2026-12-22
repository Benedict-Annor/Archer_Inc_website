"use client";

import { useState } from "react";

/**
 * How much of a picture shows depends on its slice: a full slant on a computer, a corner beside the page edge on
 * smaller screens. Pictures with writing in them come in a version for each: `medium` when the slices sit three
 * to a row, `small` when they sit two to a row.
 */
const MEDIUM = "(max-width: 819px)";
const SMALL = "(max-width: 519px)";

const PROJECTS = [
  { id: "arcash", name: "ARcash", note: "Coming soon", crops: [["small", MEDIUM]] },
  { id: "hills", name: "Hills Educational Consult", note: "Live website" },
  { id: "lbc", name: "LBC Teens", note: "Sunday register", crops: [["small", SMALL], ["medium", MEDIUM]] },
  { id: "invoice", name: "Invoice Calculator", note: "Excel workbook", crops: [["small", SMALL], ["medium", MEDIUM]] },
  { id: "lotnis", name: "Lotnis", note: "Our collaboration", crops: [["small", SMALL], ["medium", MEDIUM]] },
  { id: "pos", name: "Archer POS", note: "Try the till", crops: [["small", SMALL], ["medium", MEDIUM]] },
];

/** The slanted project pictures and the list under them. Pointing at either one widens the picture and marks the name. */
export function Slices() {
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
