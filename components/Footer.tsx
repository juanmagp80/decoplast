"use client";

import {
  faq,
  footer,
  nav,
  services,
  ui,
  brand,
  type Locale,
} from "@/lib/content";
import { waLink } from "@/lib/links";
import { useSiteContent } from "@/lib/site-content";

export default function Footer({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const year = new Date().getFullYear();
  const { brand: b } = useSiteContent();
  const isEs = locale === "es";

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <img
              className="footer__logo"
              src="/brand/decoplast-logo.png"
              alt="Decoplast"
            />
            <p className="footer__tagline">{footer.tagline[locale]}</p>
            <div className="footer__contact" style={{ marginTop: 22 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span className="mono">{isEs ? "☎" : "☎"}</span>
                <a href={`tel:${b.phoneRaw}`}>{b.phone}</a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span className="mono">✉</span>
                <a href={`mailto:${b.email}`}>{b.email}</a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="mono">📍</span>
                <span style={{ color: "var(--muted)" }}>{b.city}</span>
              </div>
            </div>
          </div>

          <div>
            <h4>{footer.navTitle[locale]}</h4>
            <ul>
              {nav.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label[locale]}</a>
                </li>
              ))}
              <li>
                <a href="#faq">{footer.faqLink[locale]}</a>
              </li>
              <li>
                <a href="#testimonios">{isEs ? "Testimonios" : "Testimonials"}</a>
              </li>
            </ul>
          </div>

          <div>
            <h4>{footer.servicesTitle[locale]}</h4>
            <ul>
              {services.map((s) => (
                <li key={s.id}>
                  <a href="#servicios">{s.title[locale]}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>{footer.contactTitle[locale]}</h4>
            <ul>
              <li>
                <a href={`tel:${b.phoneRaw}`}>{b.phone}</a>
              </li>
              <li>
                <a href={`mailto:${b.email}`}>{b.email}</a>
              </li>
              <li>{b.zone[locale]}</li>
              <li>
                <a
                  href={waLink(
                    isEs
                      ? "Hola Decoplast, quiero información."
                      : "Hi Decoplast, I'd like some information.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.whatsapp} →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {brand.name} — {t.rights}
          </span>
          <span>{t.built}</span>
          <a href="#">{t.legal}</a>
        </div>
      </div>
    </footer>
  );
}