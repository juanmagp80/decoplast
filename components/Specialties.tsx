"use client";

import { ui, type Locale } from "@/lib/content";

type Specialty = {
  badge: string;
  title: string;
  body: string;
  meta: string;
  cta: string;
};

const specialties: Record<Locale, Specialty[]> = {
  es: [
    {
      badge: "Naves e industriales",
      title: "Estructura autoportante para naves",
      body:
        "Montantes reforzados de hasta 6 m sin apoyos intermedios. Placas dobles y lana mineral. Ideal para polígonos industriales, almacenes y naves logísticas en Málaga y provincia.",
      meta: "Hasta 6 m de altura · Placa doble · Lana 70 mm",
      cta: "Presupuesto nave",
    },
    {
      badge: "Locales y comercios",
      title: "Techos técnicos y tabiquería para locales",
      body:
        "Techos registrables 600×600, tabiques de pladur y trasdosados. Apertura rápida, obra limpia y entrega a tiempo para que tu negocio no pare.",
      meta: "Registro total · Rápido · Sin obra húmeda",
      cta: "Presupuesto local",
    },
    {
      badge: "Viviendas y pisos",
      title: "Reformas de pladur en pisos y casas",
      body:
        "Tabiquería para redistribuir, techos continuos sin juntas, trasdosados contra humedad y enlucido final. Deja tu vivienda lista para vivir.",
      meta: "2–4 días típicos · Presupuesto cerrado · Limpieza diaria",
      cta: "Presupuesto vivienda",
    },
  ],
  en: [
    {
      badge: "Warehouses and industrial",
      title: "Self-supporting structures for warehouses",
      body:
        "Reinforced studs up to 6 m with no intermediate supports. Double board and mineral wool. Ideal for industrial estates, warehouses and logistics centres in Málaga and province.",
      meta: "Up to 6 m height · Double board · Wool 70 mm",
      cta: "Warehouse quote",
    },
    {
      badge: "Retail and commercial",
      title: "Technical ceilings and partitions for retail units",
      body:
        "600×600 access ceilings, plasterboard partitions and wall linings. Fast opening, clean site and on-time delivery so your business does not stop.",
      meta: "Full access · Fast · No wet trades",
      cta: "Retail quote",
    },
    {
      badge: "Homes and apartments",
      title: "Plasterboard refurbishments for homes",
      body:
        "Partitions to redistribute space, seamless continuous ceilings, damp-resistant linings and final plastering. We leave your home ready to live in.",
      meta: "Typical 2–4 days · Fixed quote · Daily cleaning",
      cta: "Home quote",
    },
  ],
};

export default function Specialties({ locale }: { locale: Locale }) {
  const items = specialties[locale];
  const isEs = locale === "es";

  return (
    <section className="section" id="especialidades" aria-label={isEs ? "Especialidades por tipo de obra" : "Specialties by project type"}>
      <div className="container">
        <div className="section__head" data-reveal>
          <div>
            <span className="kicker">
              <span className="kicker__no">00</span>
              {isEs ? "Especialistas por tipo de obra" : "Specialists by project type"}
            </span>
            <h2 className="display" style={{ marginTop: 18 }}>
              {isEs
                ? "Naves, locales y pisos. Cada obra tiene su sistema."
                : "Warehouses, retail and homes. Every project has its system."}
            </h2>
          </div>
          <p className="section__lead">
            {isEs
              ? "No instalamos pladur igual en una nave que en un salón. Elegimos el sistema constructivo según el uso, la altura y la normativa de cada espacio."
              : "We do not install plasterboard the same way in a warehouse as in a living room. We choose the building system according to use, height and regulations of each space."}
          </p>
        </div>

        <div className="specialties__grid" data-reveal style={{ marginTop: 40 }}>
          {items.map((s, i) => (
            <article key={i} className="specialty__card">
              <span className="specialty__badge">{s.badge}</span>
              <h3 className="specialty__title">{s.title}</h3>
              <p className="specialty__body">{s.body}</p>
              <div className="specialty__meta">{s.meta}</div>
              <div className="specialty__cta">
                <a
                  href={`https://wa.me/${"34600000000"}?text=${encodeURIComponent(
                    isEs
                      ? `Hola Decoplast, quiero presupuesto para: ${s.title}.`
                      : `Hi Decoplast, I'd like a quote for: ${s.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--sm"
                >
                  <span>{s.cta}</span>
                  <span className="btn__arrow">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}