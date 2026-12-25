"use client";

import { ui, type Locale } from "@/lib/content";
import { scrollToId } from "@/lib/scroll";
import { useSiteContent } from "@/lib/site-content";
import { Compare } from "./Works";
import { brand } from "@/lib/content";

export default function Hero({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const { hero } = useSiteContent();
  const isEs = locale === "es";

  return (
    <section className="hero" id="top">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">{hero.eyebrow[locale]}</p>
          <h1 className="hero__title">
            {hero.title1[locale]}
            <span className="accent">{hero.title2[locale]}</span>
          </h1>
          <p className="hero__sub">{hero.sub[locale]}</p>

          <div className="hero__actions">
            <a
              href={`https://wa.me/${brand.phoneRaw}?text=${encodeURIComponent(
                isEs
                  ? "Hola Decoplast, quiero pedir una medición gratuita para mi obra."
                  : "Hi Decoplast, I'd like to request a free survey for my project."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--xl"
            >
              <span>{isEs ? "Llamar o WhatsApp ahora" : "Call or WhatsApp now"}</span>
              <span className="btn__arrow">→</span>
            </a>
            <button
              className="btn btn--ghost btn--xl"
              onClick={() => scrollToId("configurador")}
            >
              <span>{isEs ? "Calcular precio de mi obra" : "Calculate my project price"}</span>
              <span className="btn__arrow">→</span>
            </button>
          </div>

          <div className="hero__stats">
            {hero.stats.map((s, i) => (
              <div className="hero__stat" key={i}>
                <b>{s.v[locale]}</b>
                <span>{s.k[locale]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__stage">
          <span className="hero__meta mono" aria-hidden="true">
            {isEs ? "OBRA REAL · ANTES / DESPUÉS" : "REAL WORK · BEFORE / AFTER"}
          </span>
          <div className="hero__compare">
            <Compare locale={locale} />
          </div>
          <p className="hero__hint">
            {isEs ? "Arrastra la línea para ver el resultado de una obra real." : "Drag the line to see the result of real work."}
          </p>
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <i />
        {t.scroll}
      </div>
    </section>
  );
}