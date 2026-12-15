import { productBySlug } from "../../data.ts";
import { fromPricePerSqm, rub } from "../../logic.ts";
import { asset } from "../../media.ts";

/** Светлая спокойная известь. Только маршрут /cw/. */
export const cwPic = {
  living: asset("/images/cw/living.webp"),
  bedroom: asset("/images/cw/bedroom.webp"),
  windows: asset("/images/cw/windows.webp"),
  skylight: asset("/images/cw/skylight.webp"),
  planes: asset("/images/cw/planes.webp"),
  geometry: asset("/images/cw/geometry.webp"),
  corner: asset("/images/cw/corner.webp"),
  relief: asset("/images/cw/relief.webp"),
  close: asset("/images/cw/close.webp"),
  studio: asset("/images/cw/studio.webp"),
  hands: asset("/images/cw/hands.webp"),
  daylight: asset("/images/cw/daylight.webp"),
  texSmooth: asset("/images/cw/tex-smooth.webp"),
  texVein: asset("/images/cw/tex-vein.webp"),
  texMineral: asset("/images/cw/tex-mineral.webp"),
};

/** Тёплая глина и мягкий известняк. Только маршрут /mb/. */
export const mbPic = {
  corridor: asset("/images/mb/corridor.webp"),
  living: asset("/images/mb/living.webp"),
  wall: asset("/images/mb/wall.webp"),
  archlight: asset("/images/mb/archlight.webp"),
  arch: asset("/images/mb/arch.webp"),
  stairs: asset("/images/mb/stairs.webp"),
  limestone: asset("/images/mb/limestone.webp"),
  bedroom: asset("/images/mb/bedroom.webp"),
  corner: asset("/images/mb/corner.webp"),
  chair: asset("/images/mb/chair.webp"),
  headboard: asset("/images/mb/headboard.webp"),
  texGreige: asset("/images/mb/tex-greige.webp"),
  texClay: asset("/images/mb/tex-clay.webp"),
  texEarth: asset("/images/mb/tex-earth.webp"),
};

export function approx(slug: string): string {
  const product = productBySlug(slug);
  if (!product) return "примерно, уточняется";
  return `примерно от ${rub(fromPricePerSqm(product))} / м²`;
}

const finishText = [
  {
    id: "veneziana",
    name: "Гладкий камень",
    product: "Veneziana Lime",
    slug: "izvestkovaya-venetsianka",
    line: "Полированная известь. Свет скользит по стене и не садится пятном.",
    where: "Гостиная, спальня, кабинет.",
  },
  {
    id: "marmo",
    name: "Жила",
    product: "Marmo",
    slug: "izvestkovyy-marmorino",
    line: "Рисунок мрамора в минеральной массе, без плёнки сверху.",
    where: "Холл, спальня, стена за кроватью.",
  },
  {
    id: "travertin",
    name: "Тёплый камень",
    product: "Travertin",
    slug: "izvestkovyy-travertin",
    line: "Пористый минеральный слой в боковом свете. След кельмы остаётся видимым.",
    where: "Гостиная, ресторан, холл.",
  },
] as const;

function bindFinishes(images: { veneziana: string; marmo: string; travertin: string }) {
  return finishText.map((item) => ({ ...item, image: images[item.id] }));
}

export const cwFinishes = bindFinishes({
  veneziana: cwPic.corner,
  marmo: cwPic.relief,
  travertin: cwPic.close,
});

export const mbFinishes = bindFinishes({
  veneziana: mbPic.wall,
  marmo: mbPic.arch,
  travertin: mbPic.limestone,
});

const projectText = [
  {
    id: "dom-na-holme",
    name: "Дом на холме",
    place: "Краснодарский край",
    kind: "Жильё",
    architect: "уточняется",
    area: "уточняется",
    effect: "Travertin",
    effectId: "travertin",
    text: "Одна известковая стена держит комнату. Съёмка объекта ещё не передана: кадр показывает характер слоя, не фасад дома.",
  },
  {
    id: "zala-na-suzdalskoy",
    name: "Зал на Суздальской",
    place: "Краснодар",
    kind: "Общественный интерьер",
    architect: "уточняется",
    area: "уточняется",
    effect: "Marmo",
    effectId: "marmo",
    text: "Стена, которую смотрят при дневном свете. Место рядом с шоурумом. Имена авторов проекта — уточняется.",
  },
] as const;

function bindProjects(images: { dom: [string, string]; zala: [string, string] }) {
  return projectText.map((item) => {
    const pair = item.id === "dom-na-holme" ? images.dom : images.zala;
    return { ...item, image: pair[0], image2: pair[1] };
  });
}

export const cwProjects = bindProjects({
  dom: [cwPic.living, cwPic.bedroom],
  zala: [cwPic.windows, cwPic.skylight],
});

export const mbProjects = bindProjects({
  dom: [mbPic.archlight, mbPic.stairs],
  zala: [mbPic.bedroom, mbPic.headboard],
});
