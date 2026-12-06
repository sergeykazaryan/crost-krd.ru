import { Link, useParams } from "react-router-dom";
import { effectBySlug, effects, productBySlug } from "../data.ts";
import { fromPricePerSqm, rub } from "../logic.ts";
import { Crumb, EffectCard, useTitle } from "../ui.tsx";
import { CanArt, Texture } from "../visuals.tsx";
import { NotFoundPage } from "./NotFound.tsx";

export function EffectsPage() {
  useTitle("Эффекты");
  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Эффекты" }]} />
      <h1>Эффекты</h1>
      <p className="lead">Сначала стена, потом банка. Цена «от» считается по самой выгодной демонстрационной фасовке.</p>
      <div className="grid-4">
        {effects.map((effect) => (
          <EffectCard key={effect.slug} effect={effect} />
        ))}
      </div>
    </div>
  );
}

export function EffectPage() {
  const { slug } = useParams();
  const effect = effectBySlug(slug);
  const product = productBySlug(effect?.productSlug);
  useTitle(effect?.name ?? "Эффект");
  if (!effect || !product) return <NotFoundPage />;
  const also = effect.also.map((item) => productBySlug(item)).filter((item) => item != null);

  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Эффекты", to: "/effects" }, { label: effect.name }]} />
      <div className="product-layout">
        <Texture id={effect.texture} label={effect.name} className="effect-hero" />
        <div>
          <h1>{effect.name}</h1>
          <p className="lead">{effect.summary}</p>
          <p className="price">от {rub(fromPricePerSqm(product))} / м²</p>
          <p className="muted">Сложность нанесения: метку не поставил Crost. В этой версии она не назначается.</p>
          <article className="inline-product">
            <CanArt texture={product.texture} title={product.name} />
            <div>
              <h2>{product.name}</h2>
              <p>{product.inStock ? "База в наличии" : "Базы нет в наличии"}</p>
              <div className="btn-row">
                <Link className="btn btn-primary" to={`/catalog/${product.slug}`}>
                  Карточка материала
                </Link>
                <Link className="btn btn-ghost" to={`/samples?effect=${effect.slug}`}>
                  Заказать образец
                </Link>
              </div>
            </div>
          </article>
          {also.length > 0 ? (
            <>
              <h2>Соседние материалы</h2>
              <ul>
                {also.map((item) => (
                  <li key={item.slug}>
                    <Link to={`/catalog/${item.slug}`}>{item.name}</Link> — {item.effectLine}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
