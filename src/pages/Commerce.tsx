import { useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useCart } from "../cart.tsx";
import { decorProducts, effectBySlug, effects, productBySlug, products, salonById } from "../data.ts";
import {
  findPack,
  knownTotal,
  lineForPack,
  materialLine,
  num,
  orderTypeTitle,
  rub,
  sampleOrderLine,
  systemLines,
  tintOrderLine,
} from "../logic.ts";
import { getOrder, recallCalc, saveOrder } from "../storage.ts";
import type { OrderLine, OrderType } from "../types.ts";
import {
  BuyerFields,
  Calculator,
  Crumb,
  customerPayload,
  emptyCustomer,
  MoneyLines,
  useTitle,
  validateCustomer,
  type CustomerState,
} from "../ui.tsx";
import { NotFoundPage } from "./NotFound.tsx";

function parseNum(value: string): number {
  const normalized = value.replace(",", ".").replace(/\s/g, "");
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

function place(type: OrderType, customer: CustomerState, lines: OrderLine[], areaNote = "") {
  return saveOrder({ type, ...customerPayload(customer), lines, areaNote });
}

export function SamplesPage() {
  useTitle("Образцы");
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [effectSlug, setEffectSlug] = useState(params.get("effect") || effects[0].slug);
  const effect = effectBySlug(effectSlug) ?? effects[0];
  const product = productBySlug(effect.productSlug);
  const [color, setColor] = useState(params.get("color") || product?.palette[0]?.id || "");
  const [qty, setQty] = useState(1);
  const [customer, setCustomer] = useState(emptyCustomer);
  const [error, setError] = useState("");
  const activeColor = product?.palette.some((item) => item.id === color) ? color : product?.palette[0]?.id || "";
  const line = sampleOrderLine(effect.slug, activeColor, qty);

  function submit(event: FormEvent) {
    event.preventDefault();
    const problem = validateCustomer(customer, { delivery: true, payment: true });
    if (!line) {
      setError("Выберите эффект и цвет.");
      return;
    }
    if (problem) {
      setError(problem);
      return;
    }
    navigate(`/receipt/${place("sample", customer, [line]).id}`);
  }

  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Образцы" }]} />
      <h1>Заказ образца</h1>
      <p className="lead">Выкрас с эффектом, цветом и способом получения. Это заказ с составом и суммой, не пустая заявка.</p>
      <p className="banner">Что именно уезжает как образец и его цена, Crost не назначил. Сумма ниже демонстрационная: 1 500 ₽ за планшет.</p>
      <form className="split" onSubmit={submit}>
        <div className="panel">
          <label className="field">
            <span>Эффект</span>
            <select
              value={effect.slug}
              onChange={(event) => {
                setEffectSlug(event.target.value);
                const next = productBySlug(effectBySlug(event.target.value)?.productSlug);
                setColor(next?.palette[0]?.id ?? "");
              }}
            >
              {effects.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Цвет</span>
            <select value={activeColor} onChange={(event) => setColor(event.target.value)}>
              {product?.palette.map((swatch) => (
                <option key={swatch.id} value={swatch.id}>
                  {swatch.name}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Количество планшетов</span>
            <input type="number" min={1} max={20} value={qty} onChange={(event) => setQty(Math.max(1, Number(event.target.value) || 1))} />
          </label>
          {line ? <MoneyLines lines={[line]} /> : null}
          <p className="muted">Материал образца: {product?.name}.</p>
        </div>
        <div className="panel">
          <BuyerFields value={customer} onChange={setCustomer} showDelivery showPayment commentLabel="Адрес и комментарий" />
          {error ? <p className="error">{error}</p> : null}
          <button className="btn btn-primary" type="submit">
            Оформить образец
          </button>
        </div>
      </form>
    </div>
  );
}

export function ColorsPage() {
  useTitle("Колеровка");
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const tintable = products.filter((item) => item.palette.length > 0);
  const [slug, setSlug] = useState(params.get("material") || tintable[0]?.slug || "");
  const product = productBySlug(slug) ?? tintable[0];
  const [color, setColor] = useState(params.get("color") || product?.palette[0]?.id || "");
  const [packKg, setPackKg] = useState(Number(params.get("pack")) || product?.packs[0].kg || 0);
  const [qty, setQty] = useState(1);
  const [customer, setCustomer] = useState(emptyCustomer);
  const [error, setError] = useState("");
  if (!product) return <NotFoundPage />;
  const activeColor = product.palette.some((item) => item.id === color) ? color : product.palette[0].id;
  const pack = findPack(product, packKg) ?? product.packs[0];
  const line = tintOrderLine(product.slug, activeColor, pack.kg, qty);

  function submit(event: FormEvent) {
    event.preventDefault();
    const problem = validateCustomer(customer, { delivery: true, payment: true });
    if (!line) {
      setError("Выберите материал и цвет.");
      return;
    }
    if (problem) {
      setError(problem);
      return;
    }
    navigate(`/receipt/${place("tint", customer, [line]).id}`);
  }

  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Колеровка" }]} />
      <h1>Колеровка</h1>
      <p className="lead">Объём в цвете готовится под заказ. Белая база без колера покупается в каталоге сразу.</p>
      <p className="banner">Веер и формулы Crost не подключены. Доплата за колер в сумму не входит.</p>
      <form className="split" onSubmit={submit}>
        <div className="panel">
          <label className="field">
            <span>Материал</span>
            <select
              value={product.slug}
              onChange={(event) => {
                const next = productBySlug(event.target.value);
                setSlug(event.target.value);
                setColor(next?.palette[0]?.id ?? "");
                setPackKg(next?.packs[0].kg ?? 0);
              }}
            >
              {tintable.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <ul className="palette">
            {product.palette.map((swatch) => (
              <li key={swatch.id}>
                <button type="button" className={swatch.id === activeColor ? "swatch active" : "swatch"} onClick={() => setColor(swatch.id)}>
                  <span style={{ background: swatch.hex }} />
                  {swatch.name}
                </button>
              </li>
            ))}
          </ul>
          <label className="field">
            <span>Фасовка</span>
            <select value={pack.kg} onChange={(event) => setPackKg(Number(event.target.value))}>
              {product.packs.map((item) => (
                <option key={item.sku} value={item.kg}>
                  {item.kg} кг · {rub(item.price)} · {item.sku}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Количество</span>
            <input type="number" min={1} max={99} value={qty} onChange={(event) => setQty(Math.max(1, Number(event.target.value) || 1))} />
          </label>
          {line ? <MoneyLines lines={[line]} /> : null}
          <p>
            <Link to={`/catalog/${product.slug}`}>Купить белую базу без колера</Link>
          </p>
        </div>
        <div className="panel">
          <BuyerFields value={customer} onChange={setCustomer} showDelivery showPayment commentLabel="Адрес и комментарий" />
          {error ? <p className="error">{error}</p> : null}
          <button className="btn btn-primary" type="submit">
            Заказать колерованный объём
          </button>
        </div>
      </form>
    </div>
  );
}

export function SystemPage() {
  useTitle("Система покрытия");
  const [params] = useSearchParams();
  const cart = useCart();
  const navigate = useNavigate();
  const decors = decorProducts();
  const [slug, setSlug] = useState(params.get("material") || decors[0]?.slug || "");
  const decor = productBySlug(slug);
  const primer = productBySlug(decor?.primerSlug);
  const protection = productBySlug(decor?.protectionSlug);
  const [area, setArea] = useState(params.get("area") || "");
  const [reserve, setReserve] = useState(true);
  const [primerPack, setPrimerPack] = useState(primer?.packs[0].kg ?? 0);
  const [decorPack, setDecorPack] = useState(decor?.packs[0].kg ?? 0);
  const [protectionPack, setProtectionPack] = useState(protection?.packs[0].kg ?? 0);
  const [note, setNote] = useState("");

  const built = decor
    ? systemLines(decor.slug, parseNum(area), reserve, {
        primer: primerPack,
        decor: decorPack,
        protection: protectionPack,
      })
    : { lines: [], cart: [], error: "Выберите декоративный слой.", areaNote: "" };
  const blocked = built.cart.some((line) => productBySlug(line.slug)?.inStock === false);

  function retarget(nextSlug: string) {
    const next = productBySlug(nextSlug);
    setSlug(nextSlug);
    setPrimerPack(productBySlug(next?.primerSlug)?.packs[0].kg ?? 0);
    setDecorPack(next?.packs[0].kg ?? 0);
    setProtectionPack(productBySlug(next?.protectionSlug)?.packs[0].kg ?? 0);
  }

  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Система покрытия" }]} />
      <h1>Грунт, декор и защита</h1>
      <p className="lead">Три слоя одной системы на одну площадь. Комплект кладётся в корзину целиком или уходит в заказ.</p>
      <div className="split">
        <div className="panel">
          <label className="field">
            <span>Декоративный слой</span>
            <select value={slug} onChange={(event) => retarget(event.target.value)}>
              {decors.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          {primer && protection && decor ? (
            <ul className="system-links">
              <li>
                Грунт: <Link to={`/catalog/${primer.slug}`}>{primer.name}</Link>
              </li>
              <li>
                Декор: <Link to={`/catalog/${decor.slug}`}>{decor.name}</Link>
              </li>
              <li>
                Защита: <Link to={`/catalog/${protection.slug}`}>{protection.name}</Link>
              </li>
            </ul>
          ) : null}
          <label className="field">
            <span>Площадь, м²</span>
            <input value={area} inputMode="decimal" onChange={(event) => setArea(event.target.value)} />
          </label>
          <label className="check">
            <input type="checkbox" checked={reserve} onChange={(event) => setReserve(event.target.checked)} />
            <span>Запас 10%</span>
          </label>
          {primer ? (
            <PackSelect label="Фасовка грунта" productSlug={primer.slug} value={primerPack} onChange={setPrimerPack} />
          ) : null}
          {decor ? <PackSelect label="Фасовка декора" productSlug={decor.slug} value={decorPack} onChange={setDecorPack} /> : null}
          {protection ? (
            <PackSelect label="Фасовка защиты" productSlug={protection.slug} value={protectionPack} onChange={setProtectionPack} />
          ) : null}
        </div>
        <div className="panel">
          {built.error ? <p>{built.error}</p> : <MoneyLines lines={built.lines} />}
          <div className="btn-row">
            <button
              type="button"
              className="btn btn-primary"
              disabled={Boolean(built.error) || blocked}
              onClick={() => {
                built.cart.forEach((line) => cart.add(line));
                setNote("Комплект в корзине.");
              }}
            >
              Положить комплект в корзину
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              disabled={Boolean(built.error)}
              onClick={() => {
                const query = new URLSearchParams({
                  type: "system",
                  material: slug,
                  area: String(parseNum(area)),
                  reserve: reserve ? "1" : "0",
                  primerPack: String(primerPack),
                  decorPack: String(decorPack),
                  protectPack: String(protectionPack),
                });
                navigate(`/order?${query.toString()}`);
              }}
            >
              Оформить заказ
            </button>
          </div>
          {blocked ? <p className="muted">В комплекте есть позиция не в наличии. Её нельзя положить в корзину, заказ доступен.</p> : null}
          {note ? (
            <p className="hint">
              {note} <Link to="/cart">Открыть корзину</Link>
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function PackSelect({
  label,
  productSlug,
  value,
  onChange,
}: {
  label: string;
  productSlug: string;
  value: number;
  onChange: (value: number) => void;
}) {
  const product = productBySlug(productSlug);
  if (!product) return null;
  const current = product.packs.some((pack) => pack.kg === value) ? value : product.packs[0].kg;
  return (
    <label className="field">
      <span>{label}</span>
      <select value={current} onChange={(event) => onChange(Number(event.target.value))}>
        {product.packs.map((pack) => (
          <option key={pack.sku} value={pack.kg}>
            {pack.kg} кг · {rub(pack.price)}
          </option>
        ))}
      </select>
    </label>
  );
}

export function CalculatorPage() {
  useTitle("Калькулятор");
  const [params] = useSearchParams();
  return (
    <div className="wrap section narrow">
      <Crumb items={[{ label: "Калькулятор" }]} />
      <h1>Калькулятор расхода</h1>
      <p className="lead">Площадь, проёмы и запас 10% переводятся в килограммы, упаковки и сумму.</p>
      <Calculator initialSlug={params.get("material") || undefined} />
    </div>
  );
}

export function CartPage() {
  useTitle("Корзина");
  const cart = useCart();
  const memory = recallCalc();
  const remembered = productBySlug(memory?.slug);
  const rows = cart.lines
    .map((line) => {
      const product = productBySlug(line.slug);
      const pack = product ? findPack(product, line.packKg) : undefined;
      if (!product || !pack) return null;
      return { line, product, pack };
    })
    .filter((row) => row != null);
  const sum = rows.reduce((total, row) => total + row.pack.price * row.line.qty, 0);
  const weight = rows.reduce((total, row) => total + row.pack.kg * row.line.qty, 0);

  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Корзина" }]} />
      <h1>Корзина</h1>
      {rows.length === 0 ? (
        <p>
          Корзина пуста. <Link to="/catalog">Перейти в каталог</Link>
        </p>
      ) : (
        <>
          {rows.map((row) => (
            <div key={`${row.product.slug}-${row.pack.kg}`} className="line">
              <div>
                <strong>
                  <Link to={`/catalog/${row.product.slug}`}>{row.product.name}</Link>
                </strong>
                <p className="muted">
                  {row.pack.kg} кг · {row.pack.sku} · {rub(row.pack.price)}
                </p>
              </div>
              <div className="line-qty">
                <input
                  type="number"
                  min={1}
                  max={999}
                  value={row.line.qty}
                  aria-label={`Количество ${row.product.name}`}
                  onChange={(event) => cart.setQty(row.product.slug, row.pack.kg, Number(event.target.value) || 1)}
                />
                <b>{rub(row.pack.price * row.line.qty)}</b>
                <button type="button" className="text-button" onClick={() => cart.remove(row.product.slug, row.pack.kg)}>
                  Удалить
                </button>
              </div>
            </div>
          ))}
          <p className="total">
            {num(weight, 2)} кг · <strong>{rub(sum)}</strong>
          </p>
          {remembered && memory ? (
            <p className="muted">
              Последний расчёт: {remembered.name}, {memory.areaLabel}, {memory.qty} уп. по {memory.packKg} кг.{" "}
              <Link to="/calculator">Открыть калькулятор</Link>
            </p>
          ) : (
            <p>
              <Link to="/calculator">Посчитать площадь</Link>
            </p>
          )}
          <Link className="btn btn-primary" to="/checkout">
            Оформить покупку
          </Link>
        </>
      )}
    </div>
  );
}

export function CheckoutPage() {
  useTitle("Оформление покупки");
  const cart = useCart();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(emptyCustomer);
  const [error, setError] = useState("");
  const lines = cart.lines
    .map((line) => {
      const product = productBySlug(line.slug);
      const pack = product ? findPack(product, line.packKg) : undefined;
      if (!product || !pack || !product.inStock) return null;
      return lineForPack(product, pack, line.qty, "в наличии");
    })
    .filter((line) => line != null);

  function submit(event: FormEvent) {
    event.preventDefault();
    const problem = validateCustomer(customer, { delivery: true, payment: true });
    if (lines.length === 0) {
      setError("В корзине нет позиций в наличии.");
      return;
    }
    if (problem) {
      setError(problem);
      return;
    }
    const saved = place("purchase", customer, lines);
    cart.clear();
    navigate(`/receipt/${saved.id}`);
  }

  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Корзина", to: "/cart" }, { label: "Покупка" }]} />
      <h1>Покупка</h1>
      {lines.length === 0 ? (
        <p>
          Сначала положите товар в <Link to="/cart">корзину</Link>.
        </p>
      ) : (
        <form className="split" onSubmit={submit}>
          <MoneyLines lines={lines} />
          <div className="panel">
            <BuyerFields value={customer} onChange={setCustomer} showDelivery showPayment commentLabel="Адрес и комментарий" />
            {error ? <p className="error">{error}</p> : null}
            <button className="btn btn-primary" type="submit">
              Подтвердить покупку
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

const commercialTypes = ["sample", "tint", "system", "invoice"] as const;

export function OrderPage() {
  useTitle("Заказ");
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const requested = params.get("type") || "invoice";
  const [type, setType] = useState<(typeof commercialTypes)[number]>(
    commercialTypes.includes(requested as (typeof commercialTypes)[number]) ? (requested as (typeof commercialTypes)[number]) : "invoice",
  );
  const [effectSlug, setEffectSlug] = useState(params.get("effect") || effects[0].slug);
  const tintable = products.filter((item) => item.palette.length > 0);
  const [material, setMaterial] = useState(params.get("material") || decorProducts()[0]?.slug || "");
  const product = productBySlug(material);
  const [color, setColor] = useState(params.get("color") || product?.palette[0]?.id || "");
  const [packKg, setPackKg] = useState(Number(params.get("pack")) || product?.packs[0].kg || 0);
  const [qty, setQty] = useState(Math.max(1, Number(params.get("qty")) || 1));
  const area = params.get("area") || "";
  const [reserve] = useState(params.get("reserve") !== "0");
  const [primerPack] = useState(Number(params.get("primerPack")) || productBySlug(product?.primerSlug)?.packs[0].kg || 0);
  const [decorPack] = useState(Number(params.get("decorPack")) || product?.packs[0].kg || 0);
  const [protectPack] = useState(Number(params.get("protectPack")) || productBySlug(product?.protectionSlug)?.packs[0].kg || 0);
  const [customer, setCustomer] = useState<CustomerState>({
    ...emptyCustomer(),
    payment: requested === "invoice" ? "invoice" : "on-receipt",
  });
  const [error, setError] = useState("");

  const draft = useMemo(() => buildDraft(), [type, effectSlug, material, color, packKg, qty, area, reserve, primerPack, decorPack, protectPack]);

  function buildDraft(): { lines: OrderLine[]; areaNote: string; error: string } {
    if (type === "sample") {
      const effect = effectBySlug(effectSlug);
      const base = productBySlug(effect?.productSlug);
      const colorId = base?.palette.some((item) => item.id === color) ? color : base?.palette[0]?.id || "";
      const line = effect ? sampleOrderLine(effect.slug, colorId, qty) : null;
      return line ? { lines: [line], areaNote: "", error: "" } : { lines: [], areaNote: "", error: "Не выбран образец." };
    }
    if (type === "tint") {
      const base = productBySlug(material);
      const colorId = base?.palette.some((item) => item.id === color) ? color : base?.palette[0]?.id || "";
      const line = tintOrderLine(material, colorId, packKg, qty);
      return line ? { lines: [line], areaNote: "", error: "" } : { lines: [], areaNote: "", error: "У материала нет палитры." };
    }
    if (type === "system") {
      return systemLines(material, parseNum(area), reserve, { primer: primerPack, decor: decorPack, protection: protectPack });
    }
    const line = materialLine(material, packKg, qty, area ? `площадь ${area} м²` : "счёт");
    return line ? { lines: [line], areaNote: area ? `${area} м²` : "", error: "" } : { lines: [], areaNote: "", error: "Не выбран материал." };
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const ready = type === "invoice" ? { ...customer, payment: "invoice" as const } : customer;
    const problem = validateCustomer(ready, { delivery: true, payment: true });
    if (draft.error || draft.lines.length === 0) {
      setError(draft.error || "Состав заказа пуст.");
      return;
    }
    if (problem) {
      setError(problem);
      return;
    }
    navigate(`/receipt/${place(type, ready, draft.lines, draft.areaNote).id}`);
  }

  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Заказ" }]} />
      <h1>Заказ</h1>
      <p className="lead">Тип выбирается явно. Сумма считается там, где цена уже есть.</p>
      <form className="split" onSubmit={submit}>
        <div className="panel">
          <fieldset className="checks">
            <legend>Тип заказа</legend>
            {commercialTypes.map((item) => (
              <label key={item} className="check">
                <input type="radio" name="order-type" checked={type === item} onChange={() => setType(item)} />
                <span>{orderTypeTitle(item)}</span>
              </label>
            ))}
          </fieldset>
          {type === "sample" ? (
            <label className="field">
              <span>Эффект</span>
              <select value={effectSlug} onChange={(event) => setEffectSlug(event.target.value)}>
                {effects.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <label className="field">
              <span>Материал</span>
              <select value={material} onChange={(event) => setMaterial(event.target.value)}>
                {(type === "tint" ? tintable : products).map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          {type === "sample" || type === "tint" ? (
            <label className="field">
              <span>Цвет</span>
              <select value={color} onChange={(event) => setColor(event.target.value)}>
                {(type === "sample" ? productBySlug(effectBySlug(effectSlug)?.productSlug) : productBySlug(material))?.palette.map((swatch) => (
                  <option key={swatch.id} value={swatch.id}>
                    {swatch.name}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          {type !== "system" && type !== "sample" ? (
            <label className="field">
              <span>Фасовка</span>
              <select value={packKg} onChange={(event) => setPackKg(Number(event.target.value))}>
                {productBySlug(material)?.packs.map((pack) => (
                  <option key={pack.sku} value={pack.kg}>
                    {pack.kg} кг · {rub(pack.price)}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          {type !== "system" ? (
            <label className="field">
              <span>Количество</span>
              <input type="number" min={1} max={99} value={qty} onChange={(event) => setQty(Math.max(1, Number(event.target.value) || 1))} />
            </label>
          ) : (
            <p className="muted">Площадь комплекта: {area || "не указана"} м². Состав собран на странице системы.</p>
          )}
          {draft.error ? <p className="error">{draft.error}</p> : <MoneyLines lines={draft.lines} />}
        </div>
        <div className="panel">
          <BuyerFields
            value={type === "invoice" ? { ...customer, payment: "invoice" } : customer}
            onChange={setCustomer}
            showDelivery
            showPayment
            commentLabel="Адрес и комментарий"
          />
          {type === "invoice" ? <p className="muted">Для счёта нужны плательщик и реквизиты. Оплата картой недоступна.</p> : null}
          {error ? <p className="error">{error}</p> : null}
          <button className="btn btn-primary" type="submit">
            Подтвердить заказ
          </button>
        </div>
      </form>
    </div>
  );
}

export function ReceiptPage() {
  const { id } = useParams();
  const order = getOrder(id);
  useTitle(order ? order.id : "Заказ");
  if (!order) return <NotFoundPage />;
  const total = knownTotal(order.lines);
  const salon = salonById(order.salonId);
  return (
    <div className="wrap section narrow">
      <p className="kicker">{orderTypeTitle(order.type)}</p>
      <h1>Номер {order.id}</h1>
      <p className="banner">
        Заказ сохранён только в этом браузере и никуда не отправлен. Срок доставки не назначен: правила Crost не переданы.
      </p>
      <MoneyLines lines={order.lines} />
      {order.areaNote ? <p>Площадь: {order.areaNote}</p> : null}
      <dl className="specs">
        <div>
          <dt>Имя</dt>
          <dd>{order.person}</dd>
        </div>
        <div>
          <dt>Телефон</dt>
          <dd>{order.phone}</dd>
        </div>
        <div>
          <dt>Город</dt>
          <dd>{order.city}</dd>
        </div>
        {order.delivery ? (
          <div>
            <dt>Получение</dt>
            <dd>{order.delivery === "pickup" ? `Самовывоз · ${salon?.name ?? "точка не выбрана"}` : "Доставка, срок не назначен"}</dd>
          </div>
        ) : null}
        {order.payment ? (
          <div>
            <dt>Оплата</dt>
            <dd>{order.payment === "invoice" ? "Счёт" : "При получении"}</dd>
          </div>
        ) : null}
        {order.company ? (
          <div>
            <dt>Плательщик</dt>
            <dd>
              {order.company}
              {order.requisites ? ` · ${order.requisites}` : ""}
            </dd>
          </div>
        ) : null}
        {order.topic ? (
          <div>
            <dt>Тема</dt>
            <dd>{order.topic}</dd>
          </div>
        ) : null}
        {order.comment ? (
          <div>
            <dt>Комментарий</dt>
            <dd>{order.comment}</dd>
          </div>
        ) : null}
      </dl>
      <p className="muted">
        {new Date(order.createdAt).toLocaleString("ru-RU")}
        {total.partial ? " · часть строк без цены" : ""}
      </p>
      <Link to="/catalog">Вернуться в каталог</Link>
    </div>
  );
}
