"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ui, brand, type Locale } from "@/lib/content";
import { waLink } from "@/lib/links";

type Message = {
  id: number;
  role: "bot" | "user";
  text: string;
  image?: string;
  whatsapp?: boolean;
  options?: string[];
};
type Step = "idle" | "space" | "need" | "m2" | "done";

const spacesEs = [
  "Vivienda / piso",
  "Oficina o local",
  "Nave o industrial",
  "Obra nueva",
];
const spacesEn = [
  "Home / apartment",
  "Office or retail",
  "Warehouse or industrial",
  "New build",
];

const needsEs = [
  "Ruido / vecinos",
  "Frío o calor",
  "Humedad",
  "Distribución / tabiques",
  "Techo técnico",
  "Enlucido / acabado",
];
const needsEn = [
  "Noise / neighbours",
  "Cold or heat",
  "Damp",
  "Layout / partitions",
  "Technical ceiling",
  "Plastering / finish",
];

const prices: Record<string, [number, number]> = {
  ruido: [45, 85],
  termico: [28, 42],
  humedad: [30, 50],
  distribucion: [25, 35],
  techo: [28, 38],
  acabado: [12, 22],
};

const randomPick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const greetingsEs = [
  "Hola. Soy el asistente de Decoplast. ¿En qué te puedo ayudar hoy?",
  "Buenas. Aquí tienes a Decoplast. Pregúntame lo que necesites de tu obra.",
  "Hola. ¿Hablamos de pladur? Pregúntame precios, zonas o plazos.",
];
const greetingsEn = [
  "Hi. I'm Decoplast's assistant. How can I help you today?",
  "Hello. This is Decoplast. Ask me about your project.",
  "Hi. Let's talk drywall. Ask about prices, coverage or lead times.",
];

const notUnderstoodEs = [
  "No estoy seguro de haber entendido. ¿Me lo puedes decir de otra forma?",
  "Disculpa, no te seguí. Pregúntame por precios, zonas, plazos o presupuesto.",
  "No capté bien eso. Intenta con 'precio', 'zona', 'plazo' o 'presupuesto'.",
];
const notUnderstoodEn = [
  "I'm not sure I understood. Could you say it another way?",
  "Sorry, I didn't follow. Ask about prices, coverage, lead times or budget.",
  "I didn't catch that. Try 'price', 'area', 'deadline' or 'budget'.",
];

const cleanMarkdown = (text: string): string => {
  return text
    .replace(/\*\*\*(.*?)\*\*\*/g, "$1")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^[-*+]\s+/gm, "")
    .replace(/^\d+\.\s+/gm, "")
    .replace(/__/g, "")
    .replace(/`/g, "");
};

const extractPartialReply = (raw: string): string => {
  const match = raw.match(/"reply"\s*:\s*"/);
  if (!match || match.index === undefined) return "";
  let i = match.index + match[0].length;
  let out = "";
  while (i < raw.length) {
    const ch = raw[i];
    if (ch === '"') break;
    if (ch === "\\") {
      const next = raw[i + 1];
      if (next === undefined) break;
      if (next === "n") out += "\n";
      else if (next === "t") out += "\t";
      else if (next === "r") out += "";
      else if (next === "u") {
        if (i + 5 >= raw.length) break;
        const code = parseInt(raw.slice(i + 2, i + 6), 16);
        if (!Number.isNaN(code)) out += String.fromCharCode(code);
        i += 6;
        continue;
      } else out += next;
      i += 2;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
};

const parseAIResponse = (
  raw: string
): { reply: string; options: string[]; whatsapp: boolean } => {
  const text = (raw ?? "").trim();
  const cleaned = text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/```$/i, "")
    .trim();
  const tryParse = (s: string): Record<string, unknown> | null => {
    try {
      const obj = JSON.parse(s);
      if (obj && typeof obj === "object" && typeof obj.reply === "string") {
        return obj as Record<string, unknown>;
      }
    } catch {
      // ignore
    }
    return null;
  };
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  const obj =
    tryParse(cleaned) ??
    (start >= 0 && end > start ? tryParse(cleaned.slice(start, end + 1)) : null);

  if (obj) {
    const rawOptions = Array.isArray(obj.options) ? obj.options : [];
    const options = rawOptions
      .filter((o: unknown): o is string => typeof o === "string" && o.trim().length > 0)
      .map((o: string) => o.trim())
      .slice(0, 6);
    return {
      reply: String(obj.reply),
      options,
      whatsapp: obj.whatsapp === true,
    };
  }

  return {
    reply: extractPartialReply(raw) || cleaned,
    options: [],
    whatsapp: false,
  };
};

const botAvatarSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
  <defs>
    <animate id="blinkBot" attributeName="opacity" values="1;1;0.1;1;1" dur="4s" repeatCount="indefinite" begin="0s" />
  </defs>
  <!-- Cuerpo / casco -->
  <rect x="10" y="26" width="20" height="12" rx="4" fill="#1a1a1a" stroke="#2a2a2a" stroke-width="1"/>
  <!-- Casco de obra -->
  <path d="M8 22 Q20 14 32 22 L32 26 H8 Z" fill="#f59e0b" stroke="#d97706" stroke-width="1.5"/>
  <!-- Cara -->
  <circle cx="20" cy="20" r="6" fill="#e7e5e4" stroke="#2a2a2a" stroke-width="1"/>
  <!-- Ojos (parpadean con animate) -->
  <circle cx="17" cy="19" r="1.5" fill="#2a2a2a" opacity="1">
    <animate attributeName="opacity" values="1;1;0.1;1;1" dur="4s" repeatCount="indefinite" />
  </circle>
  <circle cx="23" cy="19" r="1.5" fill="#2a2a2a" opacity="1">
    <animate attributeName="opacity" values="1;1;0.1;1;1" dur="4s" repeatCount="indefinite" begin="0.2s" />
  </circle>
  <!-- Boca -->
  <path d="M18 22 Q20 23 22 22" stroke="#2a2a2a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  <!-- Antena/comunicador -->
  <rect x="19.5" y="16" width="1" height="4" fill="#2a2a2a"/>
  <circle cx="20" cy="15" r="1.5" fill="#f59e0b"/>
</svg>
`;

const userAvatarSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
  <!-- Cuerpo -->
  <rect x="12" y="26" width="16" height="12" rx="4" fill="#2a2a2a" stroke="#1a1a1a" stroke-width="1"/>
  <!-- Cara -->
  <circle cx="20" cy="20" r="6" fill="#e7e5e4" stroke="#1a1a1a" stroke-width="1"/>
  <!-- Cabello -->
  <path d="M14 14 Q20 10 26 14 L26 20 H14 Z" fill="#8c8c8c" opacity="0.6"/>
  <!-- Ojos -->
  <circle cx="17" cy="19" r="1.2" fill="#2a2a2a"/>
  <circle cx="23" cy="19" r="1.2" fill="#2a2a2a"/>
  <!-- Boca -->
  <path d="M18 22 Q20 23 22 22" stroke="#2a2a2a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
</svg>
`;

export default function ChatAgent({ locale, open: controlledOpen, onOpenChange }: { locale: Locale; open?: boolean; onOpenChange?: (open: boolean) => void }) {
  const t = ui[locale];
  const isEs = locale === "es";
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = (next: boolean) => {
    if (isControlled) {
      onOpenChange?.(next);
    } else {
      setInternalOpen(next);
    }
  };
  const [step, setStep] = useState<Step>("idle");
  const [m2, setM2] = useState(40);
  const [selSpace, setSelSpace] = useState<string | null>(null);
  const [selNeed, setSelNeed] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [waMsg, setWaMsg] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoData, setPhotoData] = useState<string | null>(null);
  const [photoSentName, setPhotoSentName] = useState<string | null>(null);
  const msgsEnd = useRef<HTMLDivElement>(null);
  const msgsContainer = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    const container = msgsContainer.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, []);

  const addBot = useCallback((text: string, whatsapp?: boolean) => {
    const id = Date.now() + Math.random();
    setMessages((prev) => [...prev, { id, role: "bot", text, whatsapp }]);
  }, []);

  const addUser = useCallback((text: string, image?: string) => {
    const id = Date.now() + Math.random();
    setMessages((prev) => [...prev, { id, role: "user", text, image }]);
    if (inputRef.current) inputRef.current.value = "";
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, open, scrollToBottom]);

  const makeGreeting = (): Message => ({
    id: Date.now() + Math.random(),
    role: "bot",
    text: randomPick(isEs ? greetingsEs : greetingsEn),
  });

  useEffect(() => {
    setMessages((prev) => (prev.length > 0 ? prev : [makeGreeting()]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  const clearPhoto = () => {
    if (photoPreview) URL.revokeObjectURL(photoPreview);
    setPhotoFile(null);
    setPhotoPreview(null);
    setPhotoData(null);
  };

  const sendMessage = async (
    rawText: string,
    image?: string | null,
    imageName?: string | null
  ) => {
    const text = rawText.trim();
    if (!text && !image) return;
    addUser(
      text || (isEs ? "📷 Foto adjunta" : "📷 Photo attached"),
      image ?? undefined
    );
    if (image) setPhotoSentName(imageName ?? (isEs ? "foto" : "photo"));

    if (step !== "idle" && !image) {
      handleFlow(text);
      return;
    }

    if (!image) {
      const name = extractName(text);
      if (name && !userName) {
        setUserName(name);
        const pre = isEs ? `${name}, ` : `Hi ${name}, `;
        addBot(
          isEs
            ? `${pre}Pregúntame por precios, zonas, plazos o pídenos presupuesto.`
            : `${pre}Ask about prices, coverage, lead times or request a budget.`
        );
        return;
      }
    }

    setIsSpeaking(true);
    await callAI(text, image ?? undefined);
    setIsSpeaking(false);
  };

  const onSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = inputRef.current?.value.trim() ?? "";
    const image = photoData;
    const name = photoFile?.name ?? null;
    if (!text && !image) return;
    clearPhoto();
    await sendMessage(text, image, name);
  };

  const handleQuick = (text: string) => {
    sendMessage(text);
  };

  const buildWaMessage = () => {
    if (waMsg) return waMsg;
    const lines = [
      isEs
        ? "Hola Decoplast, quiero pedir presupuesto."
        : "Hi Decoplast, I'd like a quote.",
    ];
    if (userName) lines.push(isEs ? `Cliente: ${userName}` : `Client: ${userName}`);
    if (selSpace) lines.push(isEs ? `Espacio: ${selSpace}` : `Space: ${selSpace}`);
    if (selNeed) lines.push(isEs ? `Necesidad: ${selNeed}` : `Need: ${selNeed}`);
    if (selNeed) lines.push(isEs ? `Superficie: ${m2} m²` : `Area: ${m2} m²`);
    return lines.join("\n");
  };

  const extractName = (text: string): string | null => {
    const m = text.match(
      /(?:me llamo|soy|llamese|llamo|name is|i am|i'm)\s+([a-záéíóúñA-ZÁÉÍÓÚÑ ]{2,30})/i
    );
    return m ? m[1].trim() : null;
  };

  const handleFlow = (text: string) => {
    const lower = text.toLowerCase();

    if (step === "space") {
      const list = isEs ? spacesEs : spacesEn;
      const idx = list.findIndex((s) => lower.includes(s.toLowerCase()));
      if (idx >= 0) {
        const id = ["vivienda", "oficina", "nave", "obra"][idx];
        setSelSpace(id);
        setStep("need");
        addBot(isEs ? "¿Qué necesitas resolver?" : "What do you need to solve?");
        return;
      }
      addBot(
        isEs
          ? "Dime el espacio: vivienda, oficina, nave o obra nueva."
          : "Tell me the space: home, office, warehouse or new build."
      );
      return;
    }

    if (step === "need") {
      const list = isEs ? needsEs : needsEn;
      const idMap = [
        "ruido",
        "termico",
        "humedad",
        "distribucion",
        "techo",
        "acabado",
      ];
      const idx = list.findIndex((s) => lower.includes(s.toLowerCase()));
      if (idx >= 0) {
        setSelNeed(idMap[idx]);
        setStep("m2");
        addBot(
          isEs
            ? "¿Superficie aproximada en m²? (deja 40 si no lo sabes)"
            : "Approximate area in m²? (leave 40 if unsure)"
        );
        return;
      }
      addBot(
        isEs
          ? "Dime la necesidad: ruido, frío/calor, humedad, distribución, techo o acabado."
          : "Tell me the need: noise, cold/heat, damp, layout, ceiling or finish."
      );
      return;
    }

    if (step === "m2") {
      const n = Number(text.replace(/[^0-9]/g, ""));
      if (n && n > 0 && n <= 5000) {
        setM2(n);
        setStep("done");
        showResult();
        return;
      }
      addBot(
        isEs ? "Dime un número de metros cuadrados." : "Tell me a number of square metres."
      );
      return;
    }
  };

  const callAI = async (text: string, image?: string) => {
    const history = messages.slice(-10).map((m) => ({
      role: m.role === "bot" ? "assistant" : "user",
      content: m.image ? `${m.text} [foto adjunta]` : m.text,
    }));

    const botId = Date.now() + Math.random();
    setMessages((prev) => [...prev, { id: botId, role: "bot", text: "" }]);
    const updateBot = (patch: Partial<Message>) =>
      setMessages((prev) =>
        prev.map((m) => (m.id === botId ? { ...m, ...patch } : m))
      );

    const failFallback = () => {
      updateBot({
        text: isEs
          ? "No pude contactar con el asistente. Vamos a hacerlo por aquí: ¿en qué espacio trabajas? (vivienda, oficina, nave u obra nueva)"
          : "I couldn't reach the assistant. Let's do it locally: what space are you working on? (home, office, warehouse or new build)",
      });
      setStep("space");
    };

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            ...history,
            { role: "user", content: text, ...(image ? { image } : {}) },
          ],
          locale,
          stream: true,
        }),
      });

      if (!res.ok || !res.body) {
        failFallback();
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      let raw = "";
      let streamError = false;

      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data:")) continue;
          const payload = trimmed.slice(5).trim();
          if (!payload || payload === "[DONE]") continue;
          try {
            const evt = JSON.parse(payload);
            if (evt && typeof evt.error === "string") streamError = true;
            if (evt && typeof evt.delta === "string") {
              raw += evt.delta;
              const partial = cleanMarkdown(extractPartialReply(raw));
              if (partial) updateBot({ text: partial });
            }
          } catch {
            // ignore malformed event
          }
        }
      }

      if (!raw && streamError) {
        failFallback();
        return;
      }

      const parsed = parseAIResponse(raw);
      const replyText = cleanMarkdown(parsed.reply || "");
      if (!replyText) {
        failFallback();
        return;
      }
      const wantsWa =
        parsed.whatsapp || /whatsapp|611\s*431\s*011/i.test(replyText);
      updateBot({
        text: replyText,
        options: parsed.options,
        whatsapp: wantsWa,
      });
    } catch {
      failFallback();
    }
  };

  const showResult = () => {
    const [lo, hi] = selNeed ? (prices[selNeed] ?? [30, 50]) : [30, 50];
    const round = (n: number) => Math.round((n * m2) / 50) * 50;
    const low = round(lo);
    const high = round(hi);
    const pre = userName ? (isEs ? `${userName}, ` : `Hi ${userName}, `) : "";
    addBot(
      isEs
        ? `${pre}Coste orientativo para ${m2} m²: ${low}–${high} € (sin IVA).`
        : `${pre}Estimated cost for ${m2} m²: ${low}–${high} € (excl. VAT).`
    );
    const msg = isEs
      ? `Hola Decoplast, quiero pedir presupuesto.\nCliente: ${userName ?? "—"}\nEspacio: ${selSpace}\nNecesidad: ${selNeed}\nSuperficie: ${m2} m²\nCoste orientativo: ${low}–${high} € (sin IVA)\nGracias.`
      : `Hi Decoplast, I'd like a budget.\nClient: ${userName ?? "—"}\nSpace: ${selSpace}\nNeed: ${selNeed}\nArea: ${m2} m²\nEstimated cost: ${low}–${high} € (excl. VAT)\nThanks.`;
    setWaMsg(msg);
    setStep("idle");
  };

  const resetChat = () => {
    setStep("idle");
    setSelSpace(null);
    setSelNeed(null);
    setM2(40);
    setUserName(null);
    setWaMsg(null);
    setMessages([makeGreeting()]);
    setOpen(false);
    setIsSpeaking(false);
    setPhotoFile(null);
    setPhotoPreview(null);
    setPhotoData(null);
    setPhotoSentName(null);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result ?? "");
      if (!result) return;
      const img = new Image();
      img.onload = () => {
        try {
          const max = 1024;
          const scale = Math.min(1, max / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            setPhotoData(result);
            return;
          }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setPhotoData(canvas.toDataURL("image/jpeg", 0.8));
        } catch {
          setPhotoData(result);
        }
      };
      img.onerror = () => setPhotoData(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const removePhoto = () => {
    clearPhoto();
  };

  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const speakingAnim = isSpeaking
    ? {
        animation: "talk 0.6s ease-in-out infinite",
      }
    : {};

  return (
    <>
      <button
        className="chat-toggle"
        aria-label={isEs ? "Abrir chat Decoplast" : "Open Decoplast chat"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          zIndex: 85,
          bottom: isMobile ? 26 : 100,
          right: isMobile ? 26 : 26,
          width: 56,
          height: 56,
          borderRadius: 0,
          background: "var(--amber)",
          color: "#090909",
          border: "0",
          cursor: "pointer",
          fontFamily: "var(--mono)",
          fontSize: 10,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          fontWeight: 600,
          placeItems: "center",
          boxShadow: "0 14px 40px rgba(26,24,21,0.22)",
          transition: "transform 0.35s var(--ease), box-shadow 0.35s var(--ease)",
          WebkitTapHighlightColor: "transparent",
          opacity: 1,
          animation: open ? "none" : "chatPulse 2.5s infinite",
          display: isMobile ? "none" : "grid",
        }}
      >
        <span style={{ fontSize: 20, lineHeight: 1 }}>💬</span>
      </button>

      {open && (
        <div
          style={{
            position: "fixed",
            zIndex: 86,
            top: isMobile ? "6%" : "10%",
            bottom: isMobile ? "10%" : undefined,
            right: isMobile ? 16 : 26,
            width: isMobile ? `calc(100vw - 32px)` : 400,
            maxWidth: isMobile ? `calc(100vw - 32px)` : "400px",
            height: isMobile ? undefined : "min(600px, 80vh)",
            maxHeight: isMobile ? undefined : "80vh",
            background: "var(--panel)",
            border: "1px solid var(--line)",
            boxShadow: "0 24px 60px rgba(26,24,21,0.20)",
            display: "flex",
            flexDirection: "column",
            borderRadius: 0,
            overflow: "hidden",
            WebkitTapHighlightColor: "transparent",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "14px 20px",
              borderBottom: "1px solid var(--line)",
              background: "var(--bg-2)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 8,
                  background: "var(--amber)",
                  display: "grid",
                  placeItems: "center",
                  animation: isSpeaking ? "talk 0.6s ease-in-out infinite" : "nod 3s ease-in-out infinite",
                }}
                dangerouslySetInnerHTML={{ __html: botAvatarSvg }}
              />
              <span
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 11,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  color: "var(--ink)",
                }}
              >
                DECOPLAST
              </span>
            </div>
            <button
              onClick={resetChat}
              style={{
                background: "transparent",
                border: "0",
                color: "var(--dim)",
                cursor: "pointer",
                fontSize: 20,
                lineHeight: 1,
                padding: 0,
              }}
              aria-label={isEs ? "Cerrar chat" : "Close chat"}
            >
              ×
            </button>
          </div>

          <style>{`
            @keyframes talk {
              0%, 100% { transform: scaleY(1); }
              50% { transform: scaleY(0.85); }
            }
            @keyframes blink {
              0%, 90%, 100% { transform: scaleY(1); }
              95% { transform: scaleY(0.1); }
            }
            @keyframes chatPulse {
              0%, 100% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.6); }
              50% { box-shadow: 0 0 0 8px rgba(245, 158, 11, 0.3); }
            }
            @keyframes nod {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-4px); }
            }
          `}</style>

          <div
            ref={msgsContainer}
            style={{
              flex: 1,
              overflowY: "auto",
              padding: 16,
              display: "flex",
              flexDirection: "column",
              gap: 14,
              background: "var(--panel)",
            }}
          >
            {messages.map((m) => (
              <div
                key={m.id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  alignItems: m.role === "user" ? "flex-end" : "flex-start",
                  maxWidth: "100%",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: m.role === "user" ? "row-reverse" : "row",
                    alignItems: "flex-start",
                    gap: 10,
                    maxWidth: "100%",
                  }}
                >
                {m.role === "bot" && (
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 8,
                      background: "var(--amber)",
                      display: "grid",
                      placeItems: "center",
                      flexShrink: 0,
                      animation: isSpeaking ? "talk 0.6s ease-in-out infinite" : "nod 3s ease-in-out infinite",
                    }}
                    dangerouslySetInnerHTML={{ __html: botAvatarSvg }}
                  />
                )}
                <div
                  style={{
                    padding: "10px 14px",
                    borderRadius: 10,
                    background:
                      m.role === "user" ? "var(--amber)" : "var(--panel-2)",
                    color: m.role === "user" ? "#090909" : "var(--ink)",
                    fontSize: 14,
                    lineHeight: 1.5,
                    fontFamily: "var(--sans)",
                    border: `1px solid ${
                      m.role === "user" ? "var(--amber)" : "var(--line)"
                    }`,
                    maxWidth: "80%",
                    borderTopRightRadius:
                      m.role === "user" ? 0 : 10,
                    borderTopLeftRadius:
                      m.role === "user" ? 10 : 0,
                  }}
                >
                  {m.image && (
                    <img
                      src={m.image}
                      alt={isEs ? "Foto adjunta" : "Attached photo"}
                      style={{
                        display: "block",
                        maxWidth: "100%",
                        maxHeight: 180,
                        borderRadius: 6,
                        marginBottom: m.text ? 8 : 0,
                        objectFit: "cover",
                      }}
                    />
                  )}
                  {m.text}
                  {m.role === "bot" && m.whatsapp && (
                    <div style={{ marginTop: 10 }}>
                      <a
                        href={waLink(buildWaMessage())}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          padding: "10px 14px",
                          background: "var(--amber)",
                          color: "#090909",
                          borderRadius: 6,
                          textDecoration: "none",
                          fontFamily: "var(--mono)",
                          fontSize: 11,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          fontWeight: 700,
                        }}
                      >
                        {isEs ? "Abrir WhatsApp" : "Open WhatsApp"} →
                      </a>
                    </div>
                  )}
                </div>
                {m.role === "user" && (
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 8,
                      background: "var(--panel-2)",
                      border: "1px solid var(--line)",
                      display: "grid",
                      placeItems: "center",
                      flexShrink: 0,
                    }}
                    dangerouslySetInnerHTML={{ __html: userAvatarSvg }}
                  />
                )}
                </div>
                {m.role === "bot" && m.options && m.options.length > 0 && (
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 8,
                      paddingLeft: 44,
                    }}
                  >
                    {m.options.map((opt, i) => (
                      <button
                        key={`${opt}-${i}`}
                        onClick={() => sendMessage(opt)}
                        style={{
                          padding: "8px 14px",
                          fontSize: 13,
                          fontFamily: "var(--sans)",
                          color: "var(--ink)",
                          background: "rgba(245, 158, 11, 0.12)",
                          border: "1px solid var(--amber)",
                          cursor: "pointer",
                          borderRadius: 999,
                          textAlign: "left",
                        }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isSpeaking && (
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 8,
                    background: "var(--amber)",
                    display: "grid",
                    placeItems: "center",
                    animation: "talk 0.6s ease-in-out infinite",
                  }}
                  dangerouslySetInnerHTML={{ __html: botAvatarSvg }}
                />
                <div
                  style={{
                    padding: "8px 14px",
                    borderRadius: 10,
                    background: "var(--panel-2)",
                    color: "var(--dim)",
                    fontSize: 13,
                    fontFamily: "var(--sans)",
                    borderTopRightRadius: 0,
                    borderTopLeftRadius: 10,
                    border: "1px solid var(--line)",
                  }}
                >
                  Escribiendo…
                </div>
              </div>
            )}

            {step === "space" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
                {spacesEs.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuick(isEs ? s : spacesEn[i])}
                    style={{
                      padding: "10px 14px",
                      textAlign: "left",
                      fontSize: 13,
                      color: "var(--ink)",
                      background: "var(--panel-2)",
                      border: "1px solid var(--line)",
                      cursor: "pointer",
                      borderRadius: 6,
                    }}
                  >
                    {isEs ? s : spacesEn[i]}
                  </button>
                ))}
              </div>
            )}

            {step === "need" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
                {needsEs.map((n, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuick(isEs ? n : needsEn[i])}
                    style={{
                      padding: "10px 14px",
                      textAlign: "left",
                      fontSize: 13,
                      color: "var(--ink)",
                      background: "var(--panel-2)",
                      border: "1px solid var(--line)",
                      cursor: "pointer",
                      borderRadius: 6,
                    }}
                  >
                    {isEs ? n : needsEn[i]}
                  </button>
                ))}
              </div>
            )}

            {step === "m2" && (
              <div style={{ marginTop: 8, display: "flex", gap: 8, alignItems: "center" }}>
                <input
                  type="number"
                  min="5"
                  max="5000"
                  value={m2}
                  onChange={(e) =>
                    setM2(
                      Math.max(5, Math.min(5000, Number(e.target.value) || 40))
                    )
                  }
                  placeholder="m²"
                  style={{
                    flex: 1,
                    padding: "10px 14px",
                    background: "var(--bg)",
                    border: "1px solid var(--line)",
                    color: "var(--ink)",
                    fontSize: 14,
                    borderRadius: 6,
                  }}
                />
                <button
                  onClick={() => {
                    setStep("done");
                    showResult();
                  }}
                  style={{
                    padding: "10px 18px",
                    background: "var(--amber)",
                    color: "#090909",
                    border: "0",
                    cursor: "pointer",
                    fontSize: 12,
                    fontFamily: "var(--mono)",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    borderRadius: 6,
                  }}
                >
                  {isEs ? "Calcular" : "Calculate"}
                </button>
              </div>
            )}

            {waMsg && (
              <button
                onClick={() => {
                  const photoText = photoSentName
                    ? `\nFoto adjunta: ${photoSentName}`
                    : "";
                  window.open(
                    waLink(waMsg + photoText),
                    "_blank",
                    "noopener,noreferrer"
                  );
                }}
                style={{
                  marginTop: 12,
                  padding: "12px 18px",
                  background: "var(--amber)",
                  color: "#090909",
                  border: "0",
                  cursor: "pointer",
                  fontSize: 13,
                  fontFamily: "var(--mono)",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  width: "100%",
                  borderRadius: 6,
                }}
              >
                {isEs ? "Enviar por WhatsApp" : "Send on WhatsApp"} →
              </button>
            )}

            {photoPreview && (
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginTop: 8,
                padding: "8px 12px",
                background: "var(--panel-2)",
                border: "1px solid var(--line)",
                borderRadius: 6,
              }}>
                <img
                  src={photoPreview}
                  alt="Foto adjunta"
                  style={{
                    width: 40,
                    height: 40,
                    objectFit: "cover",
                    borderRadius: 4,
                  }}
                />
                <span style={{ fontSize: 11, color: "var(--ink)", fontFamily: "var(--sans)", flex: 1 }}>
                  {photoFile?.name}
                </span>
                <button
                  onClick={removePhoto}
                  style={{
                    background: "transparent",
                    border: "0",
                    color: "var(--dim)",
                    cursor: "pointer",
                    fontSize: 16,
                    lineHeight: 1,
                    padding: 0,
                  }}
                >
                  ×
                </button>
              </div>
            )}

            <div ref={msgsEnd} style={{ height: 20 }} />
          </div>

          <form
            onSubmit={onSend}
            style={{
              padding: "12px 16px",
              borderTop: "1px solid var(--line)",
              background: "var(--bg-2)",
              display: "flex",
              gap: 8,
              pointerEvents: "auto",
            }}
          >
            <input
              ref={inputRef}
              type="text"
              autoFocus
              autoComplete="off"
              spellCheck={false}
              placeholder={isEs ? "Escribe tu mensaje…" : "Type your message…"}
              style={{
                flex: 1,
                padding: "10px 14px",
                background: "var(--bg)",
                border: "1px solid var(--line)",
                color: "var(--ink)",
                fontSize: 14,
                fontFamily: "var(--sans)",
                borderRadius: 6,
              }}
            />
            <input
              ref={photoInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              style={{ display: "none" }}
            />
            <button
              type="button"
              onClick={() => photoInputRef.current?.click()}
              style={{
                padding: "10px 14px",
                background: "var(--bg)",
                border: "1px solid var(--line)",
                color: "var(--ink)",
                cursor: "pointer",
                fontSize: 12,
                fontFamily: "var(--mono)",
                textTransform: "uppercase",
                fontWeight: 600,
                borderRadius: 6,
              }}
              title={isEs ? "Adjuntar foto" : "Attach photo"}
            >
              📷
            </button>
            <button
              type="submit"
              style={{
                padding: "10px 18px",
                background: "var(--amber)",
                color: "#090909",
                border: "0",
                cursor: "pointer",
                fontSize: 12,
                fontFamily: "var(--mono)",
                textTransform: "uppercase",
                fontWeight: 600,
                borderRadius: 6,
              }}
            >
              →
            </button>
          </form>
        </div>
      )}
    </>
  );
}
