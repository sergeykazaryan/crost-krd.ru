import { productBySlug } from "../../data.ts";
import { fromPricePerSqm, rub } from "../../logic.ts";
import { asset } from "../../media.ts";

export const pic = {
  lime: asset("/images/v/lime-wall.webp"),
  sunset: asset("/images/v/lime-sunset.webp"),
  window: asset("/images/v/lime-window.webp"),
  bath: asset("/images/v/tadelakt.webp"),
  process: asset("/images/v/tadelakt-lime.webp"),
  stone: asset("/images/v/travertine.webp"),
  tile: asset("/images/v/travertine-tile.webp"),
  grey: asset("/images/v/travertine-grey.webp"),
  relief: asset("/images/v/relief.webp"),
  close: asset("/images/v/closeup.webp"),
};

export function approx(slug: string): string {
  const product = productBySlug(slug);
  if (!product) return "примерно, уточняется";
  return `примерно от ${rub(fromPricePerSqm(product))} / м²`;
}

export const finishes = [
  {
    id: "veneziana",
    name: "Гладкий камень",
    product: "Veneziana Lime",
    slug: "izvestkovaya-venetsianka",
    image: pic.close,
    line: "Полированная известь. Свет скользит по стене и не садится пятном.",
    where: "Гостиная, спальня, кабинет.",
  },
  {
    id: "marmo",
    name: "Жила",
    product: "Marmo",
    slug: "izvestkovyy-marmorino",
    image: pic.tile,
    line: "Рисунок мрамора в минеральной массе, без плёнки сверху.",
    where: "Холл, спальня, стена за кроватью.",
  },
  {
    id: "travertin",
    name: "Тёплый камень",
    product: "Travertin",
    slug: "izvestkovyy-travertin",
    image: pic.stone,
    line: "Пористый камень в боковом свете. След кельмы остаётся видимым.",
    where: "Гостиная, ресторан, холл.",
  },
] as const;

export const projects = [
  {
    id: "dom-na-holme",
    name: "Дом на холме",
    place: "Краснодарский край",
    kind: "Жильё",
    architect: "уточняется",
    area: "уточняется",
    effect: "Travertin",
    effectId: "travertin",
    image: pic.sunset,
    image2: pic.lime,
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
    image: pic.window,
    image2: pic.bath,
    text: "Стена, которую смотрят при дневном свете. Место рядом с шоурумом. Имена авторов проекта — уточняется.",
  },
] as const;
