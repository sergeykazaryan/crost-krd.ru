import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { effects, productBySlug, products } from "../data.ts";
import { saveOrder } from "../storage.ts";
import type { Product } from "../types.ts";
import {
  BuyerFields,
  Crumb,
  customerPayload,
  emptyCustomer,
  useTitle,
  validateCustomer,
  type CustomerState,
} from "../ui.tsx";
import { Texture } from "../visuals.tsx";

const objectTypes = ["Квартира", "Частный дом", "Общественный интерьер", "Другое"];

function downloadCard(product: Product) {
  const packs = product.packs.map((pack) => `${pack.kg} кг · ${pack.sku}`).join("\n");
  const body = [
    "Crost. Демонстрационная карточка материала",
    "Файл паспорта не приложен. Это текстовая заглушка, не документ завода.",
    "",
    product.name,
    product.summary,
    `Эффект: ${product.effectLine}`,
    `Ограничение: ${product.limit}`,
    "Фасовки:",
    packs,
    "",
    "Расход, цена и состав на сайте помечены как демонстрационные.",
  ].join("\n");
  const url = URL.createObjectURL(new Blob([body], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${product.packs[0]?.sku ?? product.slug}-kartochka.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

export function DesignersPage() {
  useTitle("Дизайнерам");
  const navigate = useNavigate();
  const [picked, setPicked] = useState<string[]>([effects[0].slug]);
  const [visitCustomer, setVisitCustomer] = useState<CustomerState>(emptyCustomer());
  const [projectCustomer, setProjectCustomer] = useState<CustomerState>(emptyCustomer());
  const [visitError, setVisitError] = useState("");
  const [projectError, setProjectError] = useState("");
  const cards = products.filter((item) => item.role === "decor" || item.category === "paint");

  function toggle(slug: string) {
    setPicked((current) => (current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]));
  }

  function submitVisit(event: FormEvent) {
    event.preventDefault();
    if (picked.length === 0) {
      setVisitError("Отметьте хотя бы одну фактуру для выезда.");
      return;
    }
    const problem = validateCustomer(visitCustomer, { delivery: false, payment: false });
    if (problem) {
      setVisitError(problem);
      return;
    }
    const names = picked.map((slug) => effects.find((item) => item.slug === slug)?.name ?? slug).join(", ");
    const saved = saveOrder({
      type: "visit",
      ...customerPayload(visitCustomer),
      lines: [
        {
          name: "Выезд с образцами",
          meta: names,
          qty: 1,
          unitPrice: null,
        },
      ],
      areaNote: "",
    });
    navigate(`/receipt/${saved.id}`);
  }

  function submitProject(event: FormEvent) {
    event.preventDefault();
    const problem = validateCustomer(projectCustomer, { topic: true });
    if (problem) {
      setProjectError(problem);
      return;
    }
    const saved = saveOrder({
      type: "project",
      ...customerPayload(projectCustomer),
      lines: [
        {
          name: `Проект · ${projectCustomer.topic}`,
          meta: projectCustomer.comment.trim() || "Комментарий не указан",
          qty: 1,
          unitPrice: null,
        },
      ],
      areaNote: "",
    });
    navigate(`/receipt/${saved.id}`);
  }

  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Дизайнерам" }]} />
      <h1>Дизайнерам</h1>
      <p className="lead">
        Подбор фактуры для проекта: эффект, карточка состава, образец и выезд. Страница для дизайнера, не для мастера нанесения.
      </p>
      <p className="banner">Фактуры и проекты, которые можно показывать в портфолио, Crost не передал. Ниже демонстрационная сетка.</p>

      <section className="section">
        <h2>Фактуры и эффекты</h2>
        <div className="grid-4">
          {effects.map((effect) => {
            const product = productBySlug(effect.productSlug);
            return (
              <article key={effect.slug} className="trend-card">
                <Texture id={effect.texture} label={effect.name} className="trend-visual" />
                <h3>{effect.name}</h3>
                <p className="muted">{product?.name}</p>
                <div className="btn-row">
                  <Link to={`/effects/${effect.slug}`}>Эффект</Link>
                  {product ? <Link to={`/catalog/${product.slug}`}>Материал</Link> : null}
                  <Link to={`/samples?effect=${effect.slug}`}>Образец</Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section">
        <h2>Карточки материалов</h2>
        <p className="muted">Скачивается текстовая заглушка. PDF паспорта нет.</p>
        <ul className="sheet-list">
          {cards.map((product) => (
            <li key={product.slug}>
              <div>
                <Link to={`/catalog/${product.slug}`}>{product.name}</Link>
                <p className="muted">{product.effectLine}</p>
              </div>
              <button type="button" className="btn btn-ghost" onClick={() => downloadCard(product)}>
                Скачать заглушку
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="section split">
        <form className="panel" onSubmit={submitVisit}>
          <h2>Выезд с образцами</h2>
          <p>В заказ попадают отмеченные фактуры, город и контакты. Стоимость выезда не назначена.</p>
          <fieldset className="checks">
            <legend>Фактуры</legend>
            {effects.map((effect) => (
              <label key={effect.slug} className="check">
                <input type="checkbox" checked={picked.includes(effect.slug)} onChange={() => toggle(effect.slug)} />
                <span>{effect.name}</span>
              </label>
            ))}
          </fieldset>
          <BuyerFields value={visitCustomer} onChange={setVisitCustomer} commentLabel="Комментарий к выезду" />
          {visitError ? <p className="error">{visitError}</p> : null}
          <button className="btn btn-primary" type="submit">
            Оформить выезд
          </button>
        </form>
        <form className="panel" onSubmit={submitProject}>
          <h2>Контакт для проекта</h2>
          <p>Имя, телефон, город, тип объекта и комментарий. Обращение получает номер.</p>
          <BuyerFields
            value={projectCustomer}
            onChange={setProjectCustomer}
            showTopic
            topicLabel="Тип объекта"
            topicOptions={objectTypes}
            commentLabel="Комментарий"
          />
          {projectError ? <p className="error">{projectError}</p> : null}
          <button className="btn btn-primary" type="submit">
            Отправить проект
          </button>
        </form>
      </section>
      <p>
        Мастерам нанесения — отдельный вход: <Link to="/decorators">декораторам</Link>. Образец без выезда:{" "}
        <Link to="/samples">заказ выкраса</Link>.
      </p>
    </div>
  );
}
