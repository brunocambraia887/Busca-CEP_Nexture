export interface CepCoordenadas {
  lat: number;
  lng: number;
}

export interface CepResponse {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  cidade: string;
  estado: string;
  ddd: string;
  ibge: string;
  coordenadas: CepCoordenadas | null;
}

export interface ViaCepRaw {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  ibge: string;
  gia: string;
  ddd: string;
  siafi: string;
  erro?: boolean;
}

export interface NominatimResult {
  lat: string;
  lon: string;
  display_name: string;
}
