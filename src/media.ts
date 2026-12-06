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
    travertine: asset("/images/products/travertin/cover.png"),
    marmorino: asset("/images/products/marmo/cover.png"),
    venetian: asset("/images/products/veneziana-lime/cover.png"),
    microcement: asset("/images/products/senator-fine/cover.png"),
    silk: asset("/images/products/eterna/cover.png"),
    concrete: asset("/images/products/senator/cover.png"),
    suede: asset("/images/products/plaster/cover.png"),
    sand: asset("/images/products/relief/cover.png"),
    limepaint: asset("/images/products/oreol-lime/cover.png"),
    glaze: asset("/images/products/glaze/cover.png"),
    primer: asset("/images/products/primer-lime/cover.png"),
    wax: asset("/images/products/wax/cover.png"),
    lacquer: asset("/images/products/lacquer/cover.png"),
  } as Record<string, string>,
};

export function productImage(slug: string): string {
  return media.products[slug] ?? media.catalog.marble;
}
