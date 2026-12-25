"use client";

import { zone, ui, type Locale } from "@/lib/content";

const areas = [
  { name: "Málaga capital", es: "Málaga capital", en: "Málaga city" },
  { name: "Teatinos", es: "Teatinos", en: "Teatinos" },
  { name: "El Palo", es: "El Palo", en: "El Palo" },
  { name: "Pedregalejo", es: "Pedregalejo", en: "Pedregalejo" },
  { name: "Centro", es: "Centro", en: "City centre" },
  { name: "Soho", es: "Soho", en: "Soho" },
  { name: "Benalmádena", es: "Benalmádena", en: "Benalmádena" },
  { name: "Fuengirola", es: "Fuengirola", en: "Fuengirola" },
  { name: "Torremolinos", es: "Torremolinos", en: "Torremolinos" },
  { name: "Marbella", es: "Marbella", en: "Marbella" },
  { name: "Estepona", es: "Estepona", en: "Estepona" },
  { name: "Mijas", es: "Mijas", en: "Mijas" },
  { name: "Rincón de la Victoria", es: "Rincón de la Victoria", en: "Rincón de la Victoria" },
  { name: "Vélez-Málaga", es: "Vélez-Málaga", en: "Vélez-Málaga" },
  { name: "Antequera", es: "Antequera", en: "Antequera" },
  { name: "Ronda", es: "Ronda", en: "Ronda" },
];

export default function Areas({ locale }: { locale: Locale }) {
  return (
    <section className="section" id="zonas" aria-label={locale === "es" ? "Zonas de servicio" : "Service areas"}>
      <div className="container">
        <div className="section__head" data-reveal>
          <div>
            <span className="kicker">
              <span className="kicker__no">00</span>
              {zone.kicker[locale]}
            </span>
            <h2 className="display" style={{ marginTop: 18 }}>
              {zone.title[locale]}
            </h2>
          </div>
          <p className="section__lead">{zone.body[locale]}</p>
        </div>

        <div className="areas__grid" data-reveal>
          {areas.map((a, i) => (
            <button
              key={a.name}
              className="area__chip"
              aria-label={`${a[locale]} · ${locale === "es" ? "Málaga, provincia" : "Málaga, province"}`}
            >
              {a[locale]}
            </button>
          ))}
        </div>

        <div className="areas__note" data-reveal style={{ marginTop: 30 }}>
          {locale === "es"
            ? "También valoramos desplazamientos a otras localidades de la provincia. Escríbenos con tu código postal."
            : "We also assess trips to other localities in the province. Send us your postcode."}
        </div>
      </div>
    </section>
  );
}