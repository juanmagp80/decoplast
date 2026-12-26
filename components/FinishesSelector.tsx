"use client";

import { useState } from "react";
import { type Locale } from "@/lib/content";

type Finish = {
  id: string;
  name: string;
  desc: string;
  price: string;
  color: string;
};

const finishes: Finish[] = [
  {
    id: "liso",
    name: "Acabado liso",
    desc: "Pintura lisa mate o satinada. Ideal para salones y dormitorios.",
    price: "desde 12 €/m²",
    color: "#e7e5e4",
  },
  {
    id: "hormigon",
    name: "Efecto hormigón",
    desc: "Aspecto industrial sin juntas. Máxima dureza y fácil limpieza.",
    price: "desde 22 €/m²",
    color: "#2a2a2a",
  },
  {
    id: "madera",
    name: "Listones de madera",
    desc: "Revestimiento cálido para paredes y techos con alma natural.",
    price: "desde 35 €/m²",
    color: "#d97706",
  },
  {
    id: "texturado",
    name: "Gotelé / Texturado",
    desc: "Acabado clásico que disimula imperfecciones del soporte.",
    price: "desde 10 €/m²",
    color: "#a1a1aa",
  },
];

const finishSvg = (color: string) => `
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="${color}"/>
  <text x="200" y="150" font-family="monospace" font-size="14" fill="#666" text-anchor="middle" dy=".3em">Acabado</text>
</svg>
`;

export default function FinishesSelector({ locale }: { locale: Locale }) {
  const isEs = locale === "es";
  const [selected, setSelected] = useState<Finish>(finishes[0]);

  return (
    <section className="finishes" aria-label="acabados-pladur">
      <div className="container section">
        <div className="section__head">
          <div>
            <span className="kicker">Acabados de pladur</span>
            <h2>
              {isEs ? "Elige el acabado de tu obra" : "Choose your finish"}
            </h2>
            <p>
              {isEs
                ? "Todos los acabados se aplican sobre pladur de 12,5 mm con perfilería galvanizada."
                : "All finishes applied over 12.5 mm plasterboard with galvanised framing."}
            </p>
          </div>
        </div>
        <div className="finishes__grid">
          {finishes.map((f) => (
            <button
              key={f.id}
              className={`finish-card ${selected.id === f.id ? "is-selected" : ""}`}
              onClick={() => setSelected(f)}
              aria-pressed={selected.id === f.id}
            >
              <div
                className="finish-card__img"
                style={{
                  backgroundImage: `url("data:image/svg+xml;utf8,${encodeURIComponent(finishSvg(f.color))}")`,
                }}
              />
              <div className="finish-card__body">
                <h3>{f.name}</h3>
                <p>{f.desc}</p>
                <span className="finish-card__price">{f.price}</span>
              </div>
            </button>
          ))}
        </div>
        <div className="finishes__selected">
          <h3>
            {isEs ? "Seleccionado:" : "Selected:"}
          </h3>
          <div className="finishes__selected__row">
            <strong>{selected.name}</strong>
            <span>{selected.price}</span>
          </div>
          <p>{selected.desc}</p>
        </div>
      </div>
    </section>
  );
}
