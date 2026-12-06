export type CategoryId = "lime" | "acrylic" | "paint" | "ground";

export type ZoneId = "interior" | "wet" | "facade";

export type TextureId =
  | "travertine"
  | "marmorino"
  | "venetian"
  | "microcement"
  | "silk"
  | "concrete"
  | "suede"
  | "sand"
  | "limepaint"
  | "glaze"
  | "primer"
  | "wax"
  | "lacquer";

export type Role = "decor" | "primer" | "protection";

export type Swatch = {
  id: string;
  name: string;
  hex: string;
};

export type Pack = {
  kg: number;
  price: number;
  sku: string;
};

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  texture: TextureId;
  effectSlug: string | null;
  effectLine: string;
  zones: ZoneId[];
  limit: string;
  inStock: boolean;
  packs: Pack[];
  /** Демонстрационный расход, кг/м². Не паспорт Crost. */
  consumption: number;
  role: Role;
  primerSlug: string | null;
  protectionSlug: string | null;
  fraction: string | null;
  layers: string | null;
  drying: string | null;
  composition: string | null;
  fireClass: string | null;
  application: string[];
  palette: Swatch[];
  summary: string;
};

export type Effect = {
  slug: string;
  name: string;
  texture: TextureId;
  summary: string;
  productSlug: string;
  also: string[];
};

export type Project = {
  slug: string;
  title: string;
  room: string;
  city: string;
  year: string;
  materialSlug: string;
  summary: string;
};

export type Salon = {
  id: string;
  city: string;
  name: string;
  address: string;
  phone: string;
  pickup: string;
};

export type Article = {
  slug: string;
  section: string;
  title: string;
  lead: string;
  steps: string[];
  related: string[];
};

export type Certificate = {
  id: string;
  type: string;
  title: string;
  text: string;
  linked: boolean;
};

export type OrderType =
  | "purchase"
  | "sample"
  | "tint"
  | "system"
  | "invoice"
  | "masterclass"
  | "dealer"
  | "contact"
  | "visit"
  | "project";

export type CartLine = {
  slug: string;
  packKg: number;
  qty: number;
};

export type CalcMemory = {
  slug: string;
  areaLabel: string;
  packKg: number;
  qty: number;
};

export type OrderLine = {
  name: string;
  meta: string;
  qty: number;
  unitPrice: number | null;
};

export type SavedOrder = {
  id: string;
  type: OrderType;
  createdAt: string;
  person: string;
  phone: string;
  city: string;
  comment: string;
  delivery: "" | "pickup" | "ship";
  salonId: string;
  company: string;
  requisites: string;
  payment: "" | "invoice" | "on-receipt";
  topic: string;
  lines: OrderLine[];
  areaNote: string;
};

export type AreaMode = "area" | "wall";

export type AreaInput = {
  mode: AreaMode;
  area: number;
  width: number;
  height: number;
  openings: number;
  openingWidth: number;
  openingHeight: number;
  reserve: boolean;
};
