import { StrapiMedia, StrapiImageFormat } from "./types";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://204.13.237.110:1337";

export function getStrapiMedia(url: string | null | undefined): string {
  if (!url) return "/placeholder.jpg";
  if (url.startsWith("http")) return url;
  return `${STRAPI_URL}${url}`;
}

export function getImageFormat(
  media: StrapiMedia,
  format: "large" | "medium" | "small" | "thumbnail" = "medium"
): { url: string; width: number; height: number } {
  const fmt: StrapiImageFormat | undefined = media.formats?.[format];
  if (fmt) {
    return {
      url: getStrapiMedia(fmt.url),
      width: fmt.width,
      height: fmt.height,
    };
  }
  return {
    url: getStrapiMedia(media.url),
    width: media.width,
    height: media.height,
  };
}
