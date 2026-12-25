"use client";

import { useState } from "react";
import {
  configurator,
  contact,
  ui,
  type Locale,
} from "@/lib/content";
import { waLink } from "@/lib/links";
import { useSiteContent } from "@/lib/site-content";
import ZoneCheck from "./ZoneCheck";

export default function Contact({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const { brand } = useSiteContent();
  const [data, setData] = useState({
    name: "",
    phone: "",
    email: "",
    space: "",
    need: "",
    message: "",
  });
  const [error, setError] = useState(false);

  const update =
    (key: keyof typeof data) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setData((d) => ({ ...d, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.name.trim() || (!data.phone.trim() && !data.email.trim())) {
      setError(true);
      return;
    }
    setError(false);

    const lines =
      locale === "es"
        ? [
            `Hola Decoplast, quiero pedir medición.`,
            ``,
            `Nombre: ${data.name}`,
            data.phone && `Teléfono: ${data.phone}`,
            data.email && `Email: ${data.email}`,
            data.space && `Espacio: ${data.space}`,
            data.need && `Necesidad: ${data.need}`,
            data.message && `Detalles: ${data.message}`,
            ``,
            `Gracias.`,
          ]
        : [
            `Hi Decoplast, I'd like to request a survey.`,
            ``,
            `Name: ${data.name}`,
            data.phone && `Phone: ${data.phone}`,
            data.email && `Email: ${data.email}`,
            data.space && `Space: ${data.space}`,
            data.need && `Need: ${data.need}`,
            data.message && `Details: ${data.message}`,
            ``,
            `Thanks.`,
          ];

    window.open(
      waLink(lines.filter(Boolean).join("\n")),
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section className="section" id="contacto">
      <div className="container contact__grid">
        <div data-reveal>
          <span className="kicker">
            <span className="kicker__no">09</span>
            {contact.kicker[locale]}
          </span>
          <h2 className="display" style={{ marginTop: 18 }}>
            {contact.title[locale]}
          </h2>
          <p className="section__lead">{contact.body[locale]}</p>

          <div className="contact__info">
            <div>
              <span>{contact.direct[locale]}</span>
              <a href={`tel:${brand.phoneRaw}`}>{brand.phone}</a>
            </div>
            <div>
              <span>Email</span>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </div>
            <div>
              <span>{contact.zoneLabel[locale]}</span>
              <p>{brand.zone[locale]}</p>
            </div>
            <div>
              <span>{contact.hoursLabel[locale]}</span>
              <p>{contact.hours[locale]}</p>
            </div>
          </div>

          <ZoneCheck locale={locale} />
        </div>

        <form className="form" onSubmit={onSubmit} data-reveal noValidate>
          <div className="form__row">
            <div className="field">
              <label htmlFor="c-name">{t.formName}</label>
              <input
                id="c-name"
                className="input"
                value={data.name}
                onChange={update("name")}
                autoComplete="name"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="c-phone">{t.formPhone}</label>
              <input
                id="c-phone"
                className="input"
                value={data.phone}
                onChange={update("phone")}
                inputMode="tel"
                autoComplete="tel"
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="c-email">{t.formEmail}</label>
            <input
              id="c-email"
              className="input"
              type="email"
              value={data.email}
              onChange={update("email")}
              autoComplete="email"
            />
          </div>

          <div className="form__row">
            <div className="field">
              <label htmlFor="c-space">{t.formSpace}</label>
              <select
                id="c-space"
                className="select"
                value={data.space}
                onChange={update("space")}
              >
                <option value="">—</option>
                {configurator.spaces.map((s) => (
                  <option key={s.id} value={s.label[locale]}>
                    {s.label[locale]}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="c-need">{t.formNeed}</label>
              <select
                id="c-need"
                className="select"
                value={data.need}
                onChange={update("need")}
              >
                <option value="">—</option>
                {configurator.needs.map((n) => (
                  <option key={n.id} value={n.label[locale]}>
                    {n.label[locale]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="c-msg">{t.formMessage}</label>
            <textarea
              id="c-msg"
              className="textarea"
              value={data.message}
              onChange={update("message")}
            />
          </div>

          {error && <p className="form__error">{t.formRequired}</p>}

          <button className="btn btn--primary" type="submit">
            <span>{t.formSend}</span>
            <span className="btn__arrow">→</span>
          </button>

          <a
            className="form__photo"
            href={waLink(contact.photoMsg[locale])}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="mono">+ FOTOS</span>
            {contact.photoCta[locale]}
          </a>

          <p className="form__note">{t.formNote}</p>
        </form>
      </div>
    </section>
  );
}
