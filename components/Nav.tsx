"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import ThemeToggle from "@/components/Theme";

const links = [
  { href: "#about", label: "About", id: "about" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#work", label: "Work", id: "work" },
  { href: "#education", label: "Experience", id: "education" },
  { href: "#contact", label: "Contact", id: "contact" },
];

/**
 * Nav with the machine on it. A light slides to the section you are in and the
 * robot rides it: it hops from icon to icon when the page moves, with the same
 * timing curve as the reference (a squash on take-off, a sine-in-out flight
 * whose length grows with the distance, and a back.out landing).
 */
export default function Nav() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const pill = useRef<HTMLDivElement>(null);
  const blob = useRef<HTMLSpanElement>(null);
  const bot = useRef<HTMLSpanElement>(null);
  const linksBox = useRef<HTMLElement>(null);
  const here = useRef<string>("");
  const hop = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll<HTMLElement>("section[id]").forEach((s) => observer.observe(s));
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* where a link sits inside the pill, measured now */
  const spot = (id: string) => {
    const box = linksBox.current?.getBoundingClientRect();
    const link = linksBox.current?.querySelector<HTMLElement>(`a[href="#${id}"]`);
    if (!box || !link) return null;
    const b = link.getBoundingClientRect();
    return { x: b.left - box.left, w: b.width, mid: b.left - box.left + b.width / 2 };
  };

  const body = () => bot.current?.querySelector<SVGGElement>('[data-bot="body"]') ?? null;
  const eyes = () => bot.current?.querySelector<SVGGElement>('[data-bot="eyes"]') ?? null;
  /* where the light and the machine are right now, so a new hop can start from the middle of the last one */
  const now = useRef({ x: 0, w: 0, mid: 0 });

  const put = (to: { x: number; w: number; mid: number }) => {
    now.current = to;
    if (blob.current) gsap.set(blob.current, { x: to.x, width: to.w, autoAlpha: 1 });
    if (bot.current) gsap.set(bot.current, { x: to.mid, autoAlpha: 1 });
  };

  const place = (id: string) => {
    const p = spot(id);
    if (!p) return;
    put({ x: p.x, w: p.w, mid: p.x + 4 });
    /* land squarely: a hop that was interrupted must not leave it tilted */
    if (bot.current) gsap.set(bot.current, { y: 0, rotation: 0 });
    const el = body();
    if (el) gsap.set(el, { scaleX: 1, scaleY: 1, transformOrigin: "50% 100%" });
  };

  /* the hop: the reference's timeline and easings, with the arc scaled to our smaller robot */
  const go = (last: string, id: string) => {
    const target = spot(id);
    if (!target || !bot.current || !blob.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      place(id);
      return;
    }
    const busy = !!hop.current?.isActive();
    hop.current?.kill();
    const held = { ...now.current };
    const start = spot(last);
    const from = () =>
      busy || !start ? held : { x: start.x, w: start.w, mid: start.x + 4 };
    const to = () => ({ x: target.x, w: target.w, mid: target.x + 4 });
    const far = Math.abs(to().mid - from().mid);
    const side = Math.sign(to().mid - from().mid) || 1;
    const time = gsap.utils.clamp(0.42, 0.74, 0.36 + far / 900);
    const k = { bot: 0, blob: 0 };
    const step = () => {
      const a = from();
      const b = to();
      const mix = gsap.utils.interpolate;
      put({ x: mix(a.x, b.x, k.blob), w: mix(a.w, b.w, k.blob), mid: mix(a.mid, b.mid, k.bot) });
    };
    const rest = () => {
      if (hop.current?.isActive()) return;
      place(id);
    };
    const el = body();
    const ey = eyes();
    const tl = gsap.timeline({ onUpdate: step, onComplete: () => gsap.delayedCall(0, rest) });
    if (el) {
      tl.to(el, { scaleX: 1.14, scaleY: 0.8, duration: 0.1, ease: "power2.out", transformOrigin: "50% 100%" }, 0)
        .to(el, { scaleX: 0.93, scaleY: 1.1, duration: 0.14 }, 0.1)
        .to(el, { scaleX: 1.16, scaleY: 0.82, duration: 0.08, ease: "power2.out" }, 0.1 + time)
        .to(el, { scaleX: 1, scaleY: 1, duration: 0.34, ease: "back.out(2.4)" }, 0.18 + time);
    }
    if (ey) {
      tl.to(ey, { x: side * 2.6, y: 0, duration: 0.12 }, 0).to(ey, { x: 0, duration: 0.3 }, 0.2 + time);
    }
    tl.to(k, { bot: 1, duration: time, ease: "sine.inOut" }, 0.1)
      .to(k, { blob: 1, duration: time + 0.1, ease: "power3.inOut" }, 0.06)
      .to(bot.current, { y: -Math.min(10, (9 + far / 14) * 0.5), duration: time / 2, ease: "power2.out", yoyo: true, repeat: 1 }, 0.1)
      .to(bot.current, { rotation: side * 9, duration: time / 2, ease: "sine.out", yoyo: true, repeat: 1 }, 0.1);
    hop.current = tl;
  };

  useEffect(() => {
    if (!active) {
      /* the page opens on the hero, which belongs to About */
      if (!here.current) setActive("about");
      return;
    }
    if (!here.current) {
      here.current = active;
      place(active);
      return;
    }
    if (here.current === active) return;
    const from = here.current;
    here.current = active;
    go(from, active);
  }, [active]);

  /* the machine leans towards the pointer when it is not flying */
  const onMove = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || !bot.current || hop.current?.isActive()) return;
    const b = bot.current.getBoundingClientRect();
    const dx = event.clientX - (b.left + b.width / 2);
    const k = Math.max(-1, Math.min(1, dx / 220));
    gsap.to(bot.current, { rotation: k * 6, duration: 0.35, overwrite: "auto" });
  };

  return (
    <header className="nav" data-open={open}>
      <div className="nav__pill" ref={pill} onPointerMove={onMove}>
        <a className="nav__brand" href="#top" aria-label="Marwan Shamel, home">
          <span className="nav__mark" aria-hidden="true">
            MS
          </span>
          <span className="nav__name">Marwan Shamel</span>
        </a>
        <nav className="nav__links" aria-label="Main" ref={linksBox}>
          <span className="nav__hi" ref={blob} aria-hidden="true" />
          {links.map((l) => (
            <a key={l.id} href={l.href} data-active={active === l.id}>
              {l.label}
            </a>
          ))}
          <span className="nav__bot" ref={bot} aria-hidden="true">
            <svg viewBox="0 0 40 40" width="20" height="20">
              <defs>
                <linearGradient id="botSteel" x1="0.2" y1="0" x2="0.8" y2="1">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset="0.55" stopColor="#e2e5ea" />
                  <stop offset="1" stopColor="#b3b9c4" />
                </linearGradient>
              </defs>
              <g data-bot="body">
                <rect x="15.5" y="28" width="9" height="8" rx="3" fill="#a9b0bb" />
                <rect x="2.5" y="2.5" width="35" height="27" rx="13" fill="url(#botSteel)" />
                <rect x="10" y="11.5" width="20" height="8.5" rx="4.25" fill="#14161a" />
                <g data-bot="eyes">
                  <circle cx="16.4" cy="15.7" r="2.7" fill="#dc143c" />
                  <circle cx="23.6" cy="15.7" r="2.7" fill="#dc143c" />
                </g>
              </g>
            </svg>
          </span>
        </nav>
        <div className="nav__side">
          <ThemeToggle />
          <a className="btn btn--small nav__start" href="#contact">
            Start a project
          </a>
          <button
            className="nav__menu"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <div className="nav__sheet">
        {links.map((l) => (
          <a key={l.id} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </div>
    </header>
  );
}
