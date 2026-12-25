import { process, type Locale } from "@/lib/content";

export default function Process({ locale }: { locale: Locale }) {
  return (
    <section className="section" id="proceso">
      <div className="container">
        <div className="section__head" data-reveal>
          <div>
            <span className="kicker">
              <span className="kicker__no">06</span>
              {process.kicker[locale]}
            </span>
            <h2 className="display" style={{ marginTop: 18 }}>
              {process.title[locale]}
            </h2>
          </div>
          <p className="section__lead">
            {locale === "es"
              ? "Cada fase tiene un entregable. Tú siempre sabes en qué punto está la obra y qué toca después."
              : "Every phase has a deliverable. You always know where the job stands and what comes next."}
          </p>
        </div>

        <div className="gantt" data-reveal>
          {process.steps.map((s) => (
            <div className="gantt__row" key={s.no}>
              <div className="gantt__label">
                <b>{s.no}</b>
                <span>{s.title[locale]}</span>
              </div>
              <div className="gantt__track" aria-hidden="true">
                <span
                  className="gantt__bar"
                  style={{
                    left: `${s.start}%`,
                    width: `${s.end - s.start}%`,
                  }}
                />
              </div>
              <span className="gantt__time">{s.time[locale]}</span>
              <p className="gantt__desc">{s.body[locale]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
