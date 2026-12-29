"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { about } from "@/lib/content";

/**
 * About: a full-viewport stage that holds while the section scrolls, with the
 * statement filling in word by word as it holds.
 */
export default function About() {
  const root = useRef<HTMLElement>(null);
  const statement = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!statement.current || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const words = statement.current!.querySelectorAll("span");
      const tween = gsap.fromTo(
        words,
        { opacity: 0.2 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.4,
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
          },
        }
      );
      return () => tween.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="about" id="about" data-tone="paper" data-glow ref={root}>
      <div className="about__pin" data-slide>
        <div className="wrap">
          <p className="eyebrow">About</p>
          <h2 className="about__statement" ref={statement}>
            {about.statement.split(" ").map((word, i) => (
              <span key={`${word}-${i}`}>{word}{" "}</span>
            ))}
          </h2>
          <div className="about__lower">
            <dl className="about__facts">
              {about.facts.map((f) => (
                <div key={f.term}>
                  <dt>{f.term}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="about__cta">
              <a className="btn" href="#work" data-magnet>
                See my work
              </a>
              <a className="btn btn--ghost" href="#contact" data-magnet>
                Start a project
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
