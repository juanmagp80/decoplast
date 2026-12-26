"use client";

import { useState, useCallback, useRef } from "react";
import { type Locale } from "@/lib/content";

type Project = {
  id: string;
  title: string;
  before: string;
  after: string;
};

const projects: Project[] = [
  {
    id: "techo",
    title: "Techo continuo",
    before: "/images/ceiling-boards.webp",
    after: "/images/room-finished-1.webp",
  },
  {
    id: "tabique",
    title: "Tabiquería",
    before: "/images/stud-install.webp",
    after: "/images/wall-install.webp",
  },
  {
    id: "trasdosado",
    title: "Trasdosado",
    before: "/images/wool-install.webp",
    after: "/images/room-finished-2.webp",
  },
];

export default function BeforeAfterSlider({ locale }: { locale: Locale }) {
  const isEs = locale === "es";
  const [projectId, setProjectId] = useState<Project>(projects[0]);
  const [x, setX] = useState(50);
  const isDragging = useRef(false);

  const clamp = (v: number) => Math.max(0, Math.min(100, v));

  const onMove = useCallback(
    (clientX: number) => {
      const el = document.querySelector(".ba__wrapper");
      if (!el || !isDragging.current) return;
      const rect = el.getBoundingClientRect();
      const rel = (clientX - rect.left) / rect.width;
      setX(clamp(rel * 100));
    },
    [],
  );

  const onStart = useCallback(() => {
    isDragging.current = true;
  }, []);

  const onEnd = useCallback(() => {
    isDragging.current = false;
  }, []);

  return (
    <section className="beforeafter" aria-label="antes-y-despues">
      <div className="container section">
        <div className="section__head">
          <div>
            <span className="kicker">Antes y después</span>
            <h2>
              {isEs ? "Transformamos tu espacio" : "We transform your space"}
            </h2>
            <p>
              {isEs
                ? "Desliza el control para comparar el antes y el después de nuestras obras."
                : "Slide the control to compare before and after of our works."}
            </p>
          </div>
        </div>

        <div className="ba__controls">
          {projects.map((p) => (
            <button
              key={p.id}
              className={`ba__tab ${projectId.id === p.id ? "is-active" : ""}`}
              onClick={() => {
                setProjectId(p);
                setX(50);
              }}
            >
              {p.title}
            </button>
          ))}
        </div>

        <div
          className="ba__wrapper"
          style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: 6,
            border: "1px solid var(--line)",
            height: 400,
          }}
          onMouseDown={onStart}
          onMouseMove={(e) => onMove(e.clientX)}
          onMouseUp={onEnd}
          onMouseLeave={onEnd}
          onTouchStart={onStart}
          onTouchMove={(e) => onMove(e.touches[0].clientX)}
          onTouchEnd={onEnd}
          onTouchCancel={onEnd}
        >
          <div className="ba__before" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "hidden" }}>
            <img
              src={projectId.before}
              alt={`Antes: ${projectId.title}`}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
            <div className="ba__label ba__label--before" style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", color: "#fff", padding: "6px 12px", borderRadius: 4, fontSize: 11, fontFamily: "var(--mono)", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600 }}>
              {isEs ? "ANTES" : "BEFORE"}
            </div>
          </div>
          <div className="ba__after" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "hidden", clipPath: `polygon(${x}% 0, 100% 0, 100% 100%, ${x}% 100%)` }}>
            <img
              src={projectId.after}
              alt={`Después: ${projectId.title}`}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
            <div className="ba__label ba__label--after" style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,0.6)", color: "#fff", padding: "6px 12px", borderRadius: 4, fontSize: 11, fontFamily: "var(--mono)", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600 }}>
              {isEs ? "DESPUÉS" : "AFTER"}
            </div>
          </div>
          <div className="ba__handle" style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `calc(${x}% - 12px)`,
            width: 24,
            height: 24,
            background: "var(--amber)",
            borderRadius: 50,
            cursor: "ew-resize",
            zIndex: 10,
            transform: "translateX(-50%)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
            display: "grid",
            placeItems: "center",
          }}>
            <span style={{ fontSize: 10, color: "#090909", fontWeight: 700 }}>↔</span>
          </div>
        </div>

        <p className="ba__note" style={{ marginTop: 16, fontSize: 11, color: "var(--dim)", fontFamily: "var(--mono)", textTransform: "uppercase", letterSpacing: "0.18em" }}>
          {isEs ? "Arrastra el control para comparar" : "Drag to compare"}
        </p>
      </div>
    </section>
  );
}
