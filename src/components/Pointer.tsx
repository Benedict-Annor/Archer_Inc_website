"use client";

import { useEffect, useRef } from "react";
import { hasHover, motionOn } from "@/lib/motion";

type Props = { children: React.ReactNode; className?: string };

/** Tips its content toward the mouse, like a card held in the hand. */
export function Tilt({ children, className = "", max = 9 }: Props & { max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch" || !motionOn()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${(x * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-y * max * 1.4).toFixed(2)}deg`);
  };
  const leave = () => {
    ref.current?.style.removeProperty("--ry");
    ref.current?.style.removeProperty("--rx");
  };
  return <div ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}><div className="tilt-face">{children}</div></div>;
}

/** Leans toward the mouse when it comes near, and lets go when it leaves. */
export function Magnet({ children, className = "", reach = 90 }: Props & { reach?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !motionOn() || !hasHover()) return;
    let near = false;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const inside = Math.abs(dx) < r.width / 2 + reach && Math.abs(dy) < r.height / 2 + reach;
      if (!inside && !near) return;
      near = inside;
      el.style.setProperty("--mx", inside ? `${(dx * 0.16).toFixed(1)}px` : "0px");
      el.style.setProperty("--my", inside ? `${(dy * 0.12).toFixed(1)}px` : "0px");
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reach]);
  return <div ref={ref} className={`magnet ${className}`}>{children}</div>;
}
