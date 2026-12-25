"use client";

import { useState } from "react";
import { services, type Locale } from "@/lib/content";
import Assembly from "./Assembly";

export default function Services({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const service = services[active];

  const title =
    locale === "es"
      ? "Siete sistemas. Una misma tolerancia."
      : "Seven systems. One tolerance.";
  const lead =
    locale === "es"
      ? "Elegimos el sistema por lo que tiene que resolver, no por lo que es más rápido de instalar. Cada sección lleva su espesor, su función y su control."
      : "We choose the system for what it has to solve, not for what is quickest to install. Every section carries its thickness, its purpose and its check.";

  const total = service.layers.reduce((sum, l) => sum + l.mm, 0);

  return (
    <section className="section" id="servicios">
      <div className="container">
        <div className="section__head" data-reveal>
          <div>
            <span className="kicker">
              <span className="kicker__no">02</span>
              {locale === "es" ? "Servicios" : "Services"}
            </span>
            <h2 className="display" style={{ marginTop: 18 }}>
              {title}
            </h2>
          </div>
          <p className="section__lead">{lead}</p>
        </div>

        <div className="services__layout">
          <div className="svc-list" data-reveal>
            {services.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={`svc-item${i === active ? " is-active" : ""}`}
                aria-pressed={i === active}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="svc-item__no">{s.no}</span>
                <span>
                  <span className="svc-item__name">{s.title[locale]}</span>
                  <span className="svc-item__lead">{s.lead[locale]}</span>
                </span>
                <span className="svc-item__plus">
                  {i === active ? "−" : "+"}
                </span>
              </button>
            ))}
          </div>

          <div className="svc-panel" data-reveal>
            <div className="swap" key={service.id}>
              <div className="svc-panel__top">
                <span className="svc-panel__code">
                  {locale === "es" ? "SIS" : "SYS"} / {service.no}
                </span>
                <span className="svc-panel__code">
                  ≈ {Math.round(total)} mm
                </span>
              </div>

              <h3 className="svc-panel__title">{service.title[locale]}</h3>
              <p className="svc-panel__body">{service.body[locale]}</p>

              <Assembly layers={service.layers} locale={locale} />

              <dl className="svc-specs">
                {service.specs.map((spec, i) => (
                  <div key={i}>
                    <dt>{spec.k[locale]}</dt>
                    <dd>{spec.v[locale]}</dd>
                  </div>
                ))}
              </dl>

              <figure className="svc-photo">
                <img
                  src={service.image}
                  alt={service.alt[locale]}
                  loading="lazy"
                />
                <figcaption>
                  {locale === "es" ? "OBRA REAL" : "ON SITE"} · {service.no}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
