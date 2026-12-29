"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/**
 * The cubic player, playable from its own card. The poster is a real capture of
 * a game in progress; the live app opens in a full-viewport player because the
 * app's board is taller than a card frame and would be clipped or scroll inside
 * one. Nothing loads from the app until a visitor asks for it.
 */
export default function WorkEmbed({
  src,
  poster,
  name,
}: {
  src: string;
  poster: string;
  name: string;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      <div className="work__embed">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="work__embedPoster"
          src={poster}
          alt={`${name}, a game in progress`}
          width={1440}
          height={900}
          loading="lazy"
        />
        <button
          type="button"
          className="work__embedPlay"
          onClick={() => setOpen(true)}
        >
          Play it here
        </button>
      </div>

      {open && mounted && createPortal(
        <div className="work__player" role="dialog" aria-modal="true" aria-label={`${name}, playable`}>
          <div className="work__playerBar">
            <span>{name} · playing the live app</span>
            <button type="button" className="work__playerClose" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <iframe
            className="work__playerFrame"
            src={src}
            title={`${name}, playable`}
            allow="fullscreen"
          />
        </div>,
        document.body
      )}
    </>
  );
}
