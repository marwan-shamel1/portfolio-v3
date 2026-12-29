"use client";

import { useEffect } from "react";

/**
 * Page-wide pointer field. The page reacts to the cursor the way the
 * references do, outside the nav:
 *   [data-tilt]   leans towards the pointer (hero portrait, work cards)
 *   [data-magnet] pulls towards the pointer (buttons)
 *   [data-glow]   carries a soft highlight under the pointer
 * Mouse only, and nothing at all under reduced motion.
 */
export default function Cursor() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (navigator.maxTouchPoints > 0 && !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    let mx = 0;
    let my = 0;

    const apply = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of document.querySelectorAll<HTMLElement>("[data-tilt]")) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -240 || r.top > vh + 240) continue;
        const nx = Math.max(-1, Math.min(1, (mx - (r.left + r.width / 2)) / (r.width * 0.85)));
        const ny = Math.max(-1, Math.min(1, (my - (r.top + r.height / 2)) / (r.height * 0.85)));
        const depth = Number(el.dataset.tilt || 5);
        el.style.transform = `perspective(1200px) rotateX(${(-ny * depth).toFixed(2)}deg) rotateY(${(
          nx * depth
        ).toFixed(2)}deg) translate3d(${(nx * 9).toFixed(1)}px, ${(ny * 7).toFixed(1)}px, 0)`;
      }
      for (const el of document.querySelectorAll<HTMLElement>("[data-magnet]")) {
        const r = el.getBoundingClientRect();
        const dx = mx - (r.left + r.width / 2);
        const dy = my - (r.top + r.height / 2);
        const reach = Math.max(r.width, r.height) * 0.6 + 48;
        if (Math.hypot(dx, dy) < reach) {
          el.style.transform = `translate3d(${(dx * 0.14).toFixed(1)}px, ${(dy * 0.16).toFixed(1)}px, 0)`;
        } else {
          el.style.transform = "";
        }
      }
      for (const el of document.querySelectorAll<HTMLElement>("[data-glow]")) {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        el.style.setProperty("--gx", `${Math.round(mx - r.left)}px`);
        el.style.setProperty("--gy", `${Math.round(my - r.top)}px`);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mx = event.clientX;
      my = event.clientY;
      document.documentElement.dataset.pointer = "on";
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const reset = () => {
      document.documentElement.dataset.pointer = "off";
      for (const el of document.querySelectorAll<HTMLElement>("[data-tilt],[data-magnet]")) {
        el.style.transform = "";
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", reset);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
