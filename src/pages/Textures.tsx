import { Link } from "react-router-dom";
import { productBySlug } from "../data.ts";
import { textureSlots } from "../textures.ts";
import { Crumb, useTitle } from "../ui.tsx";

export function TexturesPage() {
  useTitle("Каталог фактур");
  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Каталог фактур" }]} />
      <p className="kicker">Цифровой формат</p>
      <h1>Каталог фактур</h1>
      <p className="lead">
        Место для каталога фактур в цифровом формате. Карточки ниже — каркас: у каждой есть название, изображение,
        материал, к которому она относится, и цвет или финиш. Сейчас слоты не заполнены и ждут местные образцы.
      </p>
      <div className="grid-4 texture-grid">
        {textureSlots.map((slot) => {
          const product = productBySlug(slot.productSlug);
          return (
            <article key={slot.id} className="texture-card">
              <img src={slot.image} alt="" />
              <p className="kicker">{slot.ready ? "Готово" : "Заполнится позже"}</p>
              <h2>{slot.name}</h2>
              <p>
                Материал:{" "}
                {product ? <Link to={`/catalog/${product.slug}`}>{product.name}</Link> : slot.productSlug}
              </p>
              <p>Цвет / финиш: {slot.finish}</p>
            </article>
          );
        })}
      </div>
      <p className="muted">
        Новую фактуру добавляют в <code>src/textures.ts</code> и кладут файл в <code>public/images/textures/</code>.
      </p>
    </div>
  );
}
