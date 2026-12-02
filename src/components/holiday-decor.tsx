"use client";

import { useEffect, useState } from "react";

/**
 * Light New Year decoration (owner decision 2026-11-14/15, network task): a thin
 * garland along the very top of the page and a few snowflakes drifting across the
 * header area. Shown automatically from Dec 10 to Jan 10 (visitor's local date) —
 * nothing to switch off in January. No network requests, no layout impact
 * (absolutely positioned, pointer-events none, clipped), well under 5 KB, and the
 * snowflakes stand still under prefers-reduced-motion.
 *
 * QA: localStorage "izn:decor" = "on" forces it on, "off" forces it off.
 */
const FLAKES = Array.from({ length: 12 }, (_, i) => ({
  left: 4 + i * 8.2,
  size: 9 + (i % 4) * 3,
  delay: -((i * 1.7) % 9),
  dur: 7 + (i % 5) * 1.6,
}));

function inWindow(d: Date): boolean {
  const m = d.getMonth() + 1;
  const day = d.getDate();
  return (m === 12 && day >= 10) || (m === 1 && day <= 10);
}

export function HolidayDecor() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let force: string | null = null;
    try {
      force = localStorage.getItem("izn:decor");
    } catch {
      /* storage blocked */
    }
    setOn(force === "on" ? true : force === "off" ? false : inWindow(new Date()));
  }, []);
  if (!on) return null;

  return (
    <div aria-hidden className="izn-decor print:hidden">
      <style>{`
.izn-decor{position:absolute;top:0;left:0;right:0;height:64px;overflow:hidden;pointer-events:none;z-index:40}
.izn-garland{position:absolute;top:0;left:0;right:0;height:3px;background:repeating-linear-gradient(90deg,#e5484d 0 14px,#46a758 14px 28px,#f5d90a 28px 42px,#3e63dd 42px 56px)}
.izn-flake{position:absolute;top:-14px;color:var(--accent);opacity:.55;animation:izn-fall linear infinite}
@keyframes izn-fall{to{transform:translate3d(14px,80px,0) rotate(90deg);opacity:0}}
@media (prefers-reduced-motion:reduce){.izn-flake{animation:none;top:10px}}
`}</style>
      <div className="izn-garland" />
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="izn-flake"
          style={{ left: `${f.left}%`, fontSize: f.size, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s` }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
