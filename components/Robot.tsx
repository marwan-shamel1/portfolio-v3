"use client";

import { useEffect, useRef } from "react";

/**
 * The robot: his own face as a machine, sitting on the pointer. It trails the
 * cursor with a spring, leans into the direction of travel, and jumps when a
 * link takes you somewhere.
 */
export default function Robot() {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = el.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (navigator.maxTouchPoints > 0 && !window.matchMedia("(pointer: fine)").matches) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let vx = 0;
    let vy = 0;
    let raf = 0;
    let visible = false;

    const loop = () => {
      const dx = tx - x;
      const dy = ty - y;
      vx += dx * 0.22;
      vy += dy * 0.22;
      vx *= 0.72;
      vy *= 0.72;
      x += vx;
      y += vy;
      const tilt = Math.max(-14, Math.min(14, vx * 0.9));
      const squash = 1 + Math.min(0.16, Math.abs(vy) * 0.012);
      node.style.transform = `translate3d(${x - 30}px, ${y - 34}px, 0) rotate(${tilt}deg) scale(${1 / squash}, ${squash})`;
      raf = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      tx = event.clientX;
      ty = event.clientY;
      if (!visible) {
        visible = true;
        x = tx;
        y = ty;
        node.dataset.on = "true";
        raf = requestAnimationFrame(loop);
      }
    };

    /* a jump on every navigation: the robot hops, then lands on the target */
    const onNavigate = (event: MouseEvent) => {
      const link = (event.target as HTMLElement)?.closest?.("a[href^='#']");
      if (!link) return;
      node.dataset.jump = "true";
      window.setTimeout(() => {
        node.dataset.jump = "false";
      }, 620);
      const id = link.getAttribute("href") || "";
      const target = id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
      if (target) {
        const r = target.getBoundingClientRect();
        tx = Math.min(window.innerWidth - 40, Math.max(40, r.left + r.width / 2));
        ty = 120;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("click", onNavigate);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("click", onNavigate);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="robot" ref={el} aria-hidden="true" data-on="false" data-jump="false">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/robot-head.png" alt="" width={58} height={70} />
    </div>
  );
}
