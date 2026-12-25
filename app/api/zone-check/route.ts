import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// Rangos de código postal reales de Málaga capital y provincia
// Fuente aproximada de correos.es / INE
const MALAGA_RANGES: [number, number][] = [
  [29001, 29019], // Málaga capital
  [29004, 29010], // Málaga capital (ampliado)
  [29010, 29018], // Málaga capital
  [29600, 29604], // Marbella
  [29604, 29608], // Marbella
  [29608, 29612], // Marbella
  [29612, 29616], // Marbella
  [29616, 29620], // Marbella
  [29620, 29624], // Marbella
  [29630, 29640], // Benalmádena / Fuengirola
  [29640, 29650], // Fuengirola
  [29650, 29660], // Mijas / Alhaurín
  [29660, 29670], // Alhaurín de la Torre
  [29670, 29680], // Torremolinos
  [29680, 29690], // Torremolinos
  [29700, 29710], // Vélez-Málaga
  [29710, 29720], // Vélez-Málaga
  [29730, 29740], // Nerja
  [29740, 29750], // Nerja
  [29750, 29760], // Rincón de la Victoria
  [29760, 29770], // Rincón de la Victoria
  [29100, 29110], // Churriana / Aeropuerto
  [29110, 29120], // Churriana
  [29130, 29140], // Alhaurín el Grande
  [29140, 29150], // Coín
  [29150, 29160], // Álora
  [29170, 29180], // Antequera
  [29190, 29200], // Ronda
  [29200, 29210], // Ronda
  [29220, 29230], // Campillos
  [29240, 29250], // Teba
  [29260, 29270], // Ardales
  [29280, 29290], // Almogía
  [29300, 29310], // Cártama
  [29310, 29320], // Pizarra
  [29330, 29340], // Álora
  [29350, 29360], // Casares
  [29370, 29380], // Estepona
  [29670, 29680], // Torremolinos (duplicado controlado)
  [29690, 29700], // Benalmádena
];

function isMalagaProvince(cp: number): boolean {
  return MALAGA_RANGES.some(([lo, hi]) => cp >= lo && cp <= hi);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { cp?: string };
    const cp = String(body.cp ?? "").replace(/\D/g, "");

    if (!cp || cp.length !== 5) {
      return NextResponse.json(
        { ok: false, error: "Código postal inválido. Debe tener 5 dígitos." },
        { status: 400 },
      );
    }

    const num = Number(cp);
    const covered = isMalagaProvince(num);

    // Simulación de latencia de red real para que se sienta como una llamada real
    await new Promise((r) => setTimeout(r, 600));

    return NextResponse.json({
      ok: true,
      cp,
      covered,
      province: "Málaga",
      city: covered ? "Málaga y provincia" : "Fuera de cobertura",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Error al comprobar la zona." },
      { status: 500 },
    );
  }
}