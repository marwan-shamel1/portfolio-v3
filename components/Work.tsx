import { projects, moreBuilds } from "@/lib/content";
import WorkEmbed from "./WorkEmbed";

const glyphs = ["01", "02", "03", "04", "05", "06"];

/**
 * Work: sticky cards. Each card sticks near the top of the viewport while the
 * next one travels up over it, the same composition as the reference: name and
 * kind, the writing, and the real screenshot in a browser frame.
 */
export default function Work() {
  return (
    <section className="work" id="work" data-tone="paper">
      <div className="wrap">
        <header className="work__intro" data-slide>
          <p className="eyebrow">Work</p>
          <h2 className="title">Things I built</h2>
          <p className="work__count">{projects.length} projects, built end to end.</p>
        </header>

        <div className="work__stack">
          {projects.map((p, i) => (
            <div className="work__item" key={p.slug}>
              <article className="work__card" data-tone="night" data-tilt="3">
                <header className="work__head">
                  <span className="work__num" aria-hidden="true">
                    {glyphs[i]}
                  </span>
                  <h3>{p.name}</h3>
                  <p className="work__kind">{p.kind}</p>
                </header>

                <div className="work__text">
                  <p className="work__summary">{p.summary}</p>
                  <p className="work__made">{p.made}</p>
                  {p.links.length > 0 && (
                    <div className="work__links">
                      {p.links.map((l) => (
                        <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                          {l.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <figure className="work__frame">
                  <div className="work__bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>{p.live ?? p.slug}</span>
                  </div>
                  {p.image ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      className={p.fit === "contain" ? "work__shot work__shot--contain" : "work__shot"}
                      src={p.image}
                      alt={`${p.name}, running`}
                      width={1440}
                      height={900}
                      loading="lazy"
                    />
                  ) : (
                    <div className="work__noshot">
                      <span className="work__noshotLabel">No public deployment</span>
                      <span className="work__noshotNote">
                        Not deployed publicly, so there is no screenshot to show. The stack is real,
                        the panel is typographic.
                      </span>
                    </div>
                  )}
                </figure>

                <footer className="work__foot">
                  <dl className="work__spec">
                    {p.spec.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="work__tags">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </footer>
              </article>
            </div>
          ))}
        </div>

        <div className="work__more" data-slide>
          <p className="eyebrow">More builds</p>
          <h2 className="title">Smaller, still built</h2>
          <ul>
            {moreBuilds.map((b) => (
              <li key={b.name}>
                {b.embed ? (
                  <div className="work__moreItem">
                    <WorkEmbed src={b.embed} poster={b.image ?? ""} name={b.name} />
                    <a href={b.href} target="_blank" rel="noreferrer">
                      <span className="work__moreName">{b.name}</span>
                      <span className="work__moreNote">{b.note}</span>
                      <span className="work__moreStack">{b.stack}</span>
                    </a>
                  </div>
                ) : (
                <a href={b.href} target="_blank" rel="noreferrer">
                  {b.image && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      className="work__moreShot"
                      src={b.image}
                      alt={`${b.name}, running`}
                      width={1440}
                      height={900}
                      loading="lazy"
                    />
                  )}
                  <span className="work__moreName">{b.name}</span>
                  <span className="work__moreNote">{b.note}</span>
                  <span className="work__moreStack">{b.stack}</span>
                </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
