import { DEMO_SAMPLE_PRICE, effectBySlug, productBySlug } from "./data.ts";
import type { AreaInput, CartLine, OrderLine, Pack, Product } from "./types.ts";

export function rub(value: number): string {
  return `${new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(Math.round(value))} ₽`;
}

export function num(value: number, digits = 1): string {
  return new Intl.NumberFormat("ru-RU", {
    maximumFractionDigits: digits,
    minimumFractionDigits: 0,
  }).format(value);
}

export function packPricePerSqm(product: Product, pack: Pack): number {
  return (pack.price / pack.kg) * product.consumption;
}

export function fromPricePerSqm(product: Product): number {
  return Math.min(...product.packs.map((pack) => packPricePerSqm(product, pack)));
}

export function findPack(product: Product, kg: number): Pack | undefined {
  return product.packs.find((pack) => pack.kg === kg);
}

export function wallArea(input: AreaInput): {
  gross: number;
  openingArea: number;
  net: number;
  billable: number;
  error: string;
} {
  const gross = input.mode === "area" ? input.area : input.width * input.height;
  const openingArea =
    Math.max(0, input.openings) * Math.max(0, input.openingWidth) * Math.max(0, input.openingHeight);
  if (!(gross > 0)) {
    return { gross: 0, openingArea, net: 0, billable: 0, error: "Укажите площадь больше нуля." };
  }
  if (gross > 20000) {
    return { gross, openingArea, net: 0, billable: 0, error: "Площадь больше 20 000 м² в калькулятор не берём." };
  }
  const net = gross - openingArea;
  if (net <= 0) {
    return { gross, openingArea, net: 0, billable: 0, error: "Проёмы больше площади стены." };
  }
  const billable = input.reserve ? net * 1.1 : net;
  return { gross, openingArea, net, billable, error: "" };
}

export function packsFor(kg: number, packKg: number): number {
  if (!(packKg > 0) || !(kg > 0)) return 0;
  return Math.ceil(kg / packKg - 1e-9);
}

export function lineForPack(product: Product, pack: Pack, qty: number, meta: string): OrderLine {
  return {
    name: product.name,
    meta: `${meta} · ${pack.kg} кг · ${pack.sku}`,
    qty,
    unitPrice: pack.price,
  };
}

export function sampleOrderLine(effectSlug: string, colorId: string, qty: number): OrderLine | null {
  const effect = effectBySlug(effectSlug);
  const product = productBySlug(effect?.productSlug);
  const color = product?.palette.find((item) => item.id === colorId);
  if (!effect || !product || !color) return null;
  return {
    name: `Образец-выкрас «${effect.name}»`,
    meta: `${product.name} · цвет «${color.name}» · планшет · цена демонстрационная`,
    qty,
    unitPrice: DEMO_SAMPLE_PRICE,
  };
}

export function tintOrderLine(slug: string, colorId: string, packKg: number, qty: number): OrderLine | null {
  const product = productBySlug(slug);
  const color = product?.palette.find((item) => item.id === colorId);
  if (!product || !color || product.palette.length === 0) return null;
  const pack = findPack(product, packKg) ?? product.packs[0];
  return {
    name: `${product.name}, колер «${color.name}»`,
    meta: `${pack.kg} кг · ${pack.sku} · доплата за колеровку не включена`,
    qty,
    unitPrice: pack.price,
  };
}

export function materialLine(slug: string, packKg: number, qty: number, extra = ""): OrderLine | null {
  const product = productBySlug(slug);
  if (!product) return null;
  const pack = findPack(product, packKg) ?? product.packs[0];
  return lineForPack(product, pack, qty, extra || "демонстрационная фасовка");
}

export function systemLines(
  decorSlug: string,
  area: number,
  reserve: boolean,
  packChoice: { primer: number; decor: number; protection: number },
): { lines: OrderLine[]; cart: CartLine[]; error: string; areaNote: string } {
  const decor = productBySlug(decorSlug);
  const primer = productBySlug(decor?.primerSlug);
  const protection = productBySlug(decor?.protectionSlug);
  if (!decor || decor.role !== "decor" || !primer || !protection) {
    return { lines: [], cart: [], error: "У этого слоя нет полной системы грунт — декор — защита.", areaNote: "" };
  }
  const areaResult = wallArea({
    mode: "area",
    area,
    width: 0,
    height: 0,
    openings: 0,
    openingWidth: 0,
    openingHeight: 0,
    reserve,
  });
  if (areaResult.error) return { lines: [], cart: [], error: areaResult.error, areaNote: "" };
  const layers: { product: Product; packKg: number }[] = [
    { product: primer, packKg: packChoice.primer },
    { product: decor, packKg: packChoice.decor },
    { product: protection, packKg: packChoice.protection },
  ];
  const cart: CartLine[] = [];
  const lines = layers.map(({ product, packKg }) => {
    const pack = findPack(product, packKg) ?? product.packs[0];
    const kg = areaResult.billable * product.consumption;
    const qty = packsFor(kg, pack.kg);
    cart.push({ slug: product.slug, packKg: pack.kg, qty });
    return lineForPack(product, pack, qty, `${num(kg, 2)} кг на ${num(areaResult.billable, 2)} м²`);
  });
  const areaNote = `${num(areaResult.billable, 2)} м²${reserve ? " с запасом 10%" : ""}`;
  return { lines, cart, error: "", areaNote };
}

export function orderTypeTitle(type: string): string {
  switch (type) {
    case "purchase":
      return "Покупка";
    case "sample":
      return "Образец-выкрас";
    case "tint":
      return "Колерованный объём";
    case "system":
      return "Комплект системы";
    case "invoice":
      return "Счёт на объект";
    case "masterclass":
      return "Мастер-класс";
    case "dealer":
      return "Заявка партнёра";
    case "contact":
      return "Обращение";
    case "visit":
      return "Выезд с образцами";
    case "project":
      return "Проект дизайнера";
    default:
      return "Заказ";
  }
}

export function knownTotal(lines: OrderLine[]): { sum: number; partial: boolean } {
  let sum = 0;
  let partial = false;
  for (const line of lines) {
    if (line.unitPrice == null) partial = true;
    else sum += line.unitPrice * line.qty;
  }
  return { sum, partial };
}

export function phoneOk(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function cartKey(slug: string, packKg: number): string {
  return `${slug}:${packKg}`;
}
