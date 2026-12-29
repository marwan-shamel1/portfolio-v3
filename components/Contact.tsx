"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contact } from "@/lib/content";

export default function Contact() {
  const word = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!word.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.fromTo(
        word.current!.querySelectorAll("span"),
        { yPercent: 30, opacity: 0.2 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.08,
          ease: "expo.out",
          duration: 1,
          scrollTrigger: { trigger: word.current, start: "top 92%" },
        }
      );
      return () => tween.kill();
    });
    return () => mm.revert();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.emails[0]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="contact" id="contact" data-tone="night" data-glow>
      <div className="wrap contact__inner" data-slide>
        <p className="eyebrow">Contact</p>
        <h2>Get in touch</h2>
        <div className="contact__columns">
          <div>
            <p className="contact__line">
              I&apos;m in Cairo, open to backend and full-stack roles. Tell me what you&apos;re
              building and <em>I&apos;ll tell you how I&apos;d build the back of it.</em>
            </p>
          </div>
          <div className="contact__direct">
            <a className="contact__mail" href={`mailto:${contact.emails[0]}`}>
              {contact.emails[0]}
            </a>
            <a className="contact__mail" href={`mailto:${contact.emails[1]}`}>
              {contact.emails[1]}
            </a>
            <button className="btn btn--small" onClick={copy} type="button">
              {copied ? "Copied" : "Copy email"}
            </button>
            <div className="contact__ways">
              {contact.ways.map((w) => (
                <a key={w.label} href={w.href} target="_blank" rel="noreferrer">
                  <span>{w.label}</span>
                  <span>{w.value}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="contact__word" ref={word} aria-hidden="true">
          <span>Marwan</span>
          <span>Shamel</span>
        </div>

        <div className="contact__end">
          <span>Mohandessin, Cairo, Egypt · © 2026 Marwan Shamel</span>
          <nav aria-label="Elsewhere">
            <a href="https://github.com/marwan-shamel1" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://linkedin.com/in/marwan-shamel" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="#top">Back to top</a>
            <button
              type="button"
              className="contact__replay"
              onClick={() => {
                const play = (window as unknown as { __introPlay?: () => void }).__introPlay;
                if (play) {
                  play();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            >
              Replay the intro
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
}
