"use client";

import { useEffect, useState } from "react";

type Mode = "dark" | "light";

/** Light and dark are two designed surfaces, not an inverted filter. */
export function applyTheme(mode: Mode) {
  document.documentElement.dataset.theme = mode;
  window.dispatchEvent(new Event("ms-theme"));
  try {
    localStorage.setItem("theme", mode);
  } catch {
    /* private mode: the choice just does not persist */
  }
}

export default function ThemeToggle() {
  const [mode, setMode] = useState<Mode>("dark");

  useEffect(() => {
    let start: Mode = "light";
    try {
      const saved = localStorage.getItem("theme") as Mode | null;
      if (saved === "light" || saved === "dark") start = saved;
    } catch {
      /* keep the default */
    }
    setMode(start);
    document.documentElement.dataset.theme = start;
  }, []);

  /* the same reveal the second reference uses: a circular wipe from the
     button, through the View Transitions API, skipped under reduced motion */
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next: Mode = mode === "dark" ? "light" : "dark";
    const swap = () => {
      setMode(next);
      applyTheme(next);
    };
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      swap();
      return;
    }
    const r = event.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    doc.startViewTransition(swap).ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
        },
        { duration: 750, easing: "cubic-bezier(0.6, 0, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  };

  return (
    <button
      type="button"
      className="theme"
      onClick={toggle}
      aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      <span className="theme__track" aria-hidden="true">
        <span className="theme__dot">{mode === "dark" ? "◐" : "◑"}</span>
      </span>
    </button>
  );
}
