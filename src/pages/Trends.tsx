import { Link } from "react-router-dom";
import { productBySlug, trends } from "../data.ts";
import { Crumb, useTitle } from "../ui.tsx";
import { Texture } from "../visuals.tsx";

export function TrendsPage() {
  useTitle("Тренды");
  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Тренды" }]} />
      <h1>Тренды</h1>
      <p className="lead">
        Цвета и фактуры сезона собраны отдельно от базы знаний. Каждая карточка ведёт в эффект, в материал и в заказ образца.
      </p>
      <p className="banner">
        Съёмки сезона не подключены. Шесть сочетаний ниже — демонстрационный каркас, не программа Crost.
      </p>
      <div className="grid-3">
        {trends.map((trend) => (
          <article key={trend.slug} id={trend.slug} className="trend-card">
            <Texture id={trend.texture} label={trend.name} className="trend-visual" />
            <h2>{trend.name}</h2>
            <p>{trend.text}</p>
            <p className="muted">Демонстрационное изображение, не фото фактуры Crost.</p>
            <ul>
              {trend.materialSlugs.map((slug) => {
                const product = productBySlug(slug);
                if (!product) return null;
                return (
                  <li key={slug}>
                    <Link to={`/catalog/${slug}`}>{product.name}</Link>
                  </li>
                );
              })}
            </ul>
            <div className="btn-row">
              <Link to={`/effects/${trend.effectSlug}`}>Эффект</Link>
              <Link to={`/samples?effect=${trend.effectSlug}`}>Заказать образец</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
