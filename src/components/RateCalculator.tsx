"use client";

import { useState } from "react";
import { cedis } from "@/lib/money";
import { spark } from "@/lib/motion";
import { Roll } from "./Roll";

const CFA = 820;
const PIECES = 3 * 24;
const LOWEST = 15;
const HIGHEST = 40;

/** Line 1 of the sample invoice, worked out the way the workbook does it: cedis per 1,000 CFA, rounded to the pesewa. */
export function RateCalculator() {
  const [rate, setRate] = useState(24);
  const each = Math.round((CFA * rate) / 10) / 100;
  const change = (by: number) => (e: React.MouseEvent) => {
    const next = Math.min(HIGHEST, Math.max(LOWEST, rate + by));
    if (next === rate) return;
    setRate(next);
    spark(e, "#00A86B");
  };
  return (
    <div className="rate">
      <div className="rate-top">
        <span className="rate-label">Cedis for 1,000 CFA</span>
        <div className="stepper">
          <button type="button" aria-label="Lower the rate" onClick={change(-1)} aria-disabled={rate === LOWEST}>−</button>
          <span aria-live="polite"><Roll value={String(rate)} /></span>
          <button type="button" aria-label="Raise the rate" onClick={change(1)} aria-disabled={rate === HIGHEST}>+</button>
        </div>
      </div>
      <div className="rate-lines">
        <div><span>Body lotion 500 ml, 820 CFA</span><Roll value={cedis(each)} /></div>
        <div><strong>3 cartons of 24</strong><strong><Roll value={cedis(each * PIECES)} /></strong></div>
      </div>
    </div>
  );
}
