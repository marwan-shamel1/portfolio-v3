"use client";

import { useEffect, useRef } from "react";
import { createPortrait, type Portrait } from "@/components/portrait";

/**
 * The portrait, ported from the first reference: two aligned pictures on one
 * WebGL canvas. The photo sits on top; a mask records where the pointer has
 * been, and inside that mask the machine replaces the photo outright, then
 * fades back as the trail decays. Only the two pictures are ours.
 */
export default function PortraitFX() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let gone = false;
    let portrait: Portrait | null = null;

    createPortrait(canvas, "/portrait-cut.png", "/robot-machine.png", () => gone)
      .then((p) => {
        if (gone || !p) return;
        portrait = p;
        p.set(1, 0, true);
        /* the canvas now carries the photo itself: the plain picture behind it must go,
           or his body would show through the parts of the machine that are transparent */
        const under = canvas.previousElementSibling as HTMLImageElement | null;
        if (under) under.style.visibility = "hidden";
      })
      .catch(() => undefined); // without WebGL the plain picture underneath stays

    return () => {
      gone = true;
      portrait?.dispose();
    };
  }, []);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- lines up pixel for pixel with the canvas */}
      <img className="hero__cut" src="/portrait-cut.png" alt="Marwan Shamel" width={451} height={836} />
      <canvas className="hero__cut--canvas" ref={canvasRef} aria-hidden="true" />
    </>
  );
}
