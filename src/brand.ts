/**
 * Единственный файл контактов сайта crost-krd.ru.
 * Шапка, подвал, страница контактов, «Где купить» и самовывоз читают только его.
 *
 * phone — тот же номер, что у Telegram и MAX: +7 995 199-85-49.
 * У MAX нет ссылки: отдельную ссылку мессенджера не выдумываем.
 */
export const contacts = {
  phone: "+7 995 199-85-49",
  phoneHref: "tel:+79951998549",
  email: "Эл. почта уточняется",
  emailHref: null as string | null,
  hours: "Пн–Пт 9:00–18:00, Сб 10:00–16:00, Вс — выходной",
  company: "Юридическое название уточняется",
  inn: "ИНН уточняется",
  ogrn: "ОГРН уточняется",
  showroom: {
    id: "suzdalskiy",
    city: "Краснодар",
    name: "ТЦ «Суздальский»",
    address: "Краснодар, ул. Суздальская, 21, ТЦ «Суздальский»",
    mapQuery: "Краснодар, ул. Суздальская, 21, ТЦ Суздальский",
  },
  messengers: {
    telegram: {
      label: "Telegram",
      value: "+7 995 199-85-49",
      href: "https://t.me/+79951998549",
    },
    max: {
      label: "MAX",
      value: "+7 995 199-85-49",
      href: null as string | null,
    },
  },
};

export const brand = {
  tagline: "CROST® — российский производитель декоративных штукатурок и красок",
};

export function yandexMapLink(query: string): string {
  return `https://yandex.ru/maps/?text=${encodeURIComponent(query)}`;
}

export function yandexMapEmbed(query: string): string {
  return `https://yandex.ru/map-widget/v1/?text=${encodeURIComponent(query)}&z=16`;
}
