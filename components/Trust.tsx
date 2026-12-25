"use client";

import { ui, type Locale } from "@/lib/content";

export default function Trust({ locale }: { locale: Locale }) {
  const t = ui[locale];

  const guarantees = [
    {
      no: "01",
      title: locale === "es" ? "Presupuesto cerrado" : "Fixed quote",
      body: locale === "es"
        ? "Partidas, materiales y espesores definidos por escrito. Sin sorpresas ni letra pequeña."
        : "Itemised work, materials and thicknesses defined in writing. No surprises or small print.",
    },
    {
      no: "02",
      title: locale === "es" ? "Medición previa" : "Survey first",
      body: locale === "es"
        ? "Visitamos la obra, medimos y detectamos lo que no se ve antes de presupuestar."
        : "We visit, measure and find what is hidden before quoting.",
    },
    {
      no: "03",
      title: locale === "es" ? "Un solo interlocutor" : "One contact",
      body: locale === "es"
        ? "La misma persona de la primera visita a la entrega. Siempre sabes en qué punto está la obra."
        : "The same person from the first visit to handover. You always know where the job stands.",
    },
    {
      no: "04",
      title: locale === "es" ? "Obra limpia" : "Clean site",
      body: locale === "es"
        ? "Protegemos, aspiramos y limpiamos a diario. Entregamos la estancia lista para usar."
        : "We protect, extract and clean daily. We hand over the space ready to use.",
    },
    {
      no: "05",
      title: locale === "es" ? "Respuesta 24 h" : "24 h response",
      body: locale === "es"
        ? "Te respondemos en 24 horas y cerramos la visita a la brevedad."
        : "We reply within 24 hours and book the visit as soon as possible.",
    },
    {
      no: "06",
      title: locale === "es" ? "Plazos cumplidos" : "Deadlines met",
      body: locale === "es"
        ? "Un planning por fases, no una promesa. Entregamos la obra a tiempo."
        : "A schedule by phases, not a promise. We deliver the job on time.",
    },
  ];

  return (
    <section className="section" id="confianza" aria-label={locale === "es" ? "Por qué elegirnos" : "Why choose us"}>
      <div className="container">
        <div className="section__head" data-reveal>
          <div>
            <span className="kicker">
              <span className="kicker__no">00</span>
              {locale === "es" ? "Por qué elegirnos" : "Why choose us"}
            </span>
            <h2 className="display" style={{ marginTop: 18 }}>
              {locale === "es" ? "Garantías por escrito, obra entregada." : "Guarantees in writing, job delivered."}
            </h2>
          </div>
          <p className="section__lead">
            {locale === "es"
              ? "No vendemos materiales. Vendemos tranquilidad: medimos, presupuestamos cerrado y entregamos la obra limpia y a tiempo."
              : "We don't sell materials. We sell peace of mind: we survey, quote a fixed price and hand over a clean job on time."}
          </p>
        </div>

        <div className="trust__grid" data-reveal style={{ marginTop: 40 }}>
          {guarantees.map((g, i) => (
            <article key={g.no} className="trust__card">
              <div className="trust__head">
                <span className="trust__no">{g.no}</span>
                <h3 className="trust__title">{g.title}</h3>
              </div>
              <p className="trust__body">{g.body}</p>
              <div className="trust__line" aria-hidden="true" />
            </article>
          ))}
        </div>

        <div className="trust__stats" data-reveal style={{ marginTop: 60 }}>
          <div className="trust__stat">
            <b>15+</b>
            <span>{locale === "es" ? "años en obra" : "years on site"}</span>
          </div>
          <div className="trust__stat">
            <b>24 h</b>
            <span>{locale === "es" ? "respuesta garantizada" : "guaranteed response"}</span>
          </div>
          <div className="trust__stat">
            <b>01</b>
            <span>{locale === "es" ? "interlocutor único" : "single point of contact"}</span>
          </div>
          <div className="trust__stat">
            <b>100%</b>
            <span>{locale === "es" ? "obras limpias" : "clean handover"}</span>
          </div>
        </div>
      </div>
    </section>
  );
}