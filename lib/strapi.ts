import { Proyecto, Mercado, StrapiListResponse } from "./types";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://204.13.237.110:1337";

async function fetchStrapi<T>(path: string): Promise<T> {
  const url = `${STRAPI_URL}/api${path}`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) {
    throw new Error(`Strapi fetch error: ${res.status} ${res.statusText} — ${url}`);
  }
  return res.json() as Promise<T>;
}

export async function getProyectosDestacados(): Promise<Proyecto[]> {
  const data = await fetchStrapi<StrapiListResponse<Proyecto>>(
    "/proyectos?filters[Destacado][$eq]=true&populate=*"
  );
  return data.data;
}

export async function getProyectosByMercado(mercadoSlug: string): Promise<Proyecto[]> {
  const data = await fetchStrapi<StrapiListResponse<Proyecto>>(
    `/proyectos?filters[mercado][slug][$eq]=${encodeURIComponent(mercadoSlug)}&populate=*`
  );
  return data.data;
}

export async function getProyectoBySlug(slug: string): Promise<Proyecto | null> {
  const data = await fetchStrapi<StrapiListResponse<Proyecto>>(
    `/proyectos?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`
  );
  return data.data[0] ?? null;
}

export async function getMercados(): Promise<Mercado[]> {
  const data = await fetchStrapi<StrapiListResponse<Mercado>>(
    "/mercados?populate=*"
  );
  return data.data;
}

export async function getMercadoBySlug(slug: string): Promise<Mercado | null> {
  const data = await fetchStrapi<StrapiListResponse<Mercado>>(
    `/mercados?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`
  );
  return data.data[0] ?? null;
}
