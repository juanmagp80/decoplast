"use client";

import { useEffect, useRef, useState } from "react";
import { ui, type Locale } from "@/lib/content";

type Mode = "without" | "with";

const target = (m: Mode) =>
  m === "with" ? { freq: 320, gain: 0.09 } : { freq: 6500, gain: 0.17 };

export default function SoundToggle({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const [mode, setMode] = useState<Mode>("without");
  const [playing, setPlaying] = useState(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const srcRef = useRef<AudioBufferSourceNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<Mode>(mode);
  const playingRef = useRef(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const next = target(mode);
    const now = ctx.currentTime;
    filterRef.current?.frequency.setTargetAtTime(next.freq, now, 0.28);
    gainRef.current?.gain.setTargetAtTime(
      playingRef.current ? next.gain : 0,
      now,
      0.35,
    );
  }, [mode]);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      try {
        srcRef.current?.stop();
      } catch {
        /* already stopped */
      }
      ctxRef.current?.close();
    };
  }, []);

  const draw = () => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    if (canvas && analyser) {
      const g = canvas.getContext("2d");
      if (g) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (canvas.width !== Math.round(w * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.clearRect(0, 0, w, h);

        const data = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(data);

        const bars = 72;
        const gap = 2;
        const bw = (w - (bars - 1) * gap) / bars;
        const isWith = modeRef.current === "with";

        for (let i = 0; i < bars; i++) {
          const idx = Math.floor(Math.pow(i / bars, 1.7) * data.length * 0.62);
          const v = (data[idx] ?? 0) / 255;
          const bh = Math.max(1, v * h * 0.92);
          g.fillStyle = isWith
            ? `rgba(15,118,110,${0.45 + v * 0.55})`
            : `rgba(138,131,122,${0.35 + v * 0.55})`;
          g.fillRect(i * (bw + gap), (h - bh) / 2, bw, bh);
        }

        g.fillStyle = "rgba(15,118,110,0.3)";
        g.fillRect(0, h / 2, w, 1);
      }
    }
    rafRef.current = requestAnimationFrame(draw);
  };

  const start = async () => {
    let ctx = ctxRef.current;

    if (!ctx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      ctx = new Ctx();

      const length = Math.floor(ctx.sampleRate * 4);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.03 * white) / 1.03;
        data[i] = last * 3.4;
      }

      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = target(modeRef.current).freq;
      filter.Q.value = 0.6;

      const gain = ctx.createGain();
      gain.gain.value = 0;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      analyser.smoothingTimeConstant = 0.82;

      src.connect(filter).connect(gain).connect(analyser).connect(ctx.destination);
      src.start();

      ctxRef.current = ctx;
      srcRef.current = src;
      filterRef.current = filter;
      gainRef.current = gain;
      analyserRef.current = analyser;
    }

    if (ctx.state === "suspended") await ctx.resume();

    const next = target(modeRef.current);
    filterRef.current?.frequency.setTargetAtTime(
      next.freq,
      ctx.currentTime,
      0.2,
    );
    gainRef.current?.gain.setTargetAtTime(next.gain, ctx.currentTime, 0.3);

    setPlaying(true);
    cancelAnimationFrame(rafRef.current);
    draw();
  };

  const stop = () => {
    const ctx = ctxRef.current;
    if (ctx) {
      gainRef.current?.gain.setTargetAtTime(0, ctx.currentTime, 0.18);
    }
    setPlaying(false);
  };

  const isEs = locale === "es";

  return (
    <div className="sound-demo" style={{ marginTop: 24, paddingTop: 24, borderTop: "1px solid var(--line)" }}>
      <div style={{ marginBottom: 12 }}>
        <span className="kicker" style={{ display: "block", marginBottom: 8 }}>
          {isEs ? "Prueba el aislamiento acústico" : "Hear the acoustic insulation"}
        </span>
      </div>

      <div className="sound__controls" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div className="ab" role="group" style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <button
            className={mode === "without" ? "is-on" : ""}
            onClick={() => setMode("without")}
            aria-pressed={mode === "without"}
            style={{
              flex: 1,
              padding: "8px 12px",
              background: mode === "without" ? "var(--amber)" : "var(--bg)",
              color: mode === "without" ? "#090909" : "var(--ink)",
              border: "1px solid var(--line)",
              borderRadius: 6,
              fontFamily: "var(--mono)",
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {isEs ? "Sin aislar" : "Uninsulated"}
          </button>
          <button
            className={mode === "with" ? "is-on" : ""}
            onClick={() => setMode("with")}
            aria-pressed={mode === "with"}
            style={{
              flex: 1,
              padding: "8px 12px",
              background: mode === "with" ? "var(--amber)" : "var(--bg)",
              color: mode === "with" ? "#090909" : "var(--ink)",
              border: "1px solid var(--line)",
              borderRadius: 6,
              fontFamily: "var(--mono)",
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {isEs ? "Con aislamiento" : "With insulation"}
          </button>
        </div>

        <div className="sound__play" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            className="play-btn"
            onClick={playing ? stop : start}
            aria-label={playing ? t.stop : t.play}
            style={{
              minWidth: 150,
              padding: "10px 26px",
              background: "var(--amber)",
              color: "#090909",
              border: "0",
              borderRadius: 6,
              fontFamily: "var(--mono)",
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="18" height="18" style={{ marginRight: 6 }}>
                <rect x="6" y="5" width="4" height="14" />
                <rect x="14" y="5" width="4" height="14" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="18" height="18" style={{ marginRight: 6 }}>
                <path d="M7 4l13 8-13 8V4z" />
              </svg>
            )}
            {playing ? (isEs ? "Detener" : "Stop") : (isEs ? "Escuchar" : "Listen")}
          </button>

          <div className="sound__meter" style={{ fontSize: 10, color: "var(--dim)", fontFamily: "var(--mono)", minWidth: 120 }}>
            {playing ? (
              <>
                <div style={{ marginBottom: 2 }}>{isEs ? "REPRODUCIENDO" : "PLAYING"}</div>
                <div>{isEs ? "FILTRO" : "FILTER"} · {mode === "with" ? "320 Hz" : "6.5 kHz"}</div>
              </>
            ) : (
              <>
                <div style={{ marginBottom: 2 }}>{t.play}</div>
                <div>{isEs ? "Ruido blanco filtrado para simular aislamiento" : "Filtered noise to simulate insulation"}</div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="wave" style={{ marginTop: 12, position: "relative", overflow: "hidden", borderRadius: 6, border: "1px solid var(--line)", height: 140, background: "var(--bg)" }}>
        <div className="wave__grid" aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(to right, rgba(245,158,11,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,158,11,0.05) 1px, transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />
        <canvas ref={canvasRef} aria-hidden="true" style={{ width: "100%", height: "100%", display: "block" }} />
        <span className="wave__note" style={{ position: "absolute", left: 0, bottom: 0, fontSize: 10, color: "var(--dim)", fontFamily: "var(--mono)", textTransform: "uppercase", letterSpacing: "0.18em", padding: "6px 10px" }}>
          {isEs ? "SIMULACIÓN" : "SIMULATION"} · {mode === "with" ? "LPF 320 HZ" : "LPF 6.5 KHZ"}
        </span>
      </div>
    </div>
  );
}
