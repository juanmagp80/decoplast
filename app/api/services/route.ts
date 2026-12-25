import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "public", "data");
const SERVICES_FILE = path.join(DATA_DIR, "services.json");

function readServices() {
  try {
    const data = fs.readFileSync(SERVICES_FILE, "utf8");
    return JSON.parse(data);
  } catch {
    return null;
  }
}

function writeServices(data: any) {
  try {
    fs.writeFileSync(SERVICES_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch {
    return false;
  }
}

export async function GET() {
  const data = readServices();
  if (!data) {
    return NextResponse.json(
      { error: "Configuración de servicios no encontrada" },
      { status: 404 }
    );
  }
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { password, data: updates } = body || {};
  const CORRECT_PASSWORD = "admin123";
  if (password !== CORRECT_PASSWORD) {
    return NextResponse.json({ error: "Contraseña incorrecta" }, { status: 403 });
  }
  const current = readServices();
  if (!current) {
    return NextResponse.json({ error: "Configuración base no disponible" }, { status: 500 });
  }
  const updated = { ...current, ...updates };
  const ok = writeServices(updated);
  if (!ok) {
    return NextResponse.json({ error: "Error al escribir archivo" }, { status: 500 });
  }
  return NextResponse.json({ success: true, data: updated });
}