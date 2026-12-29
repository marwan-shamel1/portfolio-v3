"use client";

import { useEffect, useRef } from "react";
import { createGround, type Ground } from "@/components/land";

/**
 * The ground under the whole site, ported from the first reference: one fixed
 * canvas and one shader that draws a landscape of paper sheets with height
 * lines between the steps. It scrolls a little slower than the page, rises
 * under the pointer so only the lines near it bend, and changes tone where a
 * section does. Only the palette is ours.
 */
export default function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let ground: Ground | null = null;
    try {
      ground = createGround(ref.current!);
    } catch (e) {
      console.error(e);
    }
    if (ground) document.documentElement.dataset.ground = "on";
    const remeasure = () => dispatchEvent(new Event("mf-layout"));
    remeasure();
    const box = new ResizeObserver(remeasure);
    box.observe(document.body);
    document.fonts?.ready.then(remeasure);
    return () => {
      box.disconnect();
      delete document.documentElement.dataset.ground;
      ground?.dispose();
    };
  }, []);

  return <canvas className="backdrop" ref={ref} aria-hidden="true" />;
}
