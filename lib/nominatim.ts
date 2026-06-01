import type { NominatimResult } from "@/types/cep";

const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";
const USER_AGENT = "AceleraRH-CEPApp/1.0";

const RATE_LIMIT_MS = 1100;

export interface GeoCoords {
  lat: number;
  lng: number;
}

function formatCepHyphen(cepDigits: string): string {
  return `${cepDigits.slice(0, 5)}-${cepDigits.slice(5)}`;
}

function parseCoords(results: NominatimResult[]): GeoCoords | null {
  if (!results.length) return null;
  const lat = parseFloat(results[0].lat);
  const lng = parseFloat(results[0].lon);
  if (Number.isNaN(lat) || Number.isNaN(lng)) return null;
  return { lat, lng };
}

function matchesCityState(
  result: NominatimResult,
  cidade: string,
  estado: string
): boolean {
  const display = (result.display_name ?? "").toLowerCase();
  const city = cidade.toLowerCase();
  const state = estado.toLowerCase();
  return display.includes(city) && display.includes(state);
}

async function delay(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

async function searchNominatim(
  params: URLSearchParams,
  validate?: { cidade: string; estado: string }
): Promise<GeoCoords | null> {
  params.set("format", "json");
  if (!params.has("limit")) params.set("limit", "1");

  try {
    const response = await fetch(`${NOMINATIM_URL}?${params}`, {
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) return null;

    const results = (await response.json()) as NominatimResult[];
    if (!results.length) return null;

    if (validate && !matchesCityState(results[0], validate.cidade, validate.estado)) {
      return null;
    }

    return parseCoords(results);
  } catch {
    return null;
  }
}

export async function geocodeAddress(
  cepDigits: string,
  logradouro: string,
  bairro: string,
  cidade: string,
  estado: string
): Promise<GeoCoords | null> {
  const validate = { cidade, estado };
  const cepHyphen = formatCepHyphen(cepDigits);

  const attempts: URLSearchParams[] = [
    // 1) CEP (postalcode estruturado)
    new URLSearchParams({
      postalcode: cepHyphen,
      country: "Brazil",
    }),
    // 2) CEP com contexto da cidade (evita CEP em outro município)
    new URLSearchParams({
      q: `${cepHyphen}, ${cidade}, ${estado}, Brasil`,
      countrycodes: "br",
    }),
    // 3) Endereço completo ViaCEP
    new URLSearchParams({
      q: [logradouro, bairro, cidade, estado, "Brasil"].filter(Boolean).join(", "),
      countrycodes: "br",
    }),
    // 4) Sem bairro (Nominatim costuma falhar com bairros longos/ambíguos)
    new URLSearchParams({
      q: [logradouro, cidade, estado, "Brasil"].filter(Boolean).join(", "),
      countrycodes: "br",
    }),
    // 5) Busca estruturada (mais precisa para logradouros brasileiros)
    new URLSearchParams({
      street: logradouro,
      city: cidade,
      state: estado,
      country: "Brazil",
      postalcode: cepHyphen,
    }),
    // 6) Cidade + UF (último recurso — centro aproximado)
    new URLSearchParams({
      q: `${cidade}, ${estado}, Brasil`,
      countrycodes: "br",
    }),
  ];

  for (let i = 0; i < attempts.length; i++) {
    if (i > 0) await delay(RATE_LIMIT_MS);

    const mustValidate = i <= 1;
    const coords = await searchNominatim(
      attempts[i],
      mustValidate ? validate : undefined
    );
    if (coords) return coords;
  }

  return null;
}
