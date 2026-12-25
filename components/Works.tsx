"use client";

import { useState } from "react";
import { ui, works, type Locale } from "@/lib/content";

const cats = [
  { id: "all", es: "Todo", en: "All" },
  { id: "vivienda", es: "Vivienda", en: "Home" },
  { id: "local", es: "Local", en: "Commercial" },
  { id: "techo", es: "Techos", en: "Ceilings" },
];

const catOf: Record<string, string> = {
  gimnasio: "local",
  "vivienda-teatinos": "vivienda",
  atico: "techo",
  local: "local",
  unifamiliar: "vivienda",
  oficina: "local",
};

export function Compare({ locale }: { locale: Locale }) {
  const [value, setValue] = useState(52);
  const t = ui[locale];

  return (
    <div className="compare">
      <div className="compare__img">
        <img src="/images/gym-frame.webp" alt="" loading="lazy" />
      </div>
      <div
        className="compare__after"
        style={{ clipPath: `inset(0 0 0 ${value}%)` }}
      >
        <img src="/images/gym-finished.webp" alt="" loading="lazy" />
      </div>

      <div className="compare__line" style={{ left: `${value}%` }}>
        <span className="compare__grip">↔</span>
      </div>

      <span className="compare__tag compare__tag--l">
        {locale === "es" ? "Antes" : "Before"}
      </span>
      <span className="compare__tag compare__tag--r">
        {locale === "es" ? "Ahora" : "After"}
      </span>

      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        aria-label={t.drag}
      />
    </div>
  );
}

export default function Works({ locale }: { locale: Locale }) {
  const [cat, setCat] = useState("all");

  const visible = works.filter((w) => cat === "all" || catOf[w.id] === cat);

  return (
    <section className="section" id="obras">
      <div className="container">
        <div className="section__head" data-reveal>
          <div>
            <span className="kicker">
              <span className="kicker__no">05</span>
              {locale === "es" ? "Obras" : "Projects"}
            </span>
            <h2 className="display" style={{ marginTop: 18 }}>
              {locale === "es" ? "Obra real, no renders." : "Real work, not renders."}
            </h2>
          </div>
          <p className="section__lead">
            {locale === "es"
              ? "Fotos de nuestras obras en Málaga. En la primera, arrastra la línea para comparar el antes y el después de la misma estancia."
              : "Photos from our sites in Málaga. On the first one, drag the line to compare the same room before and after."}
          </p>
        </div>

        <div className="filters" data-reveal>
          {cats.map((c) => (
            <button
              key={c.id}
              className={`chip${cat === c.id ? " is-on" : ""}`}
              onClick={() => setCat(c.id)}
            >
              {locale === "es" ? c.es : c.en}
            </button>
          ))}
        </div>

        <div className="works__grid">
          {visible.map((w, i) => {
            const isWide = w.id === "gimnasio";
            return (
              <article
                key={w.id}
                className={`work${isWide ? " work--wide" : ""}`}
              >
                {isWide ? (
                  <Compare locale={locale} />
                ) : (
                  <>
                    {w.image && (
                      <img
                        src={w.image}
                        alt={w.title[locale]}
                        loading="lazy"
                      />
                    )}
                  </>
                )}

                <div className="work__cap">
                  <div>
                    <h3>{w.title[locale]}</h3>
                    <p>{w.tag[locale]}</p>
                  </div>
                  <span className="work__no">
                    {w.place[locale]} · 0{i + 1}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
