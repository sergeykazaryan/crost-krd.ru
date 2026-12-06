import { asset } from "./media.ts";

/** Каркас цифрового каталога фактур. Поля ready: false — карточка ещё не заполнена. */
export type TextureSlot = {
  id: string;
  name: string;
  image: string;
  productSlug: string;
  finish: string;
  ready: boolean;
};

export const textureSlots: TextureSlot[] = [
  {
    id: "slot-01",
    name: "Фактура 01",
    image: asset("/images/textures/slot-01.png"),
    productSlug: "izvestkovyy-travertin",
    finish: "цвет и финиш не заданы",
    ready: false,
  },
  {
    id: "slot-02",
    name: "Фактура 02",
    image: asset("/images/textures/slot-02.png"),
    productSlug: "akrilovyy-art-beton",
    finish: "цвет и финиш не заданы",
    ready: false,
  },
  {
    id: "slot-03",
    name: "Фактура 03",
    image: asset("/images/textures/slot-03.png"),
    productSlug: "izvestkovyy-marmorino",
    finish: "цвет и финиш не заданы",
    ready: false,
  },
  {
    id: "slot-04",
    name: "Фактура 04",
    image: asset("/images/textures/slot-04.png"),
    productSlug: "izvestkovaya-venetsianka",
    finish: "цвет и финиш не заданы",
    ready: false,
  },
];
