"use client";

import { useMemo, useState } from "react";
import { configurator, ui, type Locale } from "@/lib/content";
import { solve, type NeedId, type SpaceId } from "@/lib/solutions";
import { waLink } from "@/lib/links";

export default function Configurator({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const [step, setStep] = useState(0);
  const [space, setSpace] = useState<SpaceId | null>(null);
  const [need, setNeed] = useState<NeedId | null>(null);
  const [m2, setM2] = useState(40);

  const spaceLabel = configurator.spaces.find((s) => s.id === space)?.label[locale];
  const needLabel = configurator.needs.find((n) => n.id === need)?.label[locale];

  const result = useMemo(() => {
    if (!space || !need) return null;
    return solve(space, need);
  }, [space, need]);

  const canContinue =
    (step === 0 && space) || (step === 1 && need) || step === 2;

  const eur = useMemo(
    () =>
      new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-GB", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0,
        useGrouping: true,
      }),
    [locale],
  );

  const budget = useMemo(() => {
    const [lo, hi] = result?.price ?? [0, 0];
    const round = (n: number) => Math.round((n * m2) / 50) * 50;
    return { low: round(lo), high: round(hi) };
  }, [result, m2]);

  const message = useMemo(() => {
    if (!result) return "";
    if (locale === "es") {
      return `Hola Decoplast, quiero pedir medición.\n\nEspacio: ${spaceLabel}\nNecesidad: ${needLabel}\nSuperficie: ${m2} m²\nSistemas: ${result.systems
        .map((s) => s.title.es)
        .join(", ")}\nCoste orientativo: ${eur.format(budget.low)} – ${eur.format(
        budget.high,
      )} (sin IVA)\n\nGracias.`;
    }
    return `Hi Decoplast, I'd like to request a survey.\n\nSpace: ${spaceLabel}\nNeed: ${needLabel}\nArea: ${m2} m²\nSystems: ${result.systems
      .map((s) => s.title.en)
      .join(", ")}\nEstimated cost: ${eur.format(budget.low)} – ${eur.format(
      budget.high,
    )} (excl. VAT)\n\nThanks.`;
  }, [result, locale, spaceLabel, needLabel, m2, eur, budget]);

  const reset = () => {
    setStep(0);
    setSpace(null);
    setNeed(null);
    setM2(40);
  };

  return (
    <section className="section" id="configurador">
      <div className="container">
        <div className="section__head" data-reveal>
          <div>
            <span className="kicker">
              <span className="kicker__no">03</span>
              {configurator.kicker[locale]}
            </span>
            <h2 className="display" style={{ marginTop: 18 }}>
              {configurator.title[locale]}
            </h2>
          </div>
          <p className="section__lead">{configurator.body[locale]}</p>
        </div>

        <div className="config__wrap">
          <div data-reveal>
            <div className="svc-panel" style={{ position: "static" }}>
              <div className="svc-panel__top">
                <span className="svc-panel__code">
                  {locale === "es" ? "PARTE DE OBRA" : "WORK ORDER"}
                </span>
                <span className="svc-panel__code">REF · DC-{new Date().getFullYear()}</span>
              </div>
              <p className="svc-panel__body" style={{ marginBottom: 0 }}>
                {locale === "es"
                  ? "Tres preguntas y un sistema constructivo. Si el resultado te encaja, lo mandas por WhatsApp y cerramos la visita."
                  : "Three questions and a building system. If it fits, send it over WhatsApp and we'll book the visit."}
              </p>
              <div
                style={{
                  marginTop: 26,
                  display: "grid",
                  gap: 10,
                  fontFamily: "var(--mono)",
                  fontSize: 10,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--dim)",
                }}
              >
                <span>
                  01 — {locale === "es" ? "Espacio" : "Space"}:{" "}
                  <b style={{ color: space ? "var(--mint)" : "var(--dim)" }}>
                    {spaceLabel ?? "—"}
                  </b>
                </span>
                <span>
                  02 — {locale === "es" ? "Necesidad" : "Need"}:{" "}
                  <b style={{ color: need ? "var(--mint)" : "var(--dim)" }}>
                    {needLabel ?? "—"}
                  </b>
                </span>
                <span>
                  03 — {locale === "es" ? "Superficie" : "Area"}:{" "}
                  <b style={{ color: "var(--mint)" }}>{m2} m²</b>
                </span>
              </div>
              <div
                style={{
                  marginTop: 26,
                  aspectRatio: "16/9",
                  border: "1px solid var(--line)",
                  background:
                    "repeating-linear-gradient(90deg, var(--line-soft) 0 1px, transparent 1px 22px), repeating-linear-gradient(0deg, var(--line-soft) 0 1px, transparent 1px 22px)",
                  position: "relative",
                  overflow: "hidden",
                }}
                aria-hidden="true"
              >
                <div
                  style={{
                    position: "absolute",
                    left: "18%",
                    top: "22%",
                    right: "18%",
                    bottom: "22%",
                    border: "1px solid var(--mint)",
                    opacity: 0.7,
                  }}
                />
                <span
                  className="mono"
                  style={{
                    position: "absolute",
                    left: 12,
                    bottom: 10,
                    color: "var(--dim)",
                  }}
                >
                  {m2} m² · {space ? spaceLabel : "—"}
                </span>
                <span
                  className="mono"
                  style={{
                    position: "absolute",
                    right: 12,
                    top: 10,
                    color: "var(--mint)",
                  }}
                >
                  {locale === "es" ? "PLANTA" : "PLAN"}
                </span>
              </div>

              <div className="config__prices">
                <h4>{configurator.pricesTitle[locale]}</h4>
                {configurator.prices.map((p, i) => (
                  <div className="config__price-row" key={i}>
                    <span>{p.label[locale]}</span>
                    <b>{p.value}</b>
                  </div>
                ))}
                <p className="config__prices-note">
                  {configurator.pricesNote[locale]}
                </p>
              </div>
            </div>
          </div>

          <div className="config__panel" data-reveal>
            <div className="config__bar">
              <span className="config__bar-label">
                {t.step} {Math.min(step + 1, 3)} {t.of} 3
              </span>
              <div className="config__bar-track">
                <div
                  className="config__bar-fill"
                  style={{ width: `${(Math.min(step, 3) / 3) * 100}%` }}
                />
              </div>
            </div>

            {step === 0 && (
              <>
                <p className="config__q">
                  {locale === "es"
                    ? "¿Dónde vamos a trabajar?"
                    : "Where are we working?"}
                </p>
                <div className="choices">
                  {configurator.spaces.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`choice${space === s.id ? " is-on" : ""}`}
                      onClick={() => setSpace(s.id as SpaceId)}
                    >
                      {s.label[locale]}
                    </button>
                  ))}
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <p className="config__q">
                  {locale === "es"
                    ? "¿Qué quieres resolver?"
                    : "What do you want to solve?"}
                </p>
                <div className="choices">
                  {configurator.needs.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      className={`choice${need === n.id ? " is-on" : ""}`}
                      onClick={() => setNeed(n.id as NeedId)}
                    >
                      {n.label[locale]}
                    </button>
                  ))}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <p className="config__q">
                  {configurator.m2Label[locale]}
                </p>
                <div className="range-field">
                  <div className="range-value">
                    <b>{m2}</b>
                    <span>m²</span>
                  </div>
                  <input
                    className="range"
                    type="range"
                    min={5}
                    max={500}
                    step={5}
                    value={m2}
                    onChange={(e) => setM2(Number(e.target.value))}
                    aria-label={configurator.m2Label[locale]}
                  />
                </div>
                <p className="config__hint" style={{ marginTop: 18 }}>
                  {locale === "es"
                    ? "Si no la sabes, déjalo en 40 m² y lo medimos en la visita."
                    : "If you're not sure, leave it at 40 m² and we'll measure on site."}
                </p>
              </>
            )}

            {step === 3 && result && (
              <div aria-live="polite">
                <p className="config__q" style={{ marginBottom: 18 }}>
                  {t.resultTitle}
                </p>
                <div className="result__grid">
                  <div className="result__cell">
                    <span>{t.resultThickness}</span>
                    <b>≈ {result.thickness} mm</b>
                  </div>
                  <div className="result__cell">
                    <span>{t.resultLead}</span>
                    <b>{result.lead[locale]}</b>
                  </div>
                  <div className="result__cell result__cell--price">
                    <span>{configurator.priceLabel[locale]}</span>
                    <b>
                      {eur.format(budget.low)} – {eur.format(budget.high)}
                    </b>
                    <small>
                      {configurator.priceM2Short[locale]} · {result.price[0]}–
                      {result.price[1]} €/m²
                    </small>
                  </div>
                </div>
                <div className="result__systems">
                  {result.systems.map((s) => (
                    <span key={s.id}>{s.title[locale]}</span>
                  ))}
                </div>
                <p className="result__note">{configurator.priceNote[locale]}</p>
                <p className="result__note">{t.resultNote}</p>
                <div className="config__result-actions">
                  <a
                    className="btn btn--primary"
                    href={waLink(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{t.formSend}</span>
                    <span className="btn__arrow">→</span>
                  </a>
                  <button className="btn btn--ghost" onClick={reset}>
                    <span>{t.restart}</span>
                  </button>
                </div>
              </div>
            )}

            {step < 3 && (
              <div className="config__nav">
                {step > 0 ? (
                  <button
                    className="chip"
                    onClick={() => setStep((s) => s - 1)}
                  >
                    ← {t.back}
                  </button>
                ) : (
                  <span />
                )}
                <button
                  className="btn btn--primary"
                  style={{ opacity: canContinue ? 1 : 0.35 }}
                  disabled={!canContinue}
                  onClick={() => setStep((s) => Math.min(3, s + 1))}
                >
                  <span>
                    {step === 2
                      ? locale === "es"
                        ? "Ver solución"
                        : "See solution"
                      : t.next}
                  </span>
                  <span className="btn__arrow">→</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
