"use client";

import { useEffect, useState } from "react";
import { nav, ui, type Locale } from "@/lib/content";
import { scrollToId } from "@/lib/scroll";
import { useSiteContent } from "@/lib/site-content";

export default function Nav({ locale }: { locale: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const t = ui[locale];
  const { brand } = useSiteContent();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => scrollToId(id), 60);
  };

  const other: Locale = locale === "es" ? "en" : "es";

  return (
    <>
      <header className={`nav${scrolled || open ? " is-scrolled" : ""}`}>
        <div className="container nav__inner">
          <a
            className="nav__brand"
            href={locale === "es" ? "/" : "/en"}
            aria-label="Decoplast"
          >
            <img
              className="nav__mark"
              src="/brand/decoplast-mark.png"
              alt=""
              width={503}
              height={256}
            />
            <span className="nav__word">DECOPLAST</span>
          </a>

          <nav className="nav__links" aria-label={t.menu}>
            {nav.map((item) => (
              <a
                key={item.id}
                className="nav__link"
                href={`#${item.id}`}
                onClick={go(item.id)}
              >
                {item.label[locale]}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <a
              className="nav__lang"
              href={other === "es" ? "/" : "/en"}
              title={ui[other].langLabel}
            >
              <b>{locale.toUpperCase()}</b> / {other.toUpperCase()}
            </a>
            <a
              className="btn btn--primary nav__cta"
              href={`https://wa.me/${brand.phoneRaw}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{t.quote}</span>
              <span className="btn__arrow">→</span>
            </a>
            <button
              className={`nav__burger${open ? " is-open" : ""}`}
              aria-label={open ? t.close : t.menu}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu${open ? " is-open" : ""}`}>
        {nav.map((item, i) => (
          <a key={item.id} href={`#${item.id}`} onClick={go(item.id)}>
            <span className="mono">0{i + 1}</span>
            {item.label[locale]}
          </a>
        ))}
        <a
          href={`https://wa.me/${brand.phoneRaw}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mono"
          style={{ marginTop: 24, color: "var(--mint)" }}
        >
          {t.whatsappCta} →
        </a>
      </div>
    </>
  );
}
