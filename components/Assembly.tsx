import type { CSSProperties } from "react";
import type { Layer, Locale, Material } from "@/lib/content";

const dotColor: Record<Material, string> = {
  paint: "#eef2e6",
  board: "#a9d9bc",
  vapour: "#7bd8e7",
  wool: "#a8894f",
  steel: "#aeb9b6",
  masonry: "#3b4341",
  plaster: "#dfe5d8",
  acoustic: "#49cca4",
  air: "transparent",
  grid: "#7b8582",
};

function weight(material: Material, mm: number) {
  switch (material) {
    case "paint":
      return 4;
    case "board":
      return Math.max(10, Math.min(28, mm * 0.9));
    case "vapour":
      return 5;
    case "wool":
      return Math.max(18, Math.min(48, mm * 0.5));
    case "steel":
      return Math.max(12, Math.min(32, mm * 0.3 + 10));
    case "masonry":
      return 44;
    case "plaster":
      return 13;
    case "acoustic":
      return 7;
    case "air":
      return 30;
    case "grid":
      return 16;
    default:
      return 10;
  }
}

export default function Assembly({
  layers,
  locale,
}: {
  layers: Layer[];
  locale: Locale;
}) {
  const total = layers.reduce((sum, l) => sum + l.mm, 0);

  return (
    <div className="assembly-wrap">
      <div
        className="assembly"
        role="img"
        aria-label={
          locale === "es"
            ? `Sección constructiva: ${layers.map((l) => l.label.es).join(", ")}. Espesor total aproximado ${Math.round(total)} milímetros.`
            : `Construction section: ${layers.map((l) => l.label.en).join(", ")}. Total approximate thickness ${Math.round(total)} millimetres.`
        }
      >
        {layers.map((l, i) => (
          <div
            key={i}
            className={`assembly__layer m-${l.material}`}
            style={{ "--grow": weight(l.material, l.mm) } as CSSProperties}
          />
        ))}
        <div className="assembly__dim" aria-hidden="true" />
      </div>

      <ol className="parts">
        {layers.map((l, i) => (
          <li className="part" key={i}>
            <i
              className="part__dot"
              aria-hidden="true"
              style={{
                background: dotColor[l.material],
                borderStyle: l.material === "air" ? "dashed" : "solid",
              }}
            />
            <span>{l.label[locale]}</span>
            <span className="part__mm">
              {Number.isInteger(l.mm) ? l.mm : l.mm.toFixed(1)} mm
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
