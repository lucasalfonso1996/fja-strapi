export interface StrapiImageFormat {
  url: string;
  width: number;
  height: number;
  name?: string;
  size?: number;
  mime?: string;
}

export interface StrapiMedia {
  id: number;
  url: string;
  alternativeText: string | null;
  width: number;
  height: number;
  name?: string;
  formats?: {
    large?: StrapiImageFormat;
    medium?: StrapiImageFormat;
    small?: StrapiImageFormat;
    thumbnail?: StrapiImageFormat;
  };
}

export interface RichTextNode {
  type: string;
  children?: RichTextNode[];
  text?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  url?: string;
  level?: number;
  format?: string;
  indentLevel?: number;
}

export interface Mercado {
  id: number;
  documentId: string;
  Nombre: string;
  slug: string;
  descripcion?: RichTextNode[];
}

export interface Proyecto {
  id: number;
  documentId: string;
  Titulo: string;
  Cliente: string;
  Descripcion: RichTextNode[];
  Destacado: boolean;
  slug: string;
  Portada: StrapiMedia | null;
  Galeria: StrapiMedia[];
  mercado: Mercado | null;
}

export interface StrapiListResponse<T> {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}
