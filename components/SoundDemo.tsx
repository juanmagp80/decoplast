"use client";

import { useEffect, useRef, useState } from "react";
import { sound, ui, type Locale } from "@/lib/content";

type Mode = "without" | "with";

const target = (m: Mode) =>
  m === "with" ? { freq: 320, gain: 0.09 } : { freq: 6500, gain: 0.17 };

export default function SoundDemo({ locale }: { locale: Locale }) {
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

  const t = ui[locale];

  return (
    <section className="section" id="insonorizacion-demo">
      <div className="container">
        <div className="section__head" data-reveal>
          <div>
            <span className="kicker">
              <span className="kicker__no">04</span>
              {sound.kicker[locale]}
            </span>
            <h2 className="display" style={{ marginTop: 18 }}>
              {sound.title[locale]}
            </h2>
          </div>
          <p className="section__lead">{sound.body[locale]}</p>
        </div>

        <div className="sound__panel" data-reveal>
          <div className="sound__controls">
            <div className="ab" role="group">
              <button
                className={mode === "without" ? "is-on" : ""}
                onClick={() => setMode("without")}
                aria-pressed={mode === "without"}
              >
                {sound.modeWithout[locale]}
              </button>
              <button
                className={mode === "with" ? "is-on" : ""}
                onClick={() => setMode("with")}
                aria-pressed={mode === "with"}
              >
                {sound.modeWith[locale]}
              </button>
            </div>

            <div className="sound__play">
              <button
                className="play-btn"
                onClick={playing ? stop : start}
                aria-label={playing ? t.stop : t.play}
              >
                {playing ? (
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="5" width="4" height="14" />
                    <rect x="14" y="5" width="4" height="14" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M7 4l13 8-13 8V4z" />
                  </svg>
                )}
              </button>
              <div className="sound__meter">
                {playing ? (
                  <>
                    <b>{locale === "es" ? "REPRODUCIENDO" : "PLAYING"}</b>
                    <br />
                    {locale === "es" ? "FILTRO" : "FILTER"} ·{" "}
                    {mode === "with" ? "320 Hz" : "6.5 kHz"}
                  </>
                ) : (
                  <>
                    <b>{t.play}</b>
                    <br />
                    {sound.hint[locale]}
                  </>
                )}
              </div>
            </div>

            <p className="result__note" style={{ marginBottom: 0 }}>
              {t.demoNote}
            </p>
          </div>

          <div className="wave">
            <div className="wave__grid" aria-hidden="true" />
            <canvas ref={canvasRef} aria-hidden="true" />
            <span className="wave__note">
              {locale === "es" ? "SIMULACIÓN" : "SIMULATION"} ·{" "}
              {mode === "with" ? "LPF 320 HZ" : "LPF 6.5 KHZ"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
