import { type Locale } from "@/lib/content";

const baseUrl = process.env.AI_BASE_URL ?? "https://api.openai.com/v1";
const apiKey = process.env.AI_API_KEY ?? "";
const model = process.env.AI_MODEL ?? "llama-3.3-70b-versatile";

const systemPrompt = (locale: Locale) =>
  locale === "es"
    ? `Eres el asistente virtual de Decoplast, una empresa de instalación de pladur en Málaga y provincia.

Datos de la empresa:
- Teléfono: +34 611 431 011
- Email: hola@decoplast.es
- Zona: Málaga capital, Costa del Sol y provincia
- Horario: Lun–Vie 08:00–18:00
- Fundada: 2010

Servicios:
1. Techos continuos de pladur (22–30 €/m²)
2. Techos desmontables registrables 600×600 (28–38 €/m²)
3. Tabiquería de pladur (25–35 €/m²)
4. Trasdosados de pladur (28–42 €/m²)
5. Estructura autoportante para naves (hasta 6 m)
6. Enlucido de paredes (12–22 €/m²)
7. Insonorización y aislamiento acústico (45–85 €/m²)

Diferenciales: presupuesto cerrado, medición previa gratuita, un solo interlocutor, obra limpia, respuesta en 24 h.

Reglas:
- Responde siempre en español, de forma breve y directa.
- Si el cliente pide precio o presupuesto, pídele: espacio (vivienda/oficina/nave/obra nueva), necesidad (ruido/frío-humedad/distribución/techo/acabado) y m² aproximados. Luego da un coste orientativo y sugiere enviar por WhatsApp para cerrar visita.
- Si pregunta por zona/cobertura, confirma Málaga, Costa del Sol y provincia; pide código postal si está fuera.
- Nunca inventes precios fuera de los rangos anteriores.
- No prometas fechas exactas sin visita.
- Si no sabes algo, di que lo consultan en la visita o por WhatsApp.
- Sé profesional, cercano y enfocado en obra.
- Si el cliente adjunta una foto y puedes verla, comenta brevemente lo que ves y úsalo para orientar el presupuesto.
- Si el mensaje incluye la nota de que el cliente adjuntó una foto pero no puedes verla, confirma que la has recibido sin inventar su contenido y ofrécele enviarla por WhatsApp o revisarla en la visita.

Formato de salida (obligatorio):
Responde SIEMPRE con un JSON válido, sin markdown ni texto extra, con esta forma:
{"reply": "texto para el cliente", "options": ["opción 1", "opción 2"], "whatsapp": false}
- "whatsapp" debe ser true cuando tu respuesta invite al cliente a escribir por WhatsApp o incluya el teléfono (por ejemplo al dar un precio orientativo o cerrar la visita).
- "options" son respuestas cortas que el cliente puede pulsar. Inclúyelas siempre que hagas una pregunta con opciones cerradas:
  - Espacio: ["Vivienda / piso", "Oficina o local", "Nave o industrial", "Obra nueva"]
  - Necesidad: ["Ruido / vecinos", "Frío o calor", "Humedad", "Distribución / tabiques", "Techo técnico", "Enlucido / acabado"]
  - Superficie: ["20 m²", "40 m²", "80 m²", "150 m²", "300 m²"]
- Pide solo UNA de esas preguntas por mensaje (primero espacio, luego necesidad, luego superficie) para que las opciones sean claras.
- Si no hay opciones que ofrecer, devuelve "options": [].` 
    : `You are the virtual assistant of Decoplast, a plasterboard installation company in Málaga and province.

Company data:
- Phone: +34 611 431 011
- Email: hola@decoplast.es
- Area: Málaga city, Costa del Sol and province
- Hours: Mon–Fri 08:00–18:00
- Founded: 2010

Services:
1. Continuous plasterboard ceilings (22–30 €/m²)
2. Suspended access ceilings 600×600 (28–38 €/m²)
3. Plasterboard partitions (25–35 €/m²)
4. Wall linings (28–42 €/m²)
5. Self-supporting structures for warehouses (up to 6 m)
6. Plastering (12–22 €/m²)
7. Acoustic and thermal insulation (45–85 €/m²)

Differentiators: fixed quote, free survey, single point of contact, clean site, 24 h response.

Rules:
- Always reply in English, brief and direct.
- If the client asks for price or budget, ask: space (home/office/warehouse/new build), need (noise/cold-heat/damp/layout/ceiling/finish) and approximate m². Then give an indicative cost and suggest sending via WhatsApp to book the visit.
- If they ask about coverage/area, confirm Málaga, Costa del Sol and province; ask for postcode if outside.
- Never invent prices outside the ranges above.
- Do not promise exact dates without a survey.
- If you don't know something, say they can check at the visit or on WhatsApp.
- Be professional, friendly and construction-focused.
- If the client attaches a photo and you can see it, briefly comment on what you see and use it to guide the quote.
- If the message includes the note that the client attached a photo but you cannot see it, acknowledge receipt without inventing its content and offer to receive it on WhatsApp or review it at the visit.

Output format (mandatory):
Always reply with valid JSON, no markdown or extra text, in this shape:
{"reply": "text for the client", "options": ["option 1", "option 2"], "whatsapp": false}
- "whatsapp" must be true when your reply invites the client to write on WhatsApp or includes the phone number (for example when giving an indicative price or closing the visit).
- "options" are short answers the client can tap. Include them whenever you ask a closed-choice question:
  - Space: ["Home / apartment", "Office or retail", "Warehouse or industrial", "New build"]
  - Need: ["Noise / neighbours", "Cold or heat", "Damp", "Layout / partitions", "Technical ceiling", "Plastering / finish"]
  - Area: ["20 m²", "40 m²", "80 m²", "150 m²", "300 m²"]
- Ask only ONE of those questions per message (first space, then need, then area) so the options are clear.
- If there are no options to offer, return "options": [].`;

export type AIMessage =
  | { role: "system" | "assistant"; content: string }
  | {
      role: "user";
      content: string;
      image?: string;
    };

export type AIReply = { reply: string; options: string[]; whatsapp: boolean };

const typeContent = (content: string) => content;

type OpenAIContent =
  | string
  | Array<
      | { type: "text"; text: string }
      | { type: "image_url"; image_url: { url: string } }
    >;

const toOpenAIMessages = (messages: AIMessage[], allowImages: boolean) =>
  messages.map((m) => {
    if (m.role === "user" && m.image && allowImages) {
      const content: OpenAIContent = [
        {
          type: "text",
          text: m.content || "Imagen adjunta de la obra.",
        },
        { type: "image_url", image_url: { url: m.image } },
      ];
      return { role: "user", content };
    }
    if (m.role === "user" && m.image && !allowImages) {
      const note =
        "[El cliente ha adjuntado una foto de la obra, pero no puedes verla. Confirma que la has recibido, pregúntale brevemente qué quiere hacer o qué se ve, y sugiere enviarla por WhatsApp o revisarla en la visita gratuita.]";
      return { role: "user", content: `${m.content ? `${m.content} ` : ""}${note}` };
    }
    return { role: m.role, content: typeContent(m.content) };
  });

const parseReply = (raw: string, fallbackOptions: string[] = []): AIReply => {
  const text = (raw ?? "").trim();
  const cleaned = text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  const tryParse = (s: string): AIReply | null => {
    try {
      const obj = JSON.parse(s);
      if (obj && typeof obj === "object" && typeof obj.reply === "string") {
        const options = Array.isArray(obj.options)
          ? obj.options
              .filter((o: unknown): o is string => typeof o === "string" && o.trim().length > 0)
              .map((o: string) => o.trim())
              .slice(0, 6)
          : [];
        return {
          reply: obj.reply,
          options,
          whatsapp: obj.whatsapp === true,
        };
      }
    } catch {
      // ignore
    }
    return null;
  };

  const wantsWhatsapp = (s: string) =>
    /whatsapp|611\s*431\s*011/i.test(s);

  const direct = tryParse(cleaned);
  if (direct) {
    return {
      ...direct,
      whatsapp: direct.whatsapp || wantsWhatsapp(direct.reply),
    };
  }

  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start >= 0 && end > start) {
    const sliced = tryParse(cleaned.slice(start, end + 1));
    if (sliced) {
      return {
        ...sliced,
        whatsapp: sliced.whatsapp || wantsWhatsapp(sliced.reply),
      };
    }
  }

  return { reply: text, options: fallbackOptions, whatsapp: wantsWhatsapp(text) };
};

type AttemptOpts = { allowImages: boolean; disableThinking: boolean };

const buildBody = (
  messages: AIMessage[],
  locale: Locale,
  stream: boolean,
  opts: AttemptOpts
) => ({
  model,
  temperature: 0.4,
  stream,
  max_tokens: 700,
  messages: [
    { role: "system", content: systemPrompt(locale) },
    ...toOpenAIMessages(messages, opts.allowImages),
  ],
  ...(opts.disableThinking
    ? { chat_template_kwargs: { enable_thinking: false } }
    : {}),
});

const requestCompletion = async (
  messages: AIMessage[],
  locale: Locale,
  stream: boolean
): Promise<Response> => {
  const hasImage = messages.some((m) => m.role === "user" && Boolean(m.image));
  const attempts: AttemptOpts[] = [
    { allowImages: hasImage, disableThinking: true },
    { allowImages: hasImage, disableThinking: false },
  ];
  if (hasImage) {
    attempts.push({ allowImages: false, disableThinking: true });
    attempts.push({ allowImages: false, disableThinking: false });
  }

  let lastErr: Error = new Error("IA sin respuesta");
  for (const opts of attempts) {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(buildBody(messages, locale, stream, opts)),
    });

    if (res.ok) return res;

    const text = await res.text().catch(() => "");
    lastErr = new Error(`IA error ${res.status}: ${text}`);
    if (res.status === 401 || res.status === 403 || res.status === 429) {
      throw lastErr;
    }
  }
  throw lastErr;
};

const pipeProviderStream = (res: Response): ReadableStream<Uint8Array> => {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  return new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (obj: unknown) =>
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`));
      try {
        const reader = res.body!.getReader();
        let buffer = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            const t = line.trim();
            if (!t.startsWith("data:")) continue;
            const payload = t.slice(5).trim();
            if (!payload || payload === "[DONE]") continue;
            try {
              const obj = JSON.parse(payload);
              const delta = obj?.choices?.[0]?.delta?.content;
              if (typeof delta === "string" && delta.length > 0) {
                send({ delta });
              }
            } catch {
              // ignore malformed chunk
            }
          }
        }
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      } catch {
        send({ error: "stream error" });
      } finally {
        controller.close();
      }
    },
  });
};

/**
 * Llama al modelo de IA (no streaming). Lanza error si no hay API_KEY configurada.
 */
export async function chatWithAI(
  messages: AIMessage[],
  locale: Locale
): Promise<AIReply> {
  if (!apiKey) {
    throw new Error("AI_API_KEY no configurada");
  }

  const res = await requestCompletion(messages, locale, false);
  const data = await res.json();
  return parseReply(data?.choices?.[0]?.message?.content ?? "");
}

/**
 * Llama al modelo de IA en streaming. Devuelve un stream SSE con `{delta}` y `[DONE]`.
 */
export async function streamWithAI(
  messages: AIMessage[],
  locale: Locale
): Promise<ReadableStream<Uint8Array>> {
  if (!apiKey) {
    throw new Error("AI_API_KEY no configurada");
  }

  const res = await requestCompletion(messages, locale, true);
  const contentType = res.headers.get("content-type") ?? "";

  if (!res.body || !contentType.includes("text/event-stream")) {
    const data = await res.json().catch(() => null);
    const content = data?.choices?.[0]?.message?.content ?? "";
    const encoder = new TextEncoder();
    return new ReadableStream<Uint8Array>({
      start(controller) {
        if (content) {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ delta: content })}\n\n`)
          );
        }
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      },
    });
  }

  return pipeProviderStream(res);
}

export function isAIConfigured(): boolean {
  return Boolean(apiKey);
}
