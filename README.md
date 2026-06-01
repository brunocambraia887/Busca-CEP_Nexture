# Busca CEP — Acelera RH

Aplicação Next.js (App Router) para consulta de CEP com mapa integrado, utilizando ViaCEP e geocodificação via Nominatim (OpenStreetMap).

## Tecnologias

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- Leaflet + react-leaflet

## Como executar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Estrutura principal

```
app/
  api/cep/[cep]/route.ts   # API interna (ViaCEP + Nominatim)
  page.tsx                 # Página principal (estado + UI)
components/
  MapView.tsx              # Mapa Leaflet (client)
  MapCard.tsx              # Carregamento dinâmico (ssr: false)
```

## API

`GET /api/cep/{cep}` — CEP com 8 dígitos (com ou sem hífen).

Resposta de sucesso:

```json
{
  "cep": "01310-100",
  "logradouro": "Avenida Paulista",
  "bairro": "Bela Vista",
  "cidade": "São Paulo",
  "estado": "SP",
  "ddd": "11",
  "ibge": "3550308",
  "coordenadas": { "lat": -23.57, "lng": -46.65 }
}
```

## Paleta Acelera RH

| Uso        | Cor        |
|------------|------------|
| Estrutura  | `#002855`  |
| Destaques  | `#00A3E0`  |

### Logos

| Arquivo | Uso |
|---------|-----|
| `public/logo-acelera-branco.svg` | Header (fundo azul marinho) |
| `public/logo-acelera.svg` | Footer e fundos claros |

Para usar os PNGs oficiais, salve-os como `public/logo-acelera.png` e `public/logo-acelera-branco.png` e atualize os caminhos em `Header.tsx` e `app/page.tsx`.
