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
    text: "OREOL LIME и лессирующее покрытие. Лессировка меняет тон уже готового слоя.",
  },
  {
    id: "ground",
    title: "Грунты и защитные покрытия",
    menu: "Грунты и защитные покрытия",
    text: "PRIMER LIME, воск и лак. Их ставят в систему вместе с декоративным слоем.",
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
    protectionSlug: "zashchitnyy-vosk",
    fraction: "до 1 мм",
    layers: "2",
    drying: "следующий слой после высыхания предыдущего",
    composition: "Минеральное вяжущее и каменный наполнитель. Формула в эту карточку не переносилась.",
    fireClass: null,
    application: [
      "Основание обеспылить и закрыть кварцевым грунтом из этой системы.",
      "Первый слой вытянуть тонко, второй положить после высыхания и разобрать рисунок кельмой.",
      "После высыхания закрыть защитным воском из карточки системы.",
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
    protectionSlug: "zashchitnyy-vosk",
    fraction: "мелкая, без крупного зерна",
    layers: "2",
    drying: "следующий слой после высыхания предыдущего",
    composition: "Минеральное вяжущее и мраморная мука. Формула в эту карточку не переносилась.",
    fireClass: null,
    application: [
      "Грунт системы нанести сплошняком и дать ему высохнуть.",
      "Два тонких слоя уложить венецианской кельмой с разрывом на сушку.",
      "Закрыть воском, если нужна более спокойная мойка пыли.",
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
    protectionSlug: "zashchitnyy-vosk",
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
    limit: "Влажная зона возможна только вместе с лаком системы и без постоянного стояния воды.",
    inStock: true,
    packs: [
      { kg: 5, price: 5100, sku: "DEMO-MC-5" },
      { kg: 20, price: 17600, sku: "DEMO-MC-20" },
    ],
    consumption: 1.2,
    role: "decor",
    primerSlug: "kvarcevyy-grunt",
    protectionSlug: "zashchitnyy-lak",
    fraction: "мелкая",
    layers: "2",
    drying: "следующий слой после высыхания предыдущего",
    composition: "Акриловое связующее и минеральный наполнитель. Формула не переносилась.",
    fireClass: null,
    application: [
      "Грунт системы закрывает впитывание, чтобы слой не пятнил.",
      "Два слоя уложить шпателем без набора толщины «под плитку».",
      "Защитный лак обязателен, если стену будут протирать.",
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
    protectionSlug: "zashchitnyy-vosk",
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
    protectionSlug: "zashchitnyy-lak",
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
    protectionSlug: "zashchitnyy-vosk",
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
    protectionSlug: "zashchitnyy-vosk",
    fraction: "мелкий песок",
    layers: "1–2",
    drying: "на отлип до следующего прохода",
    composition: "Акриловое связующее и песчаный наполнитель. Формула не переносилась.",
    fireClass: null,
    application: [
      "Закрыть стену кварцевым грунтом системы.",
      "Нанести валиком или кельмой в один-два прохода.",
      "Воск по желанию, если стену часто задевают.",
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
    protectionSlug: "lessiruyushchee-pokrytie",
    fraction: null,
    layers: "2",
    drying: "второй слой после высыхания первого",
    composition: "Минеральная краска. Рецепт не переносился.",
    fireClass: null,
    application: [
      "Грунт системы нужен на сильно впитывающих основаниях.",
      "Красить два слоя, не растягивая редкое место.",
      "Лессировку кладут сверху, если нужен неровный тон.",
    ],
    palette: mineral,
    summary: "Демонстрационная известковая краска. В этой версии её нет на складе, доступен заказ.",
  },
  {
    slug: "lessiruyushchee-pokrytie",
    name: "Лессирующее покрытие",
    category: "paint",
    texture: "glaze",
    effectSlug: null,
    effectLine: "Прозрачный цветной слой",
    zones: ["interior", "wet"],
    limit: "Это не самостоятельная гидроизоляция. Под душ его не ставят.",
    inStock: true,
    packs: [
      { kg: 1, price: 1600, sku: "DEMO-LS-1" },
      { kg: 5, price: 6900, sku: "DEMO-LS-5" },
    ],
    consumption: 0.15,
    role: "protection",
    primerSlug: null,
    protectionSlug: null,
    fraction: null,
    layers: "1",
    drying: "до отсутствия отлипа",
    composition: "Прозрачное связующее и пигмент. Формула не переносилась.",
    fireClass: null,
    application: [
      "Наносить на уже высохший декоративный слой или краску.",
      "Растирать сразу: кромка лессировки видна, если её оставить.",
      "Во влажной зоне не заменяет лак микроцемента.",
    ],
    palette: colors("glina", "oliva", "med", "dym", "grafit"),
    summary: "Демонстрационная лессировка для тона и лёгкой защиты сухого слоя.",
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
    slug: "zashchitnyy-vosk",
    name: "Защитный воск",
    category: "ground",
    texture: "wax",
    effectSlug: null,
    effectLine: "Защита минеральных и шёлковых слоёв",
    zones: ["interior"],
    limit: "Не для фасада и не для чаши душа.",
    inStock: true,
    packs: [
      { kg: 1, price: 2200, sku: "DEMO-WX-1" },
      { kg: 3, price: 5800, sku: "DEMO-WX-3" },
    ],
    consumption: 0.08,
    role: "protection",
    primerSlug: null,
    protectionSlug: null,
    fraction: null,
    layers: "1",
    drying: "полировать после схватывания",
    composition: "Защитный воск. Рецепт не переносился.",
    fireClass: null,
    application: [
      "Класть на сухой декоративный слой тонко.",
      "Снять излишек, иначе останутся пятна.",
      "Не смешивать с лаком микроцемента в одном слое.",
    ],
    palette: [],
    summary: "Демонстрационный воск для известковых фактур и шёлка.",
  },
  {
    slug: "zashchitnyy-lak",
    name: "Защитный лак",
    category: "ground",
    texture: "lacquer",
    effectSlug: null,
    effectLine: "Защита бетона и микроцемента",
    zones: ["interior", "wet"],
    limit: "Усиливает стойкость к протирке. Постоянную воду и душ не держит сам по себе.",
    inStock: true,
    packs: [
      { kg: 1, price: 1900, sku: "DEMO-LKQ-1" },
      { kg: 5, price: 8100, sku: "DEMO-LKQ-5" },
    ],
    consumption: 0.12,
    role: "protection",
    primerSlug: null,
    protectionSlug: null,
    fraction: null,
    layers: "2",
    drying: "второй слой после высыхания первого",
    composition: "Защитный лак. Рецепт не переносился.",
    fireClass: null,
    application: [
      "Наносить на высохший микроцемент или арт-бетон.",
      "Два тонких слоя лучше одного толстого.",
      "Цвет слегка темнеет: это смотрят на выкрасе.",
    ],
    palette: [],
    summary: "Демонстрационный лак для нагруженных декоративных слоёв.",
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
    protectionSlug: "zashchitnyy-vosk",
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
    protectionSlug: "zashchitnyy-lak",
    fraction: "мелкая",
    layers: "2",
    drying: "следующий слой после высыхания предыдущего",
    composition: "Акриловое покрытие. Формула в карточку не переносилась.",
    fireClass: null,
    application: ["Закрыть основание грунтом.", "Два тонких слоя.", "Защитный лак по необходимости."],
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
    protectionSlug: "zashchitnyy-lak",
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
    name: "Травертин",
    texture: "travertine",
    summary: "Каменная стена с горизонтальными прожилками. В витрине её делает известковый травертин.",
    productSlug: "izvestkovyy-travertin",
    also: ["izvestkovyy-marmorino"],
  },
  {
    slug: "microcement",
    name: "Микроцемент",
    texture: "microcement",
    summary: "Спокойный бетон без швов. В витрине его даёт акриловый микроцемент и лак системы.",
    productSlug: "akrilovyy-mikrotsement",
    also: ["akrilovyy-art-beton"],
  },
  {
    slug: "silk",
    name: "Мокрый шёлк",
    texture: "silk",
    summary: "Мягкий блеск без рисунка камня. Состав витрины — акриловый мокрый шёлк.",
    productSlug: "akrilovyy-mokryy-shelk",
    also: [],
  },
  {
    slug: "marble",
    name: "Мрамор",
    texture: "venetian",
    summary: "Полированный или облачный мрамор. Два известковых состава витрины дают соседние версии эффекта.",
    productSlug: "izvestkovaya-venetsianka",
    also: ["izvestkovyy-marmorino"],
  },
  {
    slug: "concrete",
    name: "Арт-бетон",
    texture: "concrete",
    summary: "Крупный след шпателя. Его делает акриловый арт-бетон, не микроцемент.",
    productSlug: "akrilovyy-art-beton",
    also: ["akrilovyy-mikrotsement"],
  },
  {
    slug: "suede",
    name: "Замша",
    texture: "suede",
    summary: "Матовая стена без блеска камня. В витрине это акриловая замша.",
    productSlug: "akrilovaya-zamsha",
    also: [],
  },
  {
    slug: "sand",
    name: "Песок",
    texture: "sand",
    summary: "Мелкое зерно и ровный свет. Состав витрины — акриловый песок.",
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
    materialSlugs: ["akrilovyy-mokryy-shelk", "zashchitnyy-vosk"],
  },
  {
    slug: "plotnyy-beton",
    name: "Плотный бетон",
    text: "Ровная бесшовная стена. Если её протирают, рядом в системе стоит лак, не воск.",
    texture: "microcement",
    effectSlug: "microcement",
    materialSlugs: ["akrilovyy-mikrotsement", "zashchitnyy-lak"],
  },
  {
    slug: "glina",
    name: "Глина",
    text: "Матовая замша и тёплый прозрачный тон. Лессировка кладётся сверху, а не вместо замши.",
    texture: "suede",
    effectSlug: "suede",
    materialSlugs: ["akrilovaya-zamsha", "lessiruyushchee-pokrytie"],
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
    title: "Воск, лак и лессировка — разные задачи",
    lead: "Учебный текст витрины. Чем закрывать конкретную банку, написано в её системе, а не в этом абзаце.",
    steps: [
      "Воск в витрине стоит на известковых фактурах, шёлке, замше и песке. Он не для чаши душа.",
      "Лак стоит на микроцементе и арт-бетоне, если стену протирают. Два тонких слоя спокойнее одного толстого.",
      "Лессировка даёт прозрачный цвет. Это не замена лаку во влажной зоне.",
      "Защиту кладут на сухой декор. Срок сушки из паспорта Crost сюда не подставлен.",
      "Прямой душ не закрывается ни одним финишем этой витрины.",
    ],
    related: ["zashchitnyy-vosk", "zashchitnyy-lak", "lessiruyushchee-pokrytie"],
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
    text: "Подготовка основания, известковые фактуры, акриловые эффекты, защита воском и лаком. Это каркас витрины, не утверждённая программа Crost.",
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
