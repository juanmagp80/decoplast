import { bi, type Bi, type Service, services } from "./content";

export type SpaceId = "vivienda" | "oficina" | "nave" | "obra";
export type NeedId =
  | "ruido"
  | "termico"
  | "humedad"
  | "distribucion"
  | "techo"
  | "acabado";

interface Rule {
  systems: string[];
  thickness: number;
  lead: Bi;
  price: [number, number];
}

const rules: Record<NeedId, Rule> = {
  ruido: {
    systems: ["insonorizacion", "tabiqueria", "techos"],
    thickness: 95,
    lead: bi("3–5 días", "3–5 days"),
    price: [45, 85],
  },
  termico: {
    systems: ["trasdosados", "insonorizacion", "techos"],
    thickness: 90,
    lead: bi("2–4 días", "2–4 days"),
    price: [28, 42],
  },
  humedad: {
    systems: ["trasdosados", "enlucido", "techos"],
    thickness: 45,
    lead: bi("3–6 días", "3–6 days"),
    price: [30, 50],
  },
  distribucion: {
    systems: ["tabiqueria", "autoportante", "techos"],
    thickness: 125,
    lead: bi("2–4 días", "2–4 days"),
    price: [25, 35],
  },
  techo: {
    systems: ["registrables", "techos", "insonorizacion"],
    thickness: 300,
    lead: bi("2–3 días", "2–3 days"),
    price: [28, 38],
  },
  acabado: {
    systems: ["enlucido", "techos", "trasdosados"],
    thickness: 20,
    lead: bi("1–3 días", "1–3 days"),
    price: [12, 22],
  },
};

const byId = (id: string): Service | undefined =>
  services.find((s) => s.id === id);

export function solve(space: SpaceId, need: NeedId) {
  const rule = rules[need];
  let ids = [...rule.systems];
  let thickness = rule.thickness;
  let price = rule.price;

  if (space === "nave" && need === "distribucion") {
    ids = ["autoportante", "tabiqueria", "techos"];
    thickness = 180;
    price = [45, 70];
  }
  if (space === "nave" && need === "techo") {
    ids = ["registrables", "techos", "autoportante"];
    thickness = 320;
    price = [30, 45];
  }
  if (space === "vivienda" && need === "termico") {
    ids = ["trasdosados", "techos", "insonorizacion"];
  }

  return {
    systems: ids.map(byId).filter((s): s is Service => Boolean(s)),
    thickness,
    lead: rule.lead,
    price,
  };
}
