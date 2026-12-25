"use client";

import { ui, type Locale } from "@/lib/content";

type Testimonial = {
  name: string;
  role: string;
  text: string;
  work: string;
};

const testimonials: Record<Locale, Testimonial[]> = {
  es: [
    {
      name: "Carlos M.",
      role: "Promotor inmobiliario · Málaga",
      text: "Hicieron el tabique y el techo de mi local en 3 días. Presupuesto cerrado y sin sorpresas. Volveremos a contar con ellos.",
      work: "Local comercial · Centro Málaga",
    },
    {
      name: "Laura R.",
      role: "Particular · Teatinos",
      text: "Redistribuimos el piso con tabiques de pladur y quedó perfecto. Limpian cada día y cumplen el plazo. Muy recomendables.",
      work: "Vivienda · Teatinos",
    },
    {
      name: "Javier S.",
      role: "Responsable de obra · Polígono industrial",
      text: "Necesitábamos estructura autoportante para una nave y cumplieron con creces. Altura de 6 m sin problemas.",
      work: "Nave industrial · Polígono Málaga",
    },
  ],
  en: [
    {
      name: "Carlos M.",
      role: "Real estate developer · Málaga",
      text: "They did the partition and ceiling of my retail unit in 3 days. Fixed quote and no surprises. We will hire them again.",
      work: "Retail unit · Málaga city centre",
    },
    {
      name: "Laura R.",
      role: "Homeowner · Teatinos",
      text: "We redistributed the flat with plasterboard partitions and it turned out perfect. They clean every day and meet the deadline. Highly recommended.",
      work: "Home · Teatinos",
    },
    {
      name: "Javier S.",
      role: "Site manager · Industrial estate",
      text: "We needed a self-supporting structure for a warehouse and they delivered beyond expectations. 6 m height with no issues.",
      work: "Industrial warehouse · Málaga estate",
    },
  ],
};

export default function Testimonials({ locale }: { locale: Locale }) {
  const items = testimonials[locale];
  const isEs = locale === "es";

  return (
    <section className="section" id="testimonios" aria-label={isEs ? "Testimonios de clientes" : "Client testimonials"}>
      <div className="container">
        <div className="section__head">
          <div>
            <span className="kicker">
              <span className="kicker__no">00</span>
              {isEs ? "Lo que dicen nuestros clientes" : "What our clients say"}
            </span>
            <h2 className="display" style={{ marginTop: 18, lineHeight: "1.2" }}>
              {isEs ? "Confianza respaldada por obra real." : "Trust backed by real work."}
            </h2>
          </div>
        </div>

        <div className="testimonials__grid" style={{ marginTop: 44 }}>
          {items.map((t, i) => (
            <article key={i} className="testimonial__card">
              <div className="testimonial__body">
                <span className="testimonial__quote">“</span>
                <p className="testimonial__text">{t.text}</p>
              </div>
              <div className="testimonial__author">
                <div>
                  <span className="testimonial__name">{t.name}</span>
                  <span className="testimonial__role">{t.role}</span>
                </div>
                <span className="testimonial__work mono">{t.work}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}