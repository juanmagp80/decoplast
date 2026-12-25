import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "public", "data");

function readJson(name: string) {
  try {
    return JSON.parse(fs.readFileSync(path.join(DATA_DIR, `${name}.json`), "utf8"));
  } catch {
    return null;
  }
}

export async function GET() {
  return NextResponse.json({
    settings: readJson("settings"),
    hero: readJson("hero"),
    services: readJson("services"),
    faq: readJson("faq"),
    works: readJson("works"),
  });
}

export const dynamic = "force-dynamic";
