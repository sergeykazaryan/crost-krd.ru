/**
 * Все картинки сайта. В CSS их нет: компоненты берут путь отсюда.
 * Чтобы заменить фото, положите новый файл на тот же путь или поменяйте строку здесь.
 * Снимки с crost.spb.ru временные — их заменят местными фотографиями.
 * asset() подставляет base Vite, чтобы пути работали и с корня, и на GitHub Pages.
 */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

export const media = {
  brand: {
    logo: asset("/images/brand/logo.png"),
    wordmark: asset("/images/brand/wordmark.png"),
  },
  home: {
    skyline: asset("/images/home/skyline.jpg"),
    rhino: asset("/images/home/rhino.jpg"),
    waves: asset("/images/home/waves.png"),
    company: asset("/images/home/company.jpg"),
    school: asset("/images/home/school.png"),
  },
  catalog: {
    banner: asset("/images/catalog/banner.jpeg"),
    badge: asset("/images/catalog/badge.png"),
    marble: asset("/images/catalog/marble.png"),
  },
  contacts: {
    banner: asset("/images/contacts/banner.png"),
  },
  works: {
    fusion: asset("/images/works/fusion.jpg"),
    golden: asset("/images/works/golden.jpeg"),
    classic: asset("/images/works/classic.jpg"),
  },
  certificates: {
    registration: asset("/images/certificates/registration.jpg"),
  },
  products: {
    "izvestkovyy-travertin": asset("/images/products/travertin/cover.png"),
    "akrilovyy-art-beton": asset("/images/products/senator/cover.png"),
    "akrilovyy-mikrotsement": asset("/images/products/senator-fine/cover.png"),
    "izvestkovyy-marmorino": asset("/images/products/marmo/cover.png"),
    "izvestkovaya-venetsianka": asset("/images/products/veneziana-lime/cover.png"),
    "akrilovyy-mokryy-shelk": asset("/images/products/eterna/cover.png"),
    "akrilovaya-zamsha": asset("/images/products/plaster/cover.png"),
    "akrilovyy-pesok": asset("/images/products/relief/cover.png"),
    veneziana: asset("/images/products/veneziana/cover.png"),
    "plaster-fine": asset("/images/products/plaster-fine/cover.png"),
    "relief-fine": asset("/images/products/relief-fine/cover.png"),
    "izvestkovaya-kraska": asset("/images/products/oreol-lime/cover.png"),
    "kvarcevyy-grunt": asset("/images/products/primer-lime/cover.png"),
    "lessiruyushchee-pokrytie": asset("/images/products/glaze/cover.png"),
    "zashchitnyy-vosk": asset("/images/products/wax/cover.png"),
    "zashchitnyy-lak": asset("/images/products/lacquer/cover.png"),
  } as Record<string, string>,
  textures: {
    travertine: asset("/images/gallery/close-1280.webp"),
    marmorino: asset("/images/gallery/marble-1280.webp"),
    venetian: asset("/images/gallery/blush-1280.webp"),
    microcement: asset("/images/gallery/cool-1280.webp"),
    silk: asset("/images/gallery/warm-1280.webp"),
    concrete: asset("/images/gallery/sand-1280.webp"),
    suede: asset("/images/gallery/clay-1280.webp"),
    sand: asset("/images/gallery/linen-1280.webp"),
    limepaint: asset("/images/gallery/stone-1280.webp"),
    glaze: asset("/images/gallery/warm-1280.webp"),
    primer: asset("/images/gallery/stone-1280.webp"),
    wax: asset("/images/gallery/linen-1280.webp"),
    lacquer: asset("/images/gallery/cool-1280.webp"),
  } as Record<string, string>,
};

const productGallery: Record<string, string> = {
  "izvestkovyy-travertin": "close",
  "akrilovyy-art-beton": "sand",
  "akrilovyy-mikrotsement": "cool",
  "izvestkovyy-marmorino": "marble",
  "izvestkovaya-venetsianka": "blush",
  "akrilovyy-mokryy-shelk": "warm",
  "akrilovaya-zamsha": "clay",
  "akrilovyy-pesok": "linen",
  veneziana: "marble",
  "plaster-fine": "cool",
  "relief-fine": "linen",
  "izvestkovaya-kraska": "stone",
  "kvarcevyy-grunt": "stone",
};

/** Имя файла и реальная ширина в пикселях. Дескриптор srcset не врёт, если файл меньше имени. */
const galleryFiles: Record<string, { file: number; px: number }[]> = {
  close: [
    { file: 640, px: 640 },
    { file: 1280, px: 1280 },
    { file: 1920, px: 1680 },
  ],
  interior: [
    { file: 640, px: 640 },
    { file: 1280, px: 1200 },
  ],
  marble: [
    { file: 640, px: 640 },
    { file: 1280, px: 1280 },
    { file: 1920, px: 1680 },
  ],
  stone: [
    { file: 640, px: 640 },
    { file: 1280, px: 1280 },
    { file: 1920, px: 1680 },
  ],
  blush: [{ file: 640, px: 300 }],
  clay: [{ file: 640, px: 300 }],
  linen: [{ file: 640, px: 300 }],
  sand: [{ file: 640, px: 300 }],
  cool: [{ file: 640, px: 300 }],
  warm: [{ file: 640, px: 300 }],
};

export function galleryFrame(id: string): number {
  const sizes = galleryFiles[id] ?? [{ file: 1280, px: 1280 }];
  return Math.max(...sizes.map((item) => item.px));
}

export function gallerySrc(id: string, width = 1280): string {
  const sizes = galleryFiles[id];
  const file = sizes ? (sizes.find((item) => item.file >= width) ?? sizes[sizes.length - 1]).file : width;
  return asset(`/images/gallery/${id}-${file}.webp`);
}

export function gallerySet(id: string): string {
  const sizes = galleryFiles[id] ?? [{ file: 1280, px: 1280 }];
  return sizes.map((item) => `${asset(`/images/gallery/${id}-${item.file}.webp`)} ${item.px}w`).join(", ");
}

export function productImage(slug: string): string {
  return gallerySrc(productGallery[slug] ?? "close");
}

export function productGalleryId(slug: string): string {
  return productGallery[slug] ?? "close";
}
