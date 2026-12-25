import { NextResponse } from "next/server";
import { chatWithAI, isAIConfigured } from "@/lib/ai";
import { type Locale } from "@/lib/content";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { messages, locale = "es" } = body as {
      messages: { role: string; content: string }[];
      locale?: Locale;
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

    const formatted = messages.map((m) => ({
      role: m.role as "system" | "user" | "assistant",
      content: m.content,
    }));

    const reply = await chatWithAI(formatted, locale);

    return NextResponse.json({ reply });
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
