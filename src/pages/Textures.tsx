import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { productBySlug } from "../data.ts";
import { galleryFrame } from "../media.ts";
import { textureSlots, type TextureSlot } from "../textures.ts";
import { NextStop, Reveal } from "../components/Story.tsx";
import { Crumb } from "../ui.tsx";
import { useSeo } from "../seo.ts";

const effects = ["все", "камень", "мрамор", "бетон", "рельеф"] as const;

const fileOf: Record<string, string> = {
  "slot-01": "close",
  "slot-02": "sand",
  "slot-03": "marble",
  "slot-04": "blush",
};

export function TexturesPage() {
  useSeo("Каталог фактур", "Фактуры известковых и декоративных покрытий CROST.");
  const [effect, setEffect] = useState<(typeof effects)[number]>("все");
  const list = useMemo(() => textureSlots.filter((slot) => effect === "все" || slot.effect === effect), [effect]);

  return (
    <article>
      <div className="story-passage">
        <Crumb items={[{ label: "Каталог фактур" }]} />
        <h1>Фактуры</h1>
        <p className="lead">Смотрите слой вблизи. Расход и сложность нанесения — «уточняется», пока нет паспорта.</p>
        <p className="filter-line">
          {effects.map((item) => (
            <button key={item} type="button" className={effect === item ? "chip active" : "chip"} onClick={() => setEffect(item)}>
              {item}
            </button>
          ))}
        </p>
      </div>
      {list.map((slot) => (
        <Reveal key={slot.id}>
          <TexturePassage slot={slot} />
        </Reveal>
      ))}
      {list.length === 0 ? <p className="story-passage">По этому слову фактур нет.</p> : null}
      <div className="story-passage">
        <NextStop to="/projects">Дальше — интерьеры</NextStop>
      </div>
    </article>
  );
}

function TexturePassage({ slot }: { slot: TextureSlot }) {
  const product = productBySlug(slot.productSlug);
  const file = fileOf[slot.id] ?? "close";
  const frame = galleryFrame(file);
  return (
    <section>
      <figure className="story-bleed" style={{ ["--frame" as string]: `${frame}px` }}>
        <img className="story-photo" src={slot.image} alt={slot.name} />
      </figure>
      <div className="story-passage">
        <p className="kicker">{slot.effect}</p>
        <h2>{slot.name}</h2>
        <p>
          Основа: {slot.base}. Расход: {slot.coverage}. Сложность: {slot.difficulty}. Комнаты: {slot.rooms.join(", ")}.
        </p>
        {product ? (
          <p>
            <Link to={`/catalog/${product.slug}`}>{product.name}</Link>
          </p>
        ) : null}
      </div>
    </section>
  );
}
