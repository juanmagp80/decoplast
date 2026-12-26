"use client";

import { useState } from "react";
import { type Locale } from "@/lib/content";
import SoundToggle from "./SoundToggle";

type System = {
  id: string;
  label: { es: string; en: string };
  desc: { es: string; en: string };
  priceMin: number;
  priceMax: number;
  leadDays: number;
  thickness: number;
};

const systems: System[] = [
  {
    id: "acustico",
    label: { es: "Aislamiento acústico", en: "Acoustic insulation" },
    desc: {
      es: "Reduce ruidos aéreos y de impacto entre viviendas.",
      en: "Reduces airborne and impact noise between homes.",
    },
    priceMin: 45,
    priceMax: 85,
    leadDays: 5,
    thickness: 70,
  },
  {
    id: "termico",
    label: { es: "Aislamiento térmico", en: "Thermal insulation" },
    desc: {
      es: "Mejora el confort y reduce el consumo de calefacción y aire.",
      en: "Improves comfort and reduces heating and cooling consumption.",
    },
    priceMin: 28,
    priceMax: 42,
    leadDays: 4,
    thickness: 50,
  },
  {
    id: "humedad",
    label: { es: "Control de humedad", en: "Damp control" },
    desc: {
      es: "Tratamiento de paredes con humedad por condensación o capilaridad.",
      en: "Treatment of walls with condensation or rising damp.",
    },
    priceMin: 30,
    priceMax: 50,
    leadDays: 6,
    thickness: 40,
  },
];

const spaces = [
  { id: "vivienda", label: { es: "Vivienda / piso", en: "Home / apartment" } },
  { id: "oficina", label: { es: "Oficina o local", en: "Office or retail" } },
  { id: "nave", label: { es: "Nave o industrial", en: "Warehouse or industrial" } },
];

export default function Simulator({ locale }: { locale: Locale }) {
  const isEs = locale === "es";
  const t = {
    title: isEs ? "Simulador de aislamiento" : "Insulation simulator",
    subtitle: isEs
      ? "Calcula el coste y el espesor de tu solución."
      : "Calculate cost and thickness of your solution.",
    space: isEs ? "Tipo de espacio" : "Type of space",
    m2: isEs ? "Superficie (m²)" : "Area (m²)",
    system: isEs ? "Tipo de aislamiento" : "Insulation type",
    resultTitle: isEs ? "Resultado estimado" : "Estimated result",
    price: isEs ? "Coste orientativo" : "Indicative cost",
    thickness: isEs ? "Espesor total" : "Total thickness",
    lead: isEs ? "Plazo de ejecución" : "Execution lead time",
    wa: isEs ? "Pedir presupuesto por WhatsApp" : "Request quote on WhatsApp",
    note: isEs
      ? "Estimación orientativa por m². El precio final depende del soporte y la visita técnica."
      : "Indicative estimate per m². Final price depends on substrate and technical survey.",
  };

  const [spaceId, setSpaceId] = useState<string>("vivienda");
  const [m2, setM2] = useState(40);
  const [systemId, setSystemId] = useState<System>(systems[0]);

  const sys = systemId;
  const low = Math.round((sys.priceMin * m2) / 50) * 50;
  const high = Math.round((sys.priceMax * m2) / 50) * 50;
  const spaceLabel = spaces.find((s) => s.id === spaceId)?.label;
  const msg =
    (isEs
      ? `Hola Decoplast, quiero presupuesto de aislamiento.\nEspacio: ${spaceLabel?.es}\nSistema: ${sys.label.es}\nSuperficie: ${m2} m²\nCoste orientativo: ${low}–${high} € (sin IVA)\nGracias.`
      : `Hi Decoplast, I'd like an insulation quote.\nSpace: ${spaceLabel?.en}\nSystem: ${sys.label.en}\nArea: ${m2} m²\nIndicative cost: ${low}–${high} € (excl. VAT)\nThanks.`) + "";

  const showSound = sys.id === "acustico";

  return (
    <section className="simulator" aria-label="simulador-aislamiento">
      <div className="container section">
        <div className="section__head">
          <div>
            <span className="kicker">{t.title}</span>
            <h2>{t.title}</h2>
            <p>{t.subtitle}</p>
          </div>
        </div>
        <div className="simulator__grid">
          <div className="simulator__controls">
            <div className="simulator__field">
              <label>{t.space}</label>
              <select
                defaultValue="vivienda"
                onChange={(e) => {
                  setSpaceId(e.target.value);
                }}
              >
                {spaces.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label.es}
                  </option>
                ))}
              </select>
            </div>
            <div className="simulator__field">
              <label>{t.system}</label>
              <select
                value={sys.id}
                onChange={(e) => {
                  setSystemId(
                    systems.find((s) => s.id === e.target.value) ?? sys,
                  );
                }}
              >
                {systems.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label.es}
                  </option>
                ))}
              </select>
            </div>
            <div className="simulator__field">
              <label>{t.m2}</label>
              <input
                type="number"
                min="5"
                max="5000"
                value={m2}
                onChange={(e) =>
                  setM2(Math.max(5, Math.min(5000, Number(e.target.value) || 40)))
                }
              />
              <span className="simulator__unit">m²</span>
            </div>
          </div>

          <div className="simulator__result">
            <h3>{t.resultTitle}</h3>
            <div className="simulator__result__row">
              <span>{t.price}</span>
              <strong>{low} – {high} €</strong>
              <span className="simulator__result__unit">(sin IVA)</span>
            </div>
            <div className="simulator__result__row">
              <span>{t.thickness}</span>
              <strong>{sys.thickness} mm</strong>
            </div>
            <div className="simulator__result__row">
              <span>{t.lead}</span>
              <strong>{sys.leadDays} días aprox.</strong>
            </div>
            <p className="simulator__note">{t.note}</p>
            {showSound && <SoundToggle locale={locale} />}
            <a
              href={`https://wa.me/34611431011?text=${encodeURIComponent(msg)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              {t.wa} →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
