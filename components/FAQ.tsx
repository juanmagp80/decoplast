"use client";

import { type Locale } from "@/lib/content";
import { useSiteContent } from "@/lib/site-content";

export default function FAQ({ locale }: { locale: Locale }) {
  const { faq } = useSiteContent();
  return (
    <section className="section section--faq" id="faq">
      <div className="container">
        <div className="section__head" data-reveal>
          <div>
            <span className="kicker">
              <span className="kicker__no">08</span>
              {faq.kicker[locale]}
            </span>
            <h2 className="display" style={{ marginTop: 18 }}>
              {faq.title[locale]}
            </h2>
          </div>
          <p className="section__lead">{faq.body[locale]}</p>
        </div>

        <div className="faq" data-reveal>
          {faq.items.map((item, i) => (
            <details className="faq__item" key={item.q.es} open={i === 0}>
              <summary className="faq__q">
                <span className="faq__no mono">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{item.q[locale]}</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <div className="faq__a">
                <p>{item.a[locale]}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
