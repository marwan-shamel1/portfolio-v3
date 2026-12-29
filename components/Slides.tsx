"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Section transitions: each stage slides up into place as it arrives, on the
 * same curve the reference uses (a long, soft ease-out), so moving between
 * sections reads as one continuous slide rather than a jump.
 */
export default function Slides() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = gsap.utils.toArray<HTMLElement>("[data-slide]");
      const tweens = targets.map((el) =>
        gsap.fromTo(
          el,
          { y: 72, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          }
        )
      );
      return () => tweens.forEach((t) => t.kill());
    });

    return () => mm.revert();
  }, []);

  return null;
}
