"use client";

import Image from "next/image";
import { useState } from "react";
import { Header } from "@/components/Header";
import { SearchPanel } from "@/components/SearchPanel";
import { AddressCard } from "@/components/AddressCard";
import { MapCard } from "@/components/MapCard";
import { formatCepInput, isValidCep, sanitizeCep } from "@/lib/cep";
import type { CepResponse } from "@/types/cep";

export default function HomePage() {
  const [cep, setCep] = useState("");
  const [address, setAddress] = useState<CepResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCepChange = (value: string) => {
    setCep(formatCepInput(value));
    setError(null);
  };

  const handleClear = () => {
    setCep("");
    setAddress(null);
    setError(null);
    setLoading(false);
  };

  const handleSearch = async () => {
    const digits = sanitizeCep(cep);

    if (!isValidCep(digits)) {
      setError("Informe um CEP válido com 8 dígitos.");
      setAddress(null);
      return;
    }

    setLoading(true);
    setError(null);
    setAddress(null);

    try {
      const response = await fetch(`/api/cep/${digits}`);
      const body = await response.json();

      if (!response.ok) {
        setError(body.error ?? "Erro ao buscar o CEP.");
        return;
      }

      setAddress(body as CepResponse);
    } catch {
      setError("Não foi possível conectar ao servidor. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const mapLabel = address
    ? `${address.logradouro}, ${address.bairro} — ${address.cidade}/${address.estado}`
    : "";

  return (
    <div className="flex min-h-screen flex-col bg-acelera-light">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <SearchPanel
          cep={cep}
          loading={loading}
          onCepChange={handleCepChange}
          onSearch={handleSearch}
          onClear={handleClear}
        />

        {error && (
          <div
            role="alert"
            className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          >
            {error}
          </div>
        )}

        {loading && !address && (
          <p className="mt-6 text-center text-sm font-medium text-acelera-navy/70">
            Carregando...
          </p>
        )}

        {address && (
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <AddressCard data={address} />
            <MapCard coordenadas={address.coordenadas} label={mapLabel} />
          </div>
        )}

        {!loading && !address && !error && (
          <p className="mt-8 text-center text-sm text-acelera-navy/50">
            Informe um CEP e clique em{" "}
            <span className="font-semibold text-acelera-cyan">Buscar</span> para
            ver o endereço e a localização no mapa.
          </p>
        )}
      </main>

      <footer className="mt-auto border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-3 px-4">
          <Image
            src="/logo-acelera.png"
            alt="acelera rh"
            width={180}
            height={36}
            className="h-8 w-auto"
          />
          <p className="text-center text-xs text-slate-500">
            © {new Date().getFullYear()} Acelera RH — Busca CEP
          </p>
        </div>
      </footer>
    </div>
  );
}
