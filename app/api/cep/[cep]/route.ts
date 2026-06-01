import { NextResponse } from "next/server";
import { isValidCep, sanitizeCep } from "@/lib/cep";
import { geocodeAddress } from "@/lib/nominatim";
import type { CepResponse, ViaCepRaw } from "@/types/cep";

const VIACEP_URL = "https://viacep.com.br/ws";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ cep: string }> }
) {
  const { cep: cepParam } = await context.params;
  const cep = sanitizeCep(cepParam);

  if (!isValidCep(cep)) {
    return NextResponse.json(
      { error: "CEP inválido. Informe 8 dígitos numéricos." },
      { status: 400 }
    );
  }

  let viaCepData: ViaCepRaw;

  try {
    const response = await fetch(`${VIACEP_URL}/${cep}/json/`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Não foi possível consultar o CEP no momento." },
        { status: 502 }
      );
    }

    viaCepData = (await response.json()) as ViaCepRaw;
  } catch {
    return NextResponse.json(
      { error: "Falha na comunicação com o serviço de CEP." },
      { status: 502 }
    );
  }

  if (viaCepData.erro) {
    return NextResponse.json(
      { error: "CEP não encontrado." },
      { status: 404 }
    );
  }

  const coordenadas = await geocodeAddress(
    cep,
    viaCepData.logradouro,
    viaCepData.bairro,
    viaCepData.localidade,
    viaCepData.uf
  );

  const payload: CepResponse = {
    cep: viaCepData.cep,
    logradouro: viaCepData.logradouro,
    complemento: viaCepData.complemento,
    bairro: viaCepData.bairro,
    cidade: viaCepData.localidade,
    estado: viaCepData.uf,
    ddd: viaCepData.ddd,
    ibge: viaCepData.ibge,
    coordenadas,
  };

  return NextResponse.json(payload);
}
