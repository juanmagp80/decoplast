"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const layer = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const lineX = useRef<HTMLDivElement>(null);
  const lineY = useRef<HTMLDivElement>(null);
  const hud = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let cx = mx;
    let cy = my;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;

      if (lineX.current) lineX.current.style.transform = `translateY(${my}px)`;
      if (lineY.current) lineY.current.style.transform = `translateX(${mx}px)`;

      const target = e.target as HTMLElement | null;
      const hot = Boolean(
        target?.closest("a, button, input, select, textarea, [data-hot]"),
      );
      layer.current?.classList.toggle("is-hot", hot);

      if (hud.current) {
        const x = Math.round(mx / 3.78);
        const y = Math.round((window.innerHeight - my) / 3.78);
        hud.current.innerHTML = `<span>X <b>${String(x).padStart(4, "0")}</b> Y <b>${String(
          y,
        ).padStart(4, "0")}</b> mm</span><span>NIVEL <b>+0.00</b></span>`;
      }
    };

    const loop = () => {
      cx += (mx - cx) * 0.2;
      cy += (my - cy) * 0.2;
      if (dot.current) dot.current.style.transform = `translate(${cx}px, ${cy}px)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="cursor-layer" ref={layer} aria-hidden="true">
        <div className="cursor__x" ref={lineX} />
        <div className="cursor__y" ref={lineY} />
        <div className="cursor__dot" ref={dot} />
      </div>
      <div className="hud" ref={hud} aria-hidden="true" />
    </>
  );
}
