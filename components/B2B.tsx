import { b2b, type Locale } from "@/lib/content";
import { waLink } from "@/lib/links";

export default function B2B({ locale }: { locale: Locale }) {
  const msg =
    locale === "es"
      ? "Hola Decoplast, necesito el dossier técnico para profesionales."
      : "Hi Decoplast, I'd like the technical dossier for trade clients.";

  return (
    <section className="section b2b" id="empresas">
      <div className="container">
        <div className="b2b__grid">
          <div data-reveal>
            <span className="kicker">
              <span className="kicker__no">07</span>
              {b2b.kicker[locale]}
            </span>
            <h2 className="display" style={{ marginTop: 18 }}>
              {b2b.title[locale]}
            </h2>
            <p className="section__lead" style={{ maxWidth: "52ch" }}>
              {b2b.body[locale]}
            </p>

            <div className="b2b__stats">
              {b2b.stats.map((s, i) => (
                <div key={i}>
                  <b>{s.v[locale]}</b>
                  <span>{s.k[locale]}</span>
                </div>
              ))}
            </div>

            <a
              className="btn btn--primary"
              href={waLink(msg)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{b2b.cta[locale]}</span>
              <span className="btn__arrow">→</span>
            </a>
          </div>

          <div className="b2b__cards" data-reveal>
            {b2b.items.map((item, i) => (
              <div className="b2b__card" key={i}>
                <h3>{item.title[locale]}</h3>
                <p>{item.body[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
