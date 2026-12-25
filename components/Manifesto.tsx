import { manifesto, type Locale } from "@/lib/content";

export default function Manifesto({ locale }: { locale: Locale }) {
  return (
    <section className="section manifesto" id="nosotros">
      <div className="container manifesto__grid">
        <div data-reveal>
          <span className="kicker">
            <span className="kicker__no">01</span>
            {manifesto.kicker[locale]}
          </span>
          <h2 className="manifesto__title" style={{ marginTop: 18 }}>
            {manifesto.title[locale]}
          </h2>
        </div>

        <div data-reveal>
          <p className="manifesto__body">{manifesto.body[locale]}</p>
          <ul className="manifesto__points">
            {manifesto.points.map((p, i) => (
              <li key={i}>{p[locale]}</li>
            ))}
          </ul>
          <span className="manifesto__count">
            {locale === "es"
              ? "07 SERVICIOS · 24 h RESPUESTA · 01 INTERLOCUTOR"
              : "07 SERVICES · 24 h RESPONSE · 01 POINT OF CONTACT"}
          </span>
        </div>
      </div>
    </section>
  );
}
