import { NextResponse } from "next/server";
import { chatWithAI, streamWithAI, isAIConfigured } from "@/lib/ai";
import { type Locale } from "@/lib/content";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { messages, locale = "es", stream = false } = body as {
      messages: { role: string; content: string; image?: string }[];
      locale?: Locale;
      stream?: boolean;
    };

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "messages requeridos" },
        { status: 400 }
      );
    }

    if (!isAIConfigured()) {
      return NextResponse.json(
        { error: "Servicio de IA no configurado. Define AI_API_KEY y AI_BASE_URL." },
        { status: 503 }
      );
    }

    const formatted = messages.map((m) =>
      m.role === "user"
        ? {
            role: "user" as const,
            content: m.content,
            ...(m.image ? { image: m.image } : {}),
          }
        : {
            role: m.role as "system" | "assistant",
            content: m.content,
          }
    );

    if (stream) {
      const sse = await streamWithAI(formatted, locale);
      return new Response(sse, {
        headers: {
          "Content-Type": "text/event-stream; charset=utf-8",
          "Cache-Control": "no-cache, no-transform",
          "X-Accel-Buffering": "no",
        },
      });
    }

    const { reply, options, whatsapp } = await chatWithAI(formatted, locale);

    return NextResponse.json({ reply, options, whatsapp });
  } catch (err: any) {
    return NextResponse.json(
      {
        error: err?.message ?? "Error interno",
        stack: err?.stack,
      },
      { status: 500 }
    );
  }
}
