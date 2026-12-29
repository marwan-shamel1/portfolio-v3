"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * A 2D canvas that flies the camera into the word WORK while the section is
 * pinned, then fills the screen so the next section appears out of it.
 * Same idea as the reference site, without shipping a 3D library.
 */
export default function Turn() {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = root.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      box.dataset.motion = "none";
      return;
    }
    box.dataset.motion = "full";

    gsap.registerPlugin(ScrollTrigger);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let progress = 0;
    const fontFamily =
      getComputedStyle(document.documentElement).getPropertyValue("--font-montserrat") ||
      "sans-serif";

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const p = Math.min(1, Math.max(0, progress));

      // fade the word out as the fill takes over
      ctx.globalAlpha = 1 - Math.min(1, Math.max(0, (progress - 1.02) / 0.3));
      if (p >= 0.985) {
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        return;
      }

      const size = Math.min(0.36 * w, 0.62 * h);
      ctx.font = `800 ${size}px ${fontFamily}`;
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "#f5f6f7";

      const full = ctx.measureText("WORK").width;
      const baseline = 0.7 * size;
      const pivot =
        ctx.measureText("WOR").width + 0.135 * size - full / 2; // keep the O centred
      const zoom = Math.exp(Math.log(46) * Math.pow(p, 1.6));
      const dpr = canvas.width / w;

      ctx.setTransform(zoom * dpr, 0, 0, zoom * dpr, (w / 2 - ((zoom - 46) / 45) * pivot - pivot * zoom) * dpr, (h / 2) * dpr);
      ctx.fillText("WORK", -full / 2, baseline / 2);
    };

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    document.fonts.ready.then(resize);
    window.addEventListener("resize", draw);

    const trigger = ScrollTrigger.create({
      trigger: box,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progress = 1.5 * self.progress;
        draw();
      },
    });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", draw);
      trigger.kill();
    };
  }, []);

  return (
    <div className="turn" ref={root} data-tone="night">
      <div className="turn__stage">
        <p className="turn__word">WORK</p>
        <canvas className="turn__canvas" ref={canvasRef} aria-hidden="true" />
      </div>
    </div>
  );
}
