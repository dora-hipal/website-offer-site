"use client";

import { useEffect, useState } from "react";
import { MOCKUP_MAILTO, PRICE_INTRO } from "@/lib/site";
import { ArrowIcon } from "./icons";

/**
 * Sticky mobile CTA (Pixel §9): slides in only after the hero
 * leaves the viewport, hides again at the final CTA (#start).
 */
export function StickyBar() {
  const [pastHero, setPastHero] = useState(false);
  const [atStart, setAtStart] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const hero = document.getElementById("top");
    const start = document.getElementById("start");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target === hero)
            setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0);
          if (e.target === start) setAtStart(e.isIntersecting);
        }
      },
      { threshold: 0 },
    );
    if (hero) io.observe(hero);
    if (start) io.observe(start);
    return () => io.disconnect();
  }, []);

  const visible = pastHero && !atStart;
  return (
    <div
      className={`sticky-bar${visible ? " sticky-bar--visible" : ""}`}
      aria-hidden={!visible}
    >
      <div className="sticky-bar-text">
        <span className="sticky-bar-price">${PRICE_INTRO} intro</span>
        <span className="sticky-bar-note">Free mockup first</span>
      </div>
      <a
        className="cta cta--amber sticky-bar-cta"
        href={MOCKUP_MAILTO}
        tabIndex={visible ? 0 : -1}
      >
        Get free mockup
        <ArrowIcon />
      </a>
    </div>
  );
}
