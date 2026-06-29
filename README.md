# FJA — Frontend Next.js

Frontend del sitio corporativo de FJA Ingeniería y Arquitectura, construido con Next.js 14 App Router consumiendo un backend Strapi 5.

## Requisitos

- Node.js 18+
- npm 9+

## Variables de entorno

Copiá `.env.example` a `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Descripción |
|---|---|
| `NEXT_PUBLIC_STRAPI_URL` | URL base del backend Strapi (`http://204.13.237.110:1337`) |

## Desarrollo local

```bash
npm install
npm run dev
```

La app queda disponible en `http://localhost:3000`.

## Rutas

| Ruta | Vista |
|---|---|
| `/` | Home: hero, stats, proyectos destacados, contacto |
| `/[mercado]` | Grilla de proyectos por mercado (ej. `/industria`) |
| `/proyecto/[slug]` | Detalle de proyecto con descripción rica y galería |

## Stack

- **Next.js 14** — App Router, Server Components
- **TypeScript** — tipado completo
- **Tailwind CSS** — estilos utility-first
- **@strapi/blocks-react-renderer** — Rich Text de Strapi 5
