import { education, experience } from "@/lib/content";

export default function Education() {
  return (
    <section className="section edu" id="education" data-tone="paper">
      <div className="wrap" data-slide>
        <p className="eyebrow">Education &amp; experience</p>
        <h2 className="title">Where it comes from</h2>

        <div className="edu__sheets">
          <article className="edu__sheet">
            <div>
              <p className="edu__kicker">Degree</p>
              <h3>{education.degree}</h3>
              <p className="edu__from">{education.school}</p>
              <ul className="edu__points">
                {education.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="edu__time">
              <p className="edu__when">{education.when}</p>
              <p className="edu__gpa">{education.gpa}</p>
            </div>
          </article>

          <article className="edu__sheet">
            <div>
              <p className="edu__kicker">Experience</p>
              <ul className="edu__exp">
                {experience.map((e) => (
                  <li key={`${e.org}-${e.role}`}>
                    <span className="edu__expRole">{e.role}</span>
                    <span className="edu__expOrg">{e.org}</span>
                    <span className="edu__expWhen">{e.when}</span>
                    <span className="edu__expNote">{e.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        <div className="edu__certs">
          <p className="eyebrow">Certificates</p>
          <ul>
            {education.certificates.map((c) => (
              <li key={c.name}>
                <b>{c.name}</b>
                <span>{c.org}</span>
                <em>{c.when}</em>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
