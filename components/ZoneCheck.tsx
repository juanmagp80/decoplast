"use client";

import { useState } from "react";
import { zone, type Locale } from "@/lib/content";

type State = "idle" | "invalid" | "loading" | "yes" | "far" | "error";

export default function ZoneCheck({ locale }: { locale: Locale }) {
  const [cp, setCp] = useState("");
  const [state, setState] = useState<State>("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{5}$/.test(cp)) {
      setState("invalid");
      return;
    }
    setState("loading");
    try {
      const res = await fetch("/api/zone-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cp }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setState("error");
        return;
      }
      setState(data.covered ? "yes" : "far");
    } catch {
      setState("error");
    }
  };

  return (
    <div className="zonecheck">
      <span className="zonecheck__kicker">{zone.kicker[locale]}</span>
      <p className="zonecheck__title">{zone.title[locale]}</p>
      <p className="zonecheck__body">{zone.body[locale]}</p>
      <form className="zonecheck__form" onSubmit={onSubmit} noValidate>
        <label className="sr-only" htmlFor="cp">
          {zone.label[locale]}
        </label>
        <input
          id="cp"
          className="input"
          inputMode="numeric"
          maxLength={5}
          placeholder={zone.placeholder[locale]}
          value={cp}
          onChange={(e) => {
            setCp(e.target.value.replace(/\D/g, "").slice(0, 5));
            setState("idle");
          }}
          disabled={state === "loading"}
        />
        <button
          className="btn btn--primary"
          type="submit"
          disabled={state === "loading"}
        >
          {state === "loading"
            ? locale === "es"
              ? "Comprobando…"
              : "Checking…"
            : zone.check[locale]}
          <span className="btn__arrow">→</span>
        </button>
      </form>
      {state === "loading" && (
        <p className="zonecheck__result" style={{ color: "var(--muted)" }}>
          {locale === "es" ? "Consultando cobertura…" : "Checking coverage…"}
        </p>
      )}
      <p
        className={`zonecheck__result${state === "yes" ? " is-yes" : ""}${
          state === "far" ? " is-far" : ""
        }${state === "error" ? " is-error" : ""}`}
        aria-live="polite"
      >
        {state === "yes" && zone.yes[locale]}
        {state === "far" && zone.far[locale]}
        {state === "invalid" && zone.invalid[locale]}
        {state === "error" &&
          (locale === "es"
            ? "No se pudo comprobar la zona. Inténtalo de nuevo."
            : "Could not check the area. Please try again.")}
      </p>
      <p className="zonecheck__note">{zone.note[locale]}</p>
    </div>
  );
}