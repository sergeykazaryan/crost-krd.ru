import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { categories, products, zones } from "../data.ts";
import type { CategoryId, ZoneId } from "../types.ts";
import { PageBanner } from "../banner.tsx";
import { media } from "../media.ts";
import { NextStop } from "../components/Story.tsx";
import { Crumb, ProductCard, useTitle } from "../ui.tsx";

export function CatalogPage() {
  useTitle("Каталог");
  const [params, setParams] = useSearchParams();
  const type = params.get("type") ?? "";
  const zone = params.get("zone") ?? "";
  const [query, setQuery] = useState(params.get("q") ?? "");
  const category = categories.find((item) => item.id === type);

  const list = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      if (type && product.category !== type) return false;
      if (zone && !product.zones.includes(zone as ZoneId)) return false;
      if (!needle) return true;
      const hay = `${product.name} ${product.effectLine} ${product.packs.map((pack) => pack.sku).join(" ")}`.toLowerCase();
      return hay.includes(needle);
    });
  }, [query, type, zone]);

  function setFilter(key: "type" | "zone", value: string) {
    const next = new URLSearchParams(params);
    if (!value || params.get(key) === value) next.delete(key);
    else next.set(key, value);
    setParams(next);
  }

  return (
    <>
    <PageBanner title="Каталог" image={media.catalog.banner} badge={media.catalog.badge} />
    <div className="wrap section">
      <Crumb items={[{ label: category?.title ?? "Каталог" }]} />
      <div className="section-head">
        <div>
          <h1>{category?.title ?? "Каталог"}</h1>
          <p className="lead">{category?.text ?? "Банка, эффект, цена упаковки и цена за квадратный метр."}</p>
        </div>
      </div>
      <div className="catalog-layout">
        <aside className="filters">
          <label className="field">
            <span>Поиск</span>
            <input
              value={query}
              placeholder="Имя или артикул"
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <fieldset>
            <legend>Тип</legend>
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                className={type === item.id ? "chip active" : "chip"}
                onClick={() => setFilter("type", item.id as CategoryId)}
              >
                {item.menu}
              </button>
            ))}
          </fieldset>
          <fieldset>
            <legend>Назначение</legend>
            {zones.map((item) => (
              <button
                key={item.id}
                type="button"
                className={zone === item.id ? "chip active" : "chip"}
                onClick={() => setFilter("zone", item.id)}
              >
                {item.title}
              </button>
            ))}
          </fieldset>
          <p className="muted">PDF-каталог не приложен. Сетка его не заменяет и не обещает файл.</p>
        </aside>
        <div>
          <p className="muted">{list.length} позиций · артикулы DEMO</p>
          {list.length === 0 ? <p>По этому фильтру материалов нет.</p> : null}
          <div className="catalog-flow">
            {list.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <NextStop to="/textures">Дальше — фактуры</NextStop>
        </div>
      </div>
    </div>
    </>
  );
}
