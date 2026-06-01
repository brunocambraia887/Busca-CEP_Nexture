"use client";

import dynamic from "next/dynamic";
import type { CepCoordenadas } from "@/types/cep";

const MapView = dynamic(
  () => import("@/components/MapView").then((mod) => mod.MapView),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[320px] items-center justify-center rounded-xl bg-slate-100 text-sm text-slate-500">
        Carregando mapa...
      </div>
    ),
  }
);

interface MapCardProps {
  coordenadas: CepCoordenadas | null;
  label: string;
}

export function MapCard({ coordenadas, label }: MapCardProps) {
  return (
    <article className="flex h-full min-h-[380px] flex-col rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-200/80">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-acelera-navy">
        <span className="inline-block h-2 w-2 rounded-full bg-acelera-cyan" />
        Localização no mapa
      </h2>

      <div className="flex-1 overflow-hidden rounded-xl border border-slate-200">
        {coordenadas ? (
          <MapView coordenadas={coordenadas} label={label} />
        ) : (
          <div className="flex h-full min-h-[320px] items-center justify-center bg-slate-50 p-6 text-center text-sm text-slate-500">
            Coordenadas não disponíveis para este endereço. Os dados textuais
            foram retornados normalmente.
          </div>
        )}
      </div>
    </article>
  );
}
