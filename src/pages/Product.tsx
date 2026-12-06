import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../cart.tsx";
import {
  articlesFor,
  categoryById,
  certificates,
  productBySlug,
  products,
} from "../data.ts";
import { findPack, fromPricePerSqm, packPricePerSqm, rub } from "../logic.ts";
import { Calculator, Crumb, useTitle, ZoneText } from "../ui.tsx";
import { NextStop } from "../components/Story.tsx";
import { ProductTabs } from "./Hubs.tsx";
import { Gallery, VideoSlot } from "../visuals.tsx";
import { NotFoundPage } from "./NotFound.tsx";

export function ProductPage() {
  const { slug } = useParams();
  const product = productBySlug(slug);
  const cart = useCart();
  const [packKg, setPackKg] = useState(product?.packs[0].kg ?? 0);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!product) return;
    setPackKg(product.packs[0].kg);
    setQty(1);
    setNote("");
  }, [product]);

  useTitle(product?.name ?? "Материал");
  if (!product) return <NotFoundPage />;

  const pack = findPack(product, packKg) ?? product.packs[0];
  const primer = productBySlug(product.primerSlug);
  const protection = productBySlug(product.protectionSlug);
  const usedAsPrimer = products.filter((item) => item.primerSlug === product.slug);
  const usedAsProtection = products.filter((item) => item.protectionSlug === product.slug);
  const docs = certificates.filter((item) => item.linked);
  const reading = articlesFor(product.slug);

  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Каталог", to: "/catalog" }, { label: product.name }]} />
      <div className="product-layout">
        <Gallery product={product} />
        <div className="buybox">
          <p className="kicker">{categoryById[product.category].title}</p>
          <h1>{product.name}</h1>
          <p>{product.summary}</p>
          <p>
            Эффект: {product.effectSlug ? <Link to={`/effects/${product.effectSlug}`}>{product.effectLine}</Link> : product.effectLine}
          </p>
          <ZoneText product={product} />
          <p className={product.inStock ? "stock in" : "stock out"}>{product.inStock ? "В наличии" : "Нет в наличии, только заказ"}</p>
          <fieldset className="packs">
            <legend>Фасовка</legend>
            {product.packs.map((item) => (
              <label key={item.sku} className={item.kg === pack.kg ? "pack active" : "pack"}>
                <input
                  type="radio"
                  name="pack"
                  checked={item.kg === pack.kg}
                  onChange={() => setPackKg(item.kg)}
                />
                <span>
                  <strong>
                    {item.kg} кг · {rub(item.price)}
                  </strong>
                  <small>
                    {rub(packPricePerSqm(product, item))} / м² · {item.sku}
                  </small>
                </span>
              </label>
            ))}
          </fieldset>
          <p className="price">
            от {rub(fromPricePerSqm(product))} / м²
          </p>
          {product.inStock ? (
            <div className="qty-row">
              <label>
                Количество
                <input
                  type="number"
                  min={1}
                  max={99}
                  value={qty}
                  onChange={(event) => setQty(Math.max(1, Math.min(99, Number(event.target.value) || 1)))}
                />
              </label>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  cart.add({ slug: product.slug, packKg: pack.kg, qty });
                  setNote("Добавлено в корзину");
                }}
              >
                В корзину
              </button>
            </div>
          ) : (
            <Link className="btn btn-primary" to={`/order?type=invoice&material=${product.slug}&pack=${pack.kg}&qty=1`}>
              Заказать
            </Link>
          )}
          {product.effectSlug ? (
            <p>
              <Link to={`/samples?effect=${product.effectSlug}`}>Образец этой фактуры</Link>
              {product.palette.length > 0 ? (
                <>
                  {" · "}
                  <Link to={`/colors?material=${product.slug}`}>колеровка</Link>
                </>
              ) : null}
            </p>
          ) : null}
          {note ? (
            <p className="hint">
              {note}. <Link to="/cart">Перейти в корзину</Link>
            </p>
          ) : null}
          <p className="muted">Сравнение двух-трёх материалов в этой версии не подключено.</p>
        </div>
      </div>

      <VideoSlot texture={product.texture} name={product.name} />
      <p>
        <Link to="/knowledge/video">Список материалов без ролика</Link>
      </p>

      <section className="section">
        <h2>Свойства</h2>
        <p className="banner">Технический блок демонстрационный. Паспорт и технологическая карта Crost не подставлены.</p>
        <dl className="specs">
          <div>
            <dt>Основа</dt>
            <dd>{categoryById[product.category].menu}</dd>
          </div>
          <div>
            <dt>Фракция</dt>
            <dd>{product.fraction ?? "Не передана"}</dd>
          </div>
          <div>
            <dt>Расход</dt>
            <dd>{product.consumption} кг/м², демонстрационный</dd>
          </div>
          <div>
            <dt>Слои</dt>
            <dd>{product.layers ?? "Не переданы"}</dd>
          </div>
          <div>
            <dt>Сушка</dt>
            <dd>{product.drying ?? "Не передана"}</dd>
          </div>
          <div>
            <dt>Чем защищать</dt>
            <dd>{protection ? <Link to={`/catalog/${protection.slug}`}>{protection.name}</Link> : "Слой сам является защитой или финишем"}</dd>
          </div>
          <div>
            <dt>Упаковки</dt>
            <dd>{product.packs.map((item) => `${item.kg} кг`).join(", ")}</dd>
          </div>
          <div>
            <dt>Состав</dt>
            <dd>{product.composition ?? "Не передан"}</dd>
          </div>
          <div>
            <dt>Класс пожарной безопасности</dt>
            <dd>{product.fireClass ?? "Не передан"}</dd>
          </div>
        </dl>
      </section>

      <section className="section">
        <h2>Применение</h2>
        <p className="muted">Короткий конспект витрины, не технологическая карта.</p>
        <ol className="steps">
          {product.application.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2>Палитра</h2>
        {product.palette.length === 0 ? (
          <p>У этой позиции нет выкрасов: её покупают как есть. Веер Crost не подключён.</p>
        ) : (
          <>
            <p className="muted">Демонстрационные выкрасы, не веер Crost. Колерованный объём готовится заказом.</p>
            <ul className="palette">
              {product.palette.map((swatch) => (
                <li key={swatch.id}>
                  <span style={{ background: swatch.hex }} />
                  {swatch.name}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section className="section">
        <h2>Система</h2>
        {primer && protection ? (
          <p>
            Грунт: <Link to={`/catalog/${primer.slug}`}>{primer.name}</Link>. Защита:{" "}
            <Link to={`/catalog/${protection.slug}`}>{protection.name}</Link>.{" "}
            <Link to={`/system?material=${product.slug}`}>Собрать комплект на площадь</Link>
          </p>
        ) : (
          <p>
            {usedAsPrimer.length > 0
              ? `Этот грунт стоит под: ${usedAsPrimer.map((item) => item.name).join(", ")}.`
              : null}{" "}
            {usedAsProtection.length > 0
              ? `Этой защитой закрывают: ${usedAsProtection.map((item) => item.name).join(", ")}.`
              : null}
          </p>
        )}
      </section>

      <section className="section">
        <h2>Калькулятор этой банки</h2>
        <Calculator lockedSlug={product.slug} />
      </section>

      <ProductTabs name={product.name} slug={product.slug} consumption={product.consumption} packs={product.packs} />

      <section className="section">
        <h2>Документы</h2>
        <ul>
          {docs.map((doc) => (
            <li key={doc.id}>
              <Link to={`/certificates#${doc.id}`}>{doc.type}</Link> — файл не приложен
            </li>
          ))}
        </ul>
      </section>

      {reading.length > 0 ? (
        <section className="section">
          <h2>В базе знаний</h2>
          <ul>
            {reading.map((article) => (
              <li key={article.slug}>
                <Link to={`/knowledge/${article.slug}`}>{article.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <NextStop to="/textures">К другим фактурам</NextStop>
    </div>
  );
}
