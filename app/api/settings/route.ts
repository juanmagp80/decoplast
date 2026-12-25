import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "public", "data");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");

function readSettings() {
  try {
    const data = fs.readFileSync(SETTINGS_FILE, "utf8");
    return JSON.parse(data);
  } catch {
    return null;
  }
}

function writeSettings(data: any) {
  try {
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch {
    return false;
  }
}

// GET – devolver la configuración actual
export async function GET() {
  const data = readSettings();
  if (!data) {
    return NextResponse.json(
      { error: "Configuración no encontrada" },
      { status: 404 }
    );
  }
  return NextResponse.json(data);
}

// POST – actualizar la configuración (contraseña esperada en body.password)
export async function POST(request: Request) {
  const body = await request.json();
  const { password, data: updates } = body || {};
  // Simple password check – cambia si quieres
  const CORRECT_PASSWORD = "admin123";
  if (password !== CORRECT_PASSWORD) {
    return NextResponse.json({ error: "Contraseña incorrecta" }, { status: 403 });
  }
  const current = readSettings();
  if (!current) {
    return NextResponse.json({ error: "Configuración base no disponible" }, { status: 500 });
  }
  const updated = { ...current, ...updates };
  const ok = writeSettings(updated);
  if (!ok) {
    return NextResponse.json({ error: "Error al escribir archivo" }, { status: 500 });
  }
  return NextResponse.json({ success: true, data: updated });
}