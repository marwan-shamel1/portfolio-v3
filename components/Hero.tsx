"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { hero } from "@/lib/content";
import PortraitFX from "@/components/PortraitFX";

/**
 * The hero holds still. It arrives once when the intro hands over, and after
 * that nothing here moves on scroll or on the pointer: both words behave the
 * same way and the portrait keeps its place.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const introPlaying = document.documentElement.dataset.intro === "playing";
    if (!introPlaying || reduced) return;

    gsap.set([".hero__first", ".hero__last"], { opacity: 0, yPercent: 4 });
    gsap.set(".hero__rest", { opacity: 0, y: 14 });

    let done = false;
    const entrance = () => {
      if (done) return;
      done = true;
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .to([".hero__first", ".hero__last"], { opacity: 1, yPercent: 0, duration: 0.9 }, 0)
        .to(".hero__rest", { opacity: 1, y: 0, duration: 0.7, stagger: 0.07 }, 0.12);
    };

    window.addEventListener("intro:done", entrance, { once: true });
    /* backstop: never leave the hero hidden if the intro fails to report */
    const t = window.setTimeout(entrance, 4000);

    return () => {
      window.removeEventListener("intro:done", entrance);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <div className="hero__wrap" id="top">
      <section className="hero" data-tone="paper" data-glow ref={root}>
        <h1 className="hero__name">
          <span className="hero__first">{hero.first}</span>
          <span className="hero__last">{hero.last}</span>
        </h1>
        <div className="hero__figure" data-tilt="7">
          <PortraitFX />
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero__cut" src="/portrait-cut.png" alt="Marwan Shamel" width={451} height={836} />
          </noscript>
        </div>
        <p className="hero__role hero__rest">{hero.role}</p>
        <p className="hero__pitch hero__rest">{hero.pitch}</p>
        <div className="hero__actions hero__rest">
          <a className="btn" href="#work" data-magnet>
            See my work
          </a>
          <a className="btn btn--ghost" href="#contact" data-magnet>
            Get in touch
          </a>
        </div>
        <div className="hero__scroll hero__rest" aria-hidden="true">
          Scroll
        </div>
      </section>
    </div>
  );
}
