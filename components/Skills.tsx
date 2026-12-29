"use client";

import { useEffect, useRef, useState } from "react";
import { skillGroups } from "@/lib/content";

const apiRows = [
  { method: "POST", path: "/api/auth/login" },
  { method: "GET", path: "/api/products?page=2" },
  { method: "POST", path: "/api/orders" },
  { method: "PATCH", path: "/api/orders/{id}" },
  { method: "GET", path: "/api/inventory/low" },
];

const tables = [
  "products",
  "orders",
  "order_items",
  "inventory",
  "suppliers",
  "users",
  "roles",
  "audit_log",
];

/**
 * Skills: a full-viewport stage with two columns. The left column swaps to the
 * group you are passing as the section scrolls, the right column shows what
 * that layer looks like in a running service.
 */
export default function Skills() {
  const root = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const pick = () => {
      const r = el.getBoundingClientRect();
      const travel = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(0.999, Math.max(0, -r.top / travel));
      const i = Math.min(skillGroups.length - 1, Math.floor(p * skillGroups.length));
      setAt((prev) => (prev === i ? prev : i));
    };
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    window.addEventListener("resize", pick);
    return () => {
      window.removeEventListener("scroll", pick);
      window.removeEventListener("resize", pick);
    };
  }, []);

  return (
    <section className="skills" id="skills" data-tone="night" ref={root}>
      <div className="skills__pin">
        <div className="wrap skills__grid" data-slide>
          <div className="skills__head">
            <p className="eyebrow">Skills</p>
            <h2 className="title">What I work with</h2>
            <ol className="skills__dots" aria-hidden="true">
              {skillGroups.map((g, i) => (
                <li key={g.id} data-on={i === at} />
              ))}
            </ol>
          </div>

          <div className="skills__list">
            {skillGroups.map((group, i) => (
              <article className="skills__group" data-on={i === at} key={group.id}>
                <h3>{group.title}</h3>
                <p className="skills__line">{group.line}</p>
                <ul className="skills__tools">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="skills__also">{group.also}</p>
                <p className="skills__seen">
                  See it in <b>{group.seen.join(", ")}</b>
                </p>
              </article>
            ))}
          </div>

          <div className="skills__stage" aria-hidden="true" data-tilt="4">
            <div className="skills__scene">
              <div className="skills__sheet skills__data" data-on={at === 1}>
                <div className="skills__tab">
                  <i />
                  PostgreSQL
                </div>
                <ul>
                  {tables.map((t) => (
                    <li key={t}>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="skills__sheet skills__api" data-on={at === 0}>
                <div className="skills__tab">
                  <i />
                  Express API
                </div>
                <ul>
                  {apiRows.map((r) => (
                    <li key={r.path}>
                      <b>{r.method}</b>
                      {r.path}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="skills__sheet skills__page" data-on={at === 2 || at === 3}>
                <div className="skills__tab">Nile &amp; Thread</div>
                <div className="skills__chat">
                  <div className="skills__bubble skills__bubble--in">
                    عندك اللينين أوفرشيرت مقاس M؟
                  </div>
                  <div className="skills__bubble">آه، متوفر بالمقاس M بلونين. سعره ٧٤٠ جنيه.</div>
                </div>
                <div className="skills__cards">
                  {["Linen overshirt", "Olive shirt", "Wide trousers"].map((n) => (
                    <div className="skills__card" key={n}>
                      <b />
                      {n}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
