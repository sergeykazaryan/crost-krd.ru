import { contacts } from "./brand.ts";
import type {
  Article,
  Certificate,
  CategoryId,
  Effect,
  Product,
  Project,
  Salon,
  Swatch,
  TextureId,
  ZoneId,
} from "./types.ts";

export const swatches = {
  izvestnyak: { id: "izvestnyak", name: "Известняк", hex: "#e4d9c8" },
  pesok: { id: "pesok", name: "Тёплый песок", hex: "#d2b48c" },
  glina: { id: "glina", name: "Глина", hex: "#a86b4c" },
  oliva: { id: "oliva", name: "Олива", hex: "#8a8f72" },
  dym: { id: "dym", name: "Дым", hex: "#b9b3aa" },
  slon: { id: "slon", name: "Слоновая кость", hex: "#f4f0e6" },
  grafit: { id: "grafit", name: "Графит", hex: "#5c564f" },
  med: { id: "med", name: "Медь", hex: "#9a6240" },
} as const satisfies Record<string, Swatch>;

function colors(...ids: (keyof typeof swatches)[]): Swatch[] {
  return ids.map((id) => swatches[id]);
}

const mineral = colors("slon", "izvestnyak", "pesok", "glina", "dym", "oliva", "med", "grafit");
const soft = colors("slon", "izvestnyak", "pesok", "dym", "med");
const deep = colors("izvestnyak", "dym", "grafit", "oliva", "glina");

export const categories: { id: CategoryId; title: string; menu: string; text: string }[] = [
  {
    id: "lime",
    title: "Декоративные штукатурки",
    menu: "Известковые материалы",
    text: "Декоративные материалы на известковой основе: камень, мрамор, травертин. Палитра и цены в этой версии демонстрационные.",
  },
  {
    id: "acrylic",
    title: "Декоративные покрытия",
    menu: "Акриловые материалы",
    text: "Акриловая линейка ETERNA, VENEZIANA, PLASTER и RELIEF. Назначение смотрите в карточке.",
  },
  {
    id: "paint",
    title: "Краски и лессирующие покрытия",
    menu: "Краски",
    text: "Известковая краска OREOL LIME. Отдельной лессировки в опубликованной линейке Crost нет.",
  },
  {
    id: "ground",
    title: "Грунты и защитные покрытия",
    menu: "Грунты и защитные покрытия",
    text: "PRIMER LIME — грунт на известковой основе. Другие защитные составы в опубликованной линейке не названы.",
  },
];

export const zones: { id: ZoneId; title: string }[] = [
  { id: "interior", title: "Интерьер" },
  { id: "wet", title: "Влажная зона" },
  { id: "facade", title: "Фасад" },
];

export const products: Product[] = [
  {
    slug: "izvestkovyy-travertin",
    name: "TRAVERTIN",
    category: "lime",
    texture: "travertine",
    effectSlug: "travertine",
    effectLine: "Декоративная штукатурка для имитации натурального камня травертин",
    zones: ["interior", "wet"],
    limit: "Для влажной зоны без прямого душа. Душевую чашу этим слоем не облицовывают.",
    inStock: true,
    packs: [
      { kg: 5, price: 5600, sku: "DEMO-TR-5" },
      { kg: 15, price: 14700, sku: "DEMO-TR-15" },
    ],
    consumption: 1.1,
    role: "decor",
    primerSlug: "kvarcevyy-grunt",
    protectionSlug: null,
    fraction: "до 1 мм",
    layers: "2",
    drying: "следующий слой после высыхания предыдущего",
    composition: "Минеральное вяжущее и каменный наполнитель. Формула в эту карточку не переносилась.",
    fireClass: null,
    application: [
      "Основание обеспылить и закрыть кварцевым грунтом из этой системы.",
      "Первый слой вытянуть тонко, второй положить после высыхания и разобрать рисунок кельмой.",
      "Защиту смотреть в паспорте. Отдельный воск в опубликованной линейке не назван.",
    ],
    palette: mineral,
    summary: "Демонстрационный известковый состав с рисунком травертина для стен интерьера.",
  },
  {
    slug: "izvestkovyy-marmorino",
    name: "MARMO",
    category: "lime",
    texture: "marmorino",
    effectSlug: "marble",
    effectLine: "Известковая штукатурка под мрамор",
    zones: ["interior"],
    limit: "Только сухие интерьеры. Для мойки и пара в карточке нет допуска.",
    inStock: true,
    packs: [
      { kg: 5, price: 6200, sku: "DEMO-MR-5" },
      { kg: 15, price: 16500, sku: "DEMO-MR-15" },
    ],
    consumption: 0.8,
    role: "decor",
    primerSlug: "kvarcevyy-grunt",
    protectionSlug: null,
    fraction: "мелкая, без крупного зерна",
    layers: "2",
    drying: "следующий слой после высыхания предыдущего",
    composition: "Минеральное вяжущее и мраморная мука. Формула в эту карточку не переносилась.",
    fireClass: null,
    application: [
      "Грунт системы нанести сплошняком и дать ему высохнуть.",
      "Два тонких слоя уложить венецианской кельмой с разрывом на сушку.",
      "Защитный слой, если он нужен, указан в паспорте. Сейчас это поле «уточняется».",
    ],
    palette: mineral,
    summary: "Демонстрационный минеральный состав для плотной мраморной стены.",
  },
  {
    slug: "izvestkovaya-venetsianka",
    name: "VENEZIANA LIME",
    category: "lime",
    texture: "venetian",
    effectSlug: "marble",
    effectLine: "Известковая венецианская штукатурка",
    zones: ["interior"],
    limit: "Сухие комнаты. Глянец не делает стену пригодной для душа.",
    inStock: true,
    packs: [
      { kg: 1, price: 1900, sku: "DEMO-VN-1" },
      { kg: 5, price: 8200, sku: "DEMO-VN-5" },
    ],
    consumption: 0.5,
    role: "decor",
    primerSlug: "kvarcevyy-grunt",
    protectionSlug: null,
    fraction: "тонкая паста",
    layers: "2–3",
    drying: "каждый слой до матового высыхания",
    composition: "Минеральная паста. Формула в эту карточку не переносилась.",
    fireClass: null,
    application: [
      "Основание довести до ровного Q3 и закрыть грунтом системы.",
      "Тонкие слои класть на сдир, последний заполировать кельмой.",
      "Воск из системы — по желанию, он меняет глубину блеска.",
    ],
    palette: soft,
    summary: "Демонстрационная венецианская паста для полированного мрамора.",
  },
  {
    slug: "akrilovyy-mikrotsement",
    name: "SENATOR FINE",
    category: "lime",
    texture: "microcement",
    effectSlug: "microcement",
    effectLine: "Декоративная штукатурка для имитации фактуры мрамора и микроцемента",
    zones: ["interior", "wet"],
    limit: "Влажная зона без постоянного стояния воды. Отдельный лак в линейке не назван.",
    inStock: true,
    packs: [
      { kg: 5, price: 5100, sku: "DEMO-MC-5" },
      { kg: 20, price: 17600, sku: "DEMO-MC-20" },
    ],
    consumption: 1.2,
    role: "decor",
    primerSlug: "kvarcevyy-grunt",
    protectionSlug: null,
    fraction: "мелкая",
    layers: "2",
    drying: "следующий слой после высыхания предыдущего",
    composition: "Акриловое связующее и минеральный наполнитель. Формула не переносилась.",
    fireClass: null,
    application: [
      "Грунт системы закрывает впитывание, чтобы слой не пятнил.",
      "Два слоя уложить шпателем без набора толщины «под плитку».",
      "Нужна ли отдельная защита при протирке — «уточняется». В линейке лак не назван.",
    ],
    palette: deep,
    summary: "Демонстрационный акриловый микроцемент для бесшовной стены.",
  },
  {
    slug: "akrilovyy-mokryy-shelk",
    name: "ETERNA",
    category: "acrylic",
    texture: "silk",
    effectSlug: "silk",
    effectLine: "Декоративное покрытие ETERNA",
    zones: ["interior"],
    limit: "Сухие комнаты. В санузле и на фасаде состав не заявляется.",
    inStock: true,
    packs: [
      { kg: 1, price: 2400, sku: "DEMO-SK-1" },
      { kg: 5, price: 10500, sku: "DEMO-SK-5" },
    ],
    consumption: 0.35,
    role: "decor",
    primerSlug: "kvarcevyy-grunt",
    protectionSlug: null,
    fraction: "без зерна",
    layers: "2",
    drying: "второй слой по высохшему первому",
    composition: "Акриловая база. Перламутр и рецепт в карточку не переносились.",
    fireClass: null,
    application: [
      "Стену выровнять: шёлк повторяет царапину.",
      "Короткой кистью или кельмой положить два тонких слоя крест-накрест.",
      "Воск не обязателен в сухой комнате и нужен, если стену трогают.",
    ],
    palette: soft,
    summary: "Демонстрационный шёлковый состав для спальни и гостиной.",
  },
  {
    slug: "akrilovyy-art-beton",
    name: "SENATOR",
    category: "lime",
    texture: "concrete",
    effectSlug: "concrete",
    effectLine: "Декоративная штукатурка для имитации фактуры камня",
    zones: ["interior", "facade"],
    limit: "Фасад указан в демонстрационной карточке условно: допуск Crost на улицу не передан.",
    inStock: true,
    packs: [
      { kg: 15, price: 13200, sku: "DEMO-BT-15" },
      { kg: 20, price: 16800, sku: "DEMO-BT-20" },
    ],
    consumption: 1.4,
    role: "decor",
    primerSlug: "kvarcevyy-grunt",
    protectionSlug: null,
    fraction: "до 1,5 мм",
    layers: "2",
    drying: "фактуру разбирают по сырому слою, защищают после высыхания",
    composition: "Акриловое связующее и наполнитель. Формула не переносилась.",
    fireClass: null,
    application: [
      "Грунт системы нанести валиком.",
      "Массу набрать шпателем и снять гребень, пока слой держит движение.",
      "Лак системы ставят там, где стену пачкают и моют.",
    ],
    palette: deep,
    summary: "Демонстрационный состав с крупной бетонной фактурой.",
  },
  {
    slug: "akrilovaya-zamsha",
    name: "PLASTER",
    category: "acrylic",
    texture: "suede",
    effectSlug: "suede",
    effectLine: "Декоративное покрытие PLASTER",
    zones: ["interior"],
    limit: "Сухие стены. Мокрая уборка этот эффект гасит.",
    inStock: true,
    packs: [
      { kg: 1, price: 2100, sku: "DEMO-ZM-1" },
      { kg: 5, price: 9200, sku: "DEMO-ZM-5" },
    ],
    consumption: 0.4,
    role: "decor",
    primerSlug: "kvarcevyy-grunt",
    protectionSlug: null,
    fraction: "без зерна",
    layers: "2",
    drying: "второй слой после высыхания первого",
    composition: "Акриловая база под матовый эффект. Формула не переносилась.",
    fireClass: null,
    application: [
      "Основание гладкое, грунт системы без полос.",
      "Состав растирают коротким инструментом, чтобы не оставить борозду.",
      "Воск берут только если нужна чуть более плотная поверхность.",
    ],
    palette: colors("slon", "pesok", "glina", "oliva", "dym", "grafit"),
    summary: "Демонстрационный матовый состав с видом замши.",
  },
  {
    slug: "akrilovyy-pesok",
    name: "RELIEF",
    category: "acrylic",
    texture: "sand",
    effectSlug: "sand",
    effectLine: "Декоративное покрытие RELIEF",
    zones: ["interior"],
    limit: "Интерьер. Фасадный допуск в материалах Crost не передан.",
    inStock: true,
    packs: [
      { kg: 5, price: 4800, sku: "DEMO-SD-5" },
      { kg: 15, price: 12600, sku: "DEMO-SD-15" },
    ],
    consumption: 0.9,
    role: "decor",
    primerSlug: "kvarcevyy-grunt",
    protectionSlug: null,
    fraction: "мелкий песок",
    layers: "1–2",
    drying: "на отлип до следующего прохода",
    composition: "Акриловое связующее и песчаный наполнитель. Формула не переносилась.",
    fireClass: null,
    application: [
      "Закрыть стену кварцевым грунтом системы.",
      "Нанести валиком или кельмой в один-два прохода.",
      "Отдельный воск в опубликованной линейке не назван.",
    ],
    palette: colors("slon", "izvestnyak", "pesok", "dym", "glina"),
    summary: "Демонстрационный песчаный состав для спокойной фактуры.",
  },
  {
    slug: "izvestkovaya-kraska",
    name: "OREOL LIME",
    category: "paint",
    texture: "limepaint",
    effectSlug: null,
    effectLine: "Известковая краска OREOL LIME",
    zones: ["interior", "facade"],
    limit: "Фасад в демонстрационной карточке помечен как зона. Уличный допуск Crost не приложен.",
    inStock: false,
    packs: [
      { kg: 5, price: 4300, sku: "DEMO-LK-5" },
      { kg: 15, price: 11400, sku: "DEMO-LK-15" },
    ],
    consumption: 0.25,
    role: "decor",
    primerSlug: "kvarcevyy-grunt",
    protectionSlug: null,
    fraction: null,
    layers: "2",
    drying: "второй слой после высыхания первого",
    composition: "Минеральная краска. Рецепт не переносился.",
    fireClass: null,
    application: [
      "Грунт системы нужен на сильно впитывающих основаниях.",
      "Красить два слоя, не растягивая редкое место.",
      "Отдельной лессировки в линейке Crost нет.",
    ],
    palette: mineral,
    summary: "Демонстрационная известковая краска. В этой версии её нет на складе, доступен заказ.",
  },

  {
    slug: "kvarcevyy-grunt",
    name: "PRIMER LIME",
    category: "ground",
    texture: "primer",
    effectSlug: null,
    effectLine: "Грунт на известковой основе с мраморным песком",
    zones: ["interior", "wet", "facade"],
    limit: "Не является финишем. Цвет стены делает следующий слой.",
    inStock: true,
    packs: [
      { kg: 5, price: 1800, sku: "DEMO-GR-5" },
      { kg: 10, price: 3200, sku: "DEMO-GR-10" },
    ],
    consumption: 0.3,
    role: "primer",
    primerSlug: null,
    protectionSlug: null,
    fraction: "кварцевый песок",
    layers: "1",
    drying: "до потери мокрого блеска",
    composition: "Грунт с кварцем. Рецепт не переносился.",
    fireClass: null,
    application: [
      "Перемешать, чтобы песок не остался на дне.",
      "Нанести валиком без сухих пропусков.",
      "Декор класть только после высыхания грунта.",
    ],
    palette: [],
    summary: "Демонстрационный кварцевый грунт под декоративные составы витрины.",
  },


  {
    slug: "veneziana",
    name: "VENEZIANA",
    category: "acrylic",
    texture: "venetian",
    effectSlug: "marble",
    effectLine: "Декоративное покрытие VENEZIANA",
    zones: ["interior"],
    limit: "Акриловая линейка. Допуск на фасад и влажную зону в паспорт этой версии не перенесён.",
    inStock: true,
    packs: [{ kg: 5, price: 5400, sku: "DEMO-VZ-5" }],
    consumption: 0.7,
    role: "decor",
    primerSlug: "kvarcevyy-grunt",
    protectionSlug: null,
    fraction: null,
    layers: "2",
    drying: "следующий слой после высыхания предыдущего",
    composition: "Акриловое покрытие. Формула в карточку не переносилась.",
    fireClass: null,
    application: ["Грунт PRIMER LIME или кварцевый грунт системы.", "Два декоративных слоя.", "Защита по карточке системы."],
    palette: soft,
    summary: "Акриловое покрытие VENEZIANA из линейки crost.spb.ru. Цена DEMO.",
  },
  {
    slug: "plaster-fine",
    name: "PLASTER FINE",
    category: "acrylic",
    texture: "microcement",
    effectSlug: "microcement",
    effectLine: "Мелкая фактура PLASTER FINE",
    zones: ["interior"],
    limit: "Тонкая фракция. Мокрые зоны без паспорта не обещаются.",
    inStock: true,
    packs: [{ kg: 5, price: 4900, sku: "DEMO-PF-5" }],
    consumption: 0.6,
    role: "decor",
    primerSlug: "kvarcevyy-grunt",
    protectionSlug: null,
    fraction: "мелкая",
    layers: "2",
    drying: "следующий слой после высыхания предыдущего",
    composition: "Акриловое покрытие. Формула в карточку не переносилась.",
    fireClass: null,
    application: ["Закрыть основание грунтом.", "Два тонких слоя.", "Защита — «уточняется»: отдельный лак в линейке не назван."],
    palette: soft,
    summary: "Мелкая фактура PLASTER FINE. Цена DEMO.",
  },
  {
    slug: "relief-fine",
    name: "RELIEF FINE",
    category: "acrylic",
    texture: "sand",
    effectSlug: "sand",
    effectLine: "Мелкий рельеф RELIEF FINE",
    zones: ["interior"],
    limit: "Интерьер. Фасадный допуск не указан.",
    inStock: true,
    packs: [{ kg: 5, price: 4700, sku: "DEMO-RF-5" }],
    consumption: 0.9,
    role: "decor",
    primerSlug: "kvarcevyy-grunt",
    protectionSlug: null,
    fraction: "мелкая",
    layers: "2",
    drying: "следующий слой после высыхания предыдущего",
    composition: "Акриловое покрытие. Формула в карточку не переносилась.",
    fireClass: null,
    application: ["Грунт.", "Рельеф мелкой фракцией.", "Защита по системе."],
    palette: mineral,
    summary: "Мелкий рельеф RELIEF FINE. Цена DEMO.",
  },
];

export const effects: Effect[] = [
  {
    slug: "travertine",
    name: "TRAVERTIN",
    texture: "travertine",
    summary: "Фактура камня TRAVERTIN из линейки Crost.",
    productSlug: "izvestkovyy-travertin",
    also: ["izvestkovyy-marmorino"],
  },
  {
    slug: "microcement",
    name: "SENATOR FINE",
    texture: "microcement",
    summary: "Фактура мрамора и мелкого бетона SENATOR FINE.",
    productSlug: "akrilovyy-mikrotsement",
    also: ["akrilovyy-art-beton"],
  },
  {
    slug: "silk",
    name: "ETERNA",
    texture: "silk",
    summary: "Декоративное покрытие ETERNA.",
    productSlug: "akrilovyy-mokryy-shelk",
    also: [],
  },
  {
    slug: "marble",
    name: "VENEZIANA LIME",
    texture: "venetian",
    summary: "Известковая венецианская штукатурка VENEZIANA LIME. Рядом в линейке — MARMO.",
    productSlug: "izvestkovaya-venetsianka",
    also: ["izvestkovyy-marmorino"],
  },
  {
    slug: "concrete",
    name: "SENATOR",
    texture: "concrete",
    summary: "Декоративная штукатурка SENATOR под фактуру камня.",
    productSlug: "akrilovyy-art-beton",
    also: ["akrilovyy-mikrotsement"],
  },
  {
    slug: "suede",
    name: "PLASTER",
    texture: "suede",
    summary: "Декоративное покрытие PLASTER.",
    productSlug: "akrilovaya-zamsha",
    also: [],
  },
  {
    slug: "sand",
    name: "RELIEF",
    texture: "sand",
    summary: "Декоративное покрытие RELIEF.",
    productSlug: "akrilovyy-pesok",
    also: ["izvestkovyy-travertin"],
  },
];

export type Trend = {
  slug: string;
  name: string;
  text: string;
  texture: TextureId;
  effectSlug: string;
  materialSlugs: string[];
};

export const trends: Trend[] = [
  {
    slug: "teplyy-kamen",
    name: "Тёплый камень",
    text: "Известняк и мягкий песок. Стена остаётся светлой, рисунок горизонтальный, без холодного серого.",
    texture: "travertine",
    effectSlug: "travertine",
    materialSlugs: ["izvestkovyy-travertin", "izvestkovyy-marmorino"],
  },
  {
    slug: "tihiy-shelk",
    name: "Тихий шёлк",
    text: "Перламутр для спальни и кабинета. Блеск короткий, рисунка камня нет.",
    texture: "silk",
    effectSlug: "silk",
    materialSlugs: ["akrilovyy-mokryy-shelk"],
  },
  {
    slug: "plotnyy-beton",
    name: "Плотный бетон",
    text: "Ровная стена SENATOR FINE. Отдельный лак в опубликованной линейке не назван.",
    texture: "microcement",
    effectSlug: "microcement",
    materialSlugs: ["akrilovyy-mikrotsement"],
  },
  {
    slug: "glina",
    name: "Глина",
    text: "Матовое покрытие PLASTER. Отдельной лессировки в линейке Crost нет.",
    texture: "suede",
    effectSlug: "suede",
    materialSlugs: ["akrilovaya-zamsha"],
  },
  {
    slug: "suhoi-pesok",
    name: "Сухой песок",
    text: "Мелкое зерно рядом с матовой окраской. Это два слоя в разных зонах комнаты, не одна банка.",
    texture: "sand",
    effectSlug: "sand",
    materialSlugs: ["akrilovyy-pesok", "izvestkovaya-kraska"],
  },
  {
    slug: "glubokiy-mramor",
    name: "Глубокий мрамор",
    text: "Полированная венецианка и более облачный марморино. Оба известковые, задачи у них разные.",
    texture: "venetian",
    effectSlug: "marble",
    materialSlugs: ["izvestkovaya-venetsianka", "izvestkovyy-marmorino"],
  },
];

export const projects: Project[] = [
  {
    slug: "zhk-fusion",
    title: "ЖК FUSION",
    room: "Жилой комплекс",
    city: "Санкт-Петербург",
    year: "Апрель–май 2020 г.",
    materialSlug: "izvestkovyy-travertin",
    summary: "Объект с сайта Crost. Фото на карточке временное и будет заменено местным снимком.",
  },
  {
    slug: "zhk-golden",
    title: "ЖК ГОЛДЕН СИТИ",
    room: "Жилой комплекс",
    city: "Санкт-Петербург",
    year: "3–4 кв. 2021 г.",
    materialSlug: "akrilovyy-art-beton",
    summary: "Объект с сайта Crost. Фото временное.",
  },
  {
    slug: "zhk-klassika",
    title: "ЖК КЛАССИКА",
    room: "Жилой комплекс",
    city: "Санкт-Петербург",
    year: "3–4 кв. 2021 г.",
    materialSlug: "izvestkovaya-venetsianka",
    summary: "Объект с сайта Crost. Фото временное.",
  },
];

export const salons: Salon[] = [
  {
    id: contacts.showroom.id,
    city: contacts.showroom.city,
    name: contacts.showroom.name,
    address: contacts.showroom.address,
    phone: contacts.phone,
    pickup: `Единственный шоурум. ${contacts.hours}.`,
  },
];

export const articles: Article[] = [
  {
    slug: "podgotovka",
    section: "Подготовка основания",
    title: "Как готовить стену под готовый декоративный состав",
    lead: "Учебный текст витрины. Это не технологическая карта Crost.",
    steps: [
      "Снимите то, что уже отстаёт: старую краску, пыль, мел. Декор не держит сыпучее.",
      "Выровняйте стену до состояния, которое выдержит выбранный эффект. Шёлк и венецианка показывают царапину, песок и травертин прячут меньше, чем кажется.",
      "Грунт берите из той же системы, что и декоративный слой. В этой витрине это кварцевый грунт.",
      "Влажную зону сначала защищают гидроизоляцией. Ни травертин, ни микроцемент её не заменяют.",
      "На фасад смотрите только те карточки, где фасад указан, и помните: допуск Crost в эту версию не приложен.",
    ],
    related: ["kvarcevyy-grunt", "izvestkovyy-travertin", "akrilovyy-mokryy-shelk"],
  },
  {
    slug: "zashchita",
    section: "Чем закрывать покрытие",
    title: "Чем закрывать покрытие",
    lead: "В опубликованной линейке Crost назван грунт PRIMER LIME. Отдельные воск, лак и лессировка на crost.spb.ru не представлены.",
    steps: [
      "Грунт системы — PRIMER LIME.",
      "Защитный состав конкретной банки в этой версии не назван: в паспорте это поле «уточняется».",
      "Защиту, если она есть в паспорте, кладут на сухой декор.",
      "Прямой душ этим сайтом не обещается.",
    ],
    related: ["kvarcevyy-grunt", "izvestkovyy-travertin", "izvestkovaya-kraska"],
  },
  {
    slug: "oshibki",
    section: "Частые ошибки на объекте",
    title: "Где ошибаются, когда считают и наносят",
    lead: "Учебный список витрины. Он не заменяет выезд технолога.",
    steps: [
      "Считают площадь «по полу» или забывают вычесть двери. Калькулятор на сайте вычитает проёмы, если указать их размер.",
      "Не берут запас на подрезку и пробный выкрас. В калькуляторе запас 10% включается отдельно и не спрятан в расход.",
      "Смешивают грунт одной линии и декор другой. Комплект собирается на странице системы.",
      "Кладут второй слой по сырому, чтобы успеть. В карточках сушка описана без выдуманных часов паспорта.",
      "Колеруют банку на объекте, хотя заказ был на объём в цвете. Колер в этой версии — отдельный заказ, белая база покупается как есть.",
    ],
    related: ["izvestkovyy-travertin", "akrilovyy-mikrotsement", "kvarcevyy-grunt"],
  },
];

export const certificates: Certificate[] = [
  {
    id: "fire",
    type: "Пожарная безопасность",
    title: "Пожарная карточка",
    text: "Файла нет. Класс на карточках материалов не заполнен: цифра не выдумывается.",
    linked: false,
  },
  {
    id: "conform",
    type: "Соответствие",
    title: "Карточка соответствия",
    text: "Демонстрационная карточка без файла. Её можно открыть с материала, но скачивать нечего.",
    linked: true,
  },
  {
    id: "protocol",
    type: "Протокол",
    title: "Протокол испытаний",
    text: "Демонстрационная карточка без файла и без цифр испытаний.",
    linked: true,
  },
];

export const schoolTopics: { title: string; text: string }[] = [
  {
    title: "Для кого",
    text: "Для мастера, который уже работает шпателем и хочет вести готовые составы системой, а не набором случайных банок.",
  },
  {
    title: "Чему посвящена программа",
    text: "Подготовка основания и материалы линейки Crost. Программа не утверждена заводом, отдельный воск и лак в ассортименте не названы.",
  },
  {
    title: "Сколько занятий и в каком городе",
    text: "Число занятий, город и площадка не переданы. Пока их нет, запись — это просьба сообщить о наборе.",
  },
  {
    title: "Что принести",
    text: "Список инструмента Crost не передан. В демонстрации не назначаем комплект, которого может не быть на занятии.",
  },
];

export const DEMO_SAMPLE_PRICE = 1500;

export const categoryById = Object.fromEntries(categories.map((item) => [item.id, item])) as Record<
  CategoryId,
  (typeof categories)[number]
>;

export const zoneById = Object.fromEntries(zones.map((item) => [item.id, item])) as Record<
  ZoneId,
  (typeof zones)[number]
>;

export function productBySlug(slug: string | null | undefined): Product | undefined {
  if (!slug) return undefined;
  return products.find((item) => item.slug === slug);
}

export function effectBySlug(slug: string | undefined): Effect | undefined {
  return effects.find((item) => item.slug === slug);
}

export function projectBySlug(slug: string | undefined): Project | undefined {
  return projects.find((item) => item.slug === slug);
}

export function articleBySlug(slug: string | undefined): Article | undefined {
  return articles.find((item) => item.slug === slug);
}

export function salonById(id: string | undefined): Salon | undefined {
  return salons.find((item) => item.id === id);
}

export function productsByCategory(id: CategoryId): Product[] {
  return products.filter((item) => item.category === id);
}

export function decorProducts(): Product[] {
  return products.filter((item) => item.role === "decor");
}

export function articlesFor(slug: string): Article[] {
  return articles.filter((item) => item.related.includes(slug));
}
