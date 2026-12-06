import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "./cart.tsx";
import { categories, productBySlug, products, salons, zoneById } from "./data.ts";
import { productImage } from "./media.ts";
import {
  findPack,
  fromPricePerSqm,
  knownTotal,
  num,
  packPricePerSqm,
  packsFor,
  phoneOk,
  rub,
  wallArea,
} from "./logic.ts";
import { rememberCalc } from "./storage.ts";
import type { Effect, Product } from "./types.ts";
import { Texture } from "./visuals.tsx";

export type CustomerState = {
  person: string;
  phone: string;
  city: string;
  comment: string;
  delivery: "" | "pickup" | "ship";
  salonId: string;
  company: string;
  requisites: string;
  payment: "" | "invoice" | "on-receipt";
  topic: string;
  consent: boolean;
};

export function emptyCustomer(): CustomerState {
  return {
    person: "",
    phone: "",
    city: "",
    comment: "",
    delivery: "pickup",
    salonId: "suzdalskiy",
    company: "",
    requisites: "",
    payment: "on-receipt",
    topic: "",
    consent: false,
  };
}

export function useTitle(title: string) {
  useEffect(() => {
    document.title = title === "Crost" ? "Crost — декоративные покрытия" : `${title} — Crost`;
  }, [title]);
}

export function Crumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav className="crumb" aria-label="Путь">
      <Link to="/">Главная</Link>
      {items.map((item) =>
        item.to ? (
          <Link key={item.label} to={item.to}>
            {item.label}
          </Link>
        ) : (
          <span key={item.label}>{item.label}</span>
        ),
      )}
    </nav>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {hint ? <small className="hint">{hint}</small> : null}
    </label>
  );
}

export function Consent({ checked, onChange }: { checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="check">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span>
        Соглашаюсь на обработку данных в этой демонстрационной версии. Заказ останется в браузере и не отправится на
        сервер. <Link to="/privacy">Политика</Link>
      </span>
    </label>
  );
}

export function validateCustomer(
  state: CustomerState,
  options: { delivery?: boolean; payment?: boolean; topic?: boolean; company?: boolean },
): string {
  if (state.person.trim().length < 2) return "Укажите имя.";
  if (!phoneOk(state.phone)) return "Укажите телефон: не меньше 10 цифр.";
  if (state.city.trim().length < 2) return "Укажите город.";
  if (options.topic && state.topic.trim().length < 2) return "Укажите тему.";
  if (options.company && state.company.trim().length < 2) return "Укажите компанию.";
  if (options.delivery && state.delivery === "pickup" && !state.salonId) return "Выберите точку самовывоза.";
  if (options.delivery && state.delivery === "ship" && state.comment.trim().length < 5) {
    return "Для доставки напишите адрес в комментарии.";
  }
  if (options.payment && state.payment === "") return "Выберите способ оплаты.";
  if (options.payment && state.payment === "invoice" && (state.company.trim().length < 2 || state.requisites.trim().length < 4)) {
    return "Для счёта нужны название плательщика и реквизиты.";
  }
  if (!state.consent) return "Нужно согласие на обработку данных.";
  return "";
}

export function ProductCard({ product }: { product: Product }) {
  const cart = useCart();
  const pack = product.packs[0];
  const [note, setNote] = useState("");
  const category = categories.find((item) => item.id === product.category);
  return (
    <article className="product-card">
      <Link to={`/catalog/${product.slug}`} className="product-visual">
        <img src={productImage(product.slug)} alt="" loading="lazy" decoding="async" />
      </Link>
      <div className="product-copy">
        <p className="kicker">{category?.menu}</p>
        <h3>
          <Link to={`/catalog/${product.slug}`}>{product.name}</Link>
        </h3>
        <p>{product.effectLine}</p>
        <p className="price">
          <strong>{rub(pack.price)}</strong>
          <span> за {pack.kg} кг</span>
        </p>
        <p className="muted">от {rub(fromPricePerSqm(product))} / м² · {product.packs.map((item) => `${item.kg} кг`).join(", ")}</p>
        {product.inStock ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              cart.add({ slug: product.slug, packKg: pack.kg, qty: 1 });
              setNote("В корзине");
            }}
          >
            В корзину · {pack.kg} кг
          </button>
        ) : (
          <Link className="btn btn-primary" to={`/order?type=invoice&material=${product.slug}&pack=${pack.kg}&qty=1`}>
            Заказать
          </Link>
        )}
        {note ? (
          <p className="hint">
            {note}. <Link to="/cart">Перейти</Link>
          </p>
        ) : null}
      </div>
    </article>
  );
}

export function EffectCard({ effect }: { effect: Effect }) {
  const product = productBySlug(effect.productSlug);
  if (!product) return null;
  return (
    <Link to={`/effects/${effect.slug}`} className="effect-card">
      <Texture id={effect.texture} label={effect.name} className="effect-visual" />
      <div>
        <h3>{effect.name}</h3>
        <p>от {rub(fromPricePerSqm(product))} / м²</p>
        <p className="muted">{product.name}</p>
      </div>
    </Link>
  );
}

export function ZoneText({ product }: { product: Product }) {
  return <p>{product.zones.map((zone) => zoneById[zone].title).join(" · ")}. {product.limit}</p>;
}

function parseNum(value: string): number {
  const normalized = value.replace(",", ".").replace(/\s/g, "");
  if (!normalized) return 0;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function Calculator({
  lockedSlug,
  compact = false,
  initialSlug,
}: {
  lockedSlug?: string;
  compact?: boolean;
  initialSlug?: string;
}) {
  const cart = useCart();
  const navigate = useNavigate();
  const choices = useMemo(
    () => products.filter((item) => item.consumption > 0),
    [],
  );
  const [slug, setSlug] = useState(
    lockedSlug && productBySlug(lockedSlug)
      ? lockedSlug
      : initialSlug && productBySlug(initialSlug)
        ? initialSlug
        : choices[0]?.slug ?? "",
  );
  const [mode, setMode] = useState<"area" | "wall">("area");
  const [area, setArea] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [openings, setOpenings] = useState("");
  const [openingWidth, setOpeningWidth] = useState("0.9");
  const [openingHeight, setOpeningHeight] = useState("2.1");
  const [reserve, setReserve] = useState(true);
  const [packKg, setPackKg] = useState<number>(productBySlug(slug)?.packs[0].kg ?? 0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (lockedSlug && productBySlug(lockedSlug)) setSlug(lockedSlug);
  }, [lockedSlug]);

  const product = productBySlug(slug);
  useEffect(() => {
    if (!product) return;
    if (!product.packs.some((pack) => pack.kg === packKg)) setPackKg(product.packs[0].kg);
  }, [product, packKg]);

  if (!product) return null;
  const pack = findPack(product, packKg) ?? product.packs[0];
  const result = wallArea({
    mode: compact ? "area" : mode,
    area: parseNum(area),
    width: parseNum(width),
    height: parseNum(height),
    openings: compact ? 0 : parseNum(openings),
    openingWidth: parseNum(openingWidth),
    openingHeight: parseNum(openingHeight),
    reserve,
  });
  const kg = result.error ? 0 : result.billable * product.consumption;
  const qty = packsFor(kg, pack.kg);
  const ready = !result.error && qty > 0 && (compact || mode === "area" ? parseNum(area) > 0 : parseNum(width) > 0);

  function remember() {
    rememberCalc({
      slug: product!.slug,
      areaLabel: `${num(result.billable, 2)} м²`,
      packKg: pack.kg,
      qty,
    });
  }

  return (
    <div className="calculator">
      {!lockedSlug ? (
        <Field label="Материал">
          <select value={slug} onChange={(event) => setSlug(event.target.value)}>
            {choices.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </Field>
      ) : null}
      {compact ? (
        <Field label="Площадь, м²" hint="Проёмы и размеры стены — в полном калькуляторе.">
          <input inputMode="decimal" value={area} placeholder="например, 18" onChange={(event) => setArea(event.target.value)} />
        </Field>
      ) : (
        <>
          <div className="segmented" role="radiogroup" aria-label="Как считать площадь">
            <label>
              <input type="radio" name="mode" checked={mode === "area"} onChange={() => setMode("area")} />
              Знаю площадь
            </label>
            <label>
              <input type="radio" name="mode" checked={mode === "wall"} onChange={() => setMode("wall")} />
              Ширина и высота
            </label>
          </div>
          {mode === "area" ? (
            <Field label="Площадь стен, м²">
              <input inputMode="decimal" value={area} onChange={(event) => setArea(event.target.value)} />
            </Field>
          ) : (
            <div className="fields two">
              <Field label="Ширина, м">
                <input inputMode="decimal" value={width} onChange={(event) => setWidth(event.target.value)} />
              </Field>
              <Field label="Высота, м">
                <input inputMode="decimal" value={height} onChange={(event) => setHeight(event.target.value)} />
              </Field>
            </div>
          )}
          <div className="fields three">
            <Field label="Число проёмов">
              <input inputMode="numeric" value={openings} onChange={(event) => setOpenings(event.target.value)} />
            </Field>
            <Field label="Ширина проёма, м">
              <input inputMode="decimal" value={openingWidth} onChange={(event) => setOpeningWidth(event.target.value)} />
            </Field>
            <Field label="Высота проёма, м">
              <input inputMode="decimal" value={openingHeight} onChange={(event) => setOpeningHeight(event.target.value)} />
            </Field>
          </div>
        </>
      )}
      <label className="check">
        <input type="checkbox" checked={reserve} onChange={(event) => setReserve(event.target.checked)} />
        <span>Запас 10% на подрезку и пробный выкрас</span>
      </label>
      <Field label="Фасовка">
        <select value={pack.kg} onChange={(event) => setPackKg(Number(event.target.value))}>
          {product.packs.map((item) => (
            <option key={item.sku} value={item.kg}>
              {item.kg} кг · {rub(item.price)} · {item.sku}
            </option>
          ))}
        </select>
      </Field>
      <div className="calc-result" aria-live="polite">
        {ready ? (
          <>
            <p>
              {num(result.billable, 2)} м² × {num(product.consumption, 2)} кг/м² = <strong>{num(kg, 2)} кг</strong>
            </p>
            <p>
              {qty} уп. по {pack.kg} кг · <strong>{rub(pack.price * qty)}</strong>
              {result.openingArea > 0 ? ` · проёмы ${num(result.openingArea, 2)} м² вычтены` : ""}
              {reserve ? " · с запасом" : ""}
            </p>
            <p className="muted">Расход и цена демонстрационные. {rub(packPricePerSqm(product, pack))} / м² для этой фасовки.</p>
          </>
        ) : (
          <p className="muted">{result.error || "Введите площадь, чтобы увидеть килограммы, банки и сумму."}</p>
        )}
      </div>
      <div className="btn-row">
        {product.inStock ? (
          <button
            type="button"
            className="btn btn-primary"
            disabled={!ready}
            onClick={() => {
              cart.add({ slug: product.slug, packKg: pack.kg, qty });
              remember();
              setMessage("Упаковки в корзине.");
            }}
          >
            Положить упаковки в корзину
          </button>
        ) : (
          <p className="muted">Этой позиции нет в наличии. В корзину она не кладётся.</p>
        )}
        <button
          type="button"
          className="btn btn-ghost"
          disabled={!ready}
          onClick={() => {
            remember();
            const params = new URLSearchParams({
              type: "invoice",
              material: product.slug,
              pack: String(pack.kg),
              qty: String(qty),
              area: String(Math.round(result.billable * 100) / 100),
            });
            navigate(`/order?${params.toString()}`);
          }}
        >
          Оформить как заказ
        </button>
      </div>
      {message ? (
        <p className="hint">
          {message} <Link to="/cart">Открыть корзину</Link>
        </p>
      ) : null}
      {compact ? (
        <p>
          <Link to="/calculator">Полный калькулятор с проёмами</Link>
        </p>
      ) : null}
    </div>
  );
}

export function MoneyLines({ lines }: { lines: { name: string; meta: string; qty: number; unitPrice: number | null }[] }) {
  const total = knownTotal(lines);
  return (
    <div className="lines">
      {lines.map((line) => (
        <div key={`${line.name}-${line.meta}`} className="line">
          <div>
            <strong>{line.name}</strong>
            <p className="muted">{line.meta}</p>
          </div>
          <div className="line-qty">
            <span className="muted">× {line.qty}</span>
            <b>{line.unitPrice == null ? "цену подтвердит менеджер" : rub(line.unitPrice * line.qty)}</b>
          </div>
        </div>
      ))}
      <p className="total">
        {total.partial ? "Сумма известных строк" : "Сумма"}: <strong>{rub(total.sum)}</strong>
        {total.partial ? ". Есть строки без цены." : ""}
      </p>
    </div>
  );
}

export function BuyerFields({
  value,
  onChange,
  showDelivery = false,
  showPayment = false,
  showTopic = false,
  showCompany = false,
  commentLabel = "Комментарий",
  topicLabel = "Тема",
  topicOptions,
}: {
  value: CustomerState;
  onChange: (next: CustomerState) => void;
  showDelivery?: boolean;
  showPayment?: boolean;
  showTopic?: boolean;
  showCompany?: boolean;
  commentLabel?: string;
  topicLabel?: string;
  topicOptions?: string[];
}) {
  function set(patch: Partial<CustomerState>) {
    onChange({ ...value, ...patch });
  }
  return (
    <div className="stack">
      <Field label="Имя">
        <input value={value.person} onChange={(event) => set({ person: event.target.value })} autoComplete="name" />
      </Field>
      <div className="fields two">
        <Field label="Телефон">
          <input value={value.phone} onChange={(event) => set({ phone: event.target.value })} inputMode="tel" autoComplete="tel" />
        </Field>
        <Field label="Город">
          <input value={value.city} onChange={(event) => set({ city: event.target.value })} autoComplete="address-level2" />
        </Field>
      </div>
      {showTopic ? (
        <Field label={topicLabel}>
          {topicOptions ? (
            <select value={value.topic} onChange={(event) => set({ topic: event.target.value })}>
              <option value="">Выберите</option>
              {topicOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <input value={value.topic} onChange={(event) => set({ topic: event.target.value })} />
          )}
        </Field>
      ) : null}
      {showCompany ? (
        <Field label="Компания">
          <input value={value.company} onChange={(event) => set({ company: event.target.value })} />
        </Field>
      ) : null}
      {showDelivery ? (
        <>
          <div className="segmented" role="radiogroup" aria-label="Получение">
            <label>
              <input type="radio" checked={value.delivery === "pickup"} onChange={() => set({ delivery: "pickup" })} />
              Самовывоз
            </label>
            <label>
              <input type="radio" checked={value.delivery === "ship"} onChange={() => set({ delivery: "ship" })} />
              Доставка
            </label>
          </div>
          {value.delivery === "pickup" ? (
            <Field label="Точка самовывоза" hint="Адреса демонстрационные.">
              <select value={value.salonId} onChange={(event) => set({ salonId: event.target.value })}>
                {salons.map((salon) => (
                  <option key={salon.id} value={salon.id}>
                    {salon.city} · {salon.name}
                  </option>
                ))}
              </select>
            </Field>
          ) : (
            <p className="muted">Адрес напишите в комментарии. Срок доставки не назначается: правила Crost не переданы.</p>
          )}
        </>
      ) : null}
      {showPayment ? (
        <fieldset className="pay">
          <legend>Оплата</legend>
          <label className="check">
            <input
              type="radio"
              name="payment"
              checked={value.payment === "on-receipt"}
              onChange={() => set({ payment: "on-receipt" })}
            />
            <span>Оплата при получении</span>
          </label>
          <label className="check">
            <input type="radio" name="payment" checked={value.payment === "invoice"} onChange={() => set({ payment: "invoice" })} />
            <span>Счёт</span>
          </label>
          <p className="muted">Оплата картой не подключена. Нужен платёжный провайдер Crost.</p>
        </fieldset>
      ) : null}
      {showPayment && value.payment === "invoice" ? (
        <div className="fields two">
          <Field label="Плательщик">
            <input value={value.company} onChange={(event) => set({ company: event.target.value })} />
          </Field>
          <Field label="Реквизиты">
            <input value={value.requisites} onChange={(event) => set({ requisites: event.target.value })} />
          </Field>
        </div>
      ) : null}
      <Field label={commentLabel}>
        <textarea rows={3} value={value.comment} onChange={(event) => set({ comment: event.target.value })} />
      </Field>
      <Consent checked={value.consent} onChange={(consent) => set({ consent })} />
    </div>
  );
}

export function customerPayload(state: CustomerState) {
  return {
    person: state.person.trim(),
    phone: state.phone.trim(),
    city: state.city.trim(),
    comment: state.comment.trim(),
    delivery: state.delivery,
    salonId: state.salonId,
    company: state.company.trim(),
    requisites: state.requisites.trim(),
    payment: state.payment,
    topic: state.topic.trim(),
  };
}
