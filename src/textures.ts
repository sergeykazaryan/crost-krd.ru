import { asset } from "./media.ts";

export type TextureSlot = {
  id: string;
  name: string;
  image: string;
  lights: string[];
  productSlug: string;
  finish: string;
  effect: "камень" | "мрамор" | "бетон" | "рельеф";
  rooms: string[];
  base: string;
  coverage: string;
  difficulty: string;
  ready: boolean;
};

function slot(
  id: string,
  name: string,
  file: string,
  productSlug: string,
  effect: TextureSlot["effect"],
  rooms: string[],
): TextureSlot {
  const image = asset(`/images/textures/${file}`);
  return {
    id,
    name,
    image,
    lights: [image, image],
    productSlug,
    finish: "цвет и финиш не заданы",
    effect,
    rooms,
    base: "известь",
    coverage: "уточняется",
    difficulty: "уточняется",
    ready: false,
  };
}

export const textureSlots: TextureSlot[] = [
  slot("slot-01", "Фактура 01", "slot-01.png", "izvestkovyy-travertin", "камень", ["гостиная", "фасад"]),
  slot("slot-02", "Фактура 02", "slot-02.png", "akrilovyy-art-beton", "бетон", ["гостиная", "кухня"]),
  slot("slot-03", "Фактура 03", "slot-03.png", "izvestkovyy-marmorino", "мрамор", ["спальня", "ванная"]),
  slot("slot-04", "Фактура 04", "slot-04.png", "izvestkovaya-venetsianka", "мрамор", ["гостиная", "детская"]),
];
