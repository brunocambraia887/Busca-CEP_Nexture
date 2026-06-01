"use client";

import { useEffect } from "react";
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { CepCoordenadas } from "@/types/cep";

interface MapViewProps {
  coordenadas: CepCoordenadas;
  label: string;
}

function MapRecenter({ coordenadas }: { coordenadas: CepCoordenadas }) {
  const map = useMap();

  useEffect(() => {
    map.setView([coordenadas.lat, coordenadas.lng], 16, { animate: true });
  }, [map, coordenadas.lat, coordenadas.lng]);

  return null;
}

export function MapView({ coordenadas, label }: MapViewProps) {
  useEffect(() => {
    delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })
      ._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
      iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
      shadowUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    });
  }, []);

  return (
    <MapContainer
      center={[coordenadas.lat, coordenadas.lng]}
      zoom={16}
      scrollWheelZoom
      className="z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapRecenter coordenadas={coordenadas} />
      <Marker position={[coordenadas.lat, coordenadas.lng]} title={label} />
    </MapContainer>
  );
}
