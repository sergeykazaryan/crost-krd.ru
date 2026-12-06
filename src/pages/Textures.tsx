import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "../media.ts";
import { productBySlug } from "../data.ts";
import { fromPricePerSqm, rub } from "../logic.ts";
import { textureSlots, type TextureSlot } from "../textures.ts";
import { tryRooms } from "../content/structure.ts";
import { LeadForm } from "../components/LeadForm.tsx";
import { Crumb } from "../ui.tsx";
import { useSeo } from "../seo.ts";

const effects = ["все", "камень", "мрамор", "бетон", "рельеф"] as const;
const roomFilters = ["все", "гостиная", "спальня", "кухня", "ванная", "детская", "фасад"] as const;

export function TexturesPage() {
  useSeo("Каталог фактур", "Фактуры известковых и декоративных покрытий CROST: фильтр по эффекту и комнате, примерка на стену.");
  const [effect, setEffect] = useState<(typeof effects)[number]>("все");
  const [room, setRoom] = useState<(typeof roomFilters)[number]>("все");
  const [picked, setPicked] = useState(textureSlots[0]?.id ?? "");
  const [scene, setScene] = useState<string>(tryRooms[0].id);
  const list = useMemo(
    () => textureSlots.filter((slot) => (effect === "все" || slot.effect === effect) && (room === "все" || slot.rooms.includes(room))),
    [effect, room],
  );
  const active = textureSlots.find((slot) => slot.id === picked) ?? list[0];
  const sceneRoom = tryRooms.find((item) => item.id === scene) ?? tryRooms[0];

  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Каталог фактур" }]} />
      <h1>Каталог фактур</h1>
      <p className="lead">Каркас цифрового каталога. Расход, сложность и часть цен — «уточняется», если их нет в паспорте.</p>
      <div className="btn-row">
        {effects.map((item) => (
          <button key={item} type="button" className={effect === item ? "chip active" : "chip"} onClick={() => setEffect(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="btn-row">
        {roomFilters.map((item) => (
          <button key={item} type="button" className={room === item ? "chip active" : "chip"} onClick={() => setRoom(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="grid-2">
        {list.map((slot) => (
          <TextureCard key={slot.id} slot={slot} picked={picked === slot.id} onPick={() => setPicked(slot.id)} />
        ))}
      </div>
      {list.length === 0 ? <p>По фильтру фактур нет.</p> : null}
      <section className="section">
        <h2>Примерить на стену</h2>
        <p className="muted">Черновик: картинка стены меняется. Настоящий визуализатор будет позже.</p>
        <div className="btn-row">
          {tryRooms.map((item) => (
            <button key={item.id} type="button" className={scene === item.id ? "chip active" : "chip"} onClick={() => setScene(item.id)}>
              {item.title}
            </button>
          ))}
        </div>
        <div className="try-wall">
          <img src={asset(sceneRoom.image)} alt="" />
          {active ? <img className="try-coat" src={active.image} alt="" /> : null}
          <span>{active ? active.name : "Фактура не выбрана"}</span>
        </div>
      </section>
    </div>
  );
}

function TextureCard({ slot, picked, onPick }: { slot: TextureSlot; picked: boolean; onPick: () => void }) {
  const product = productBySlug(slot.productSlug);
  const price = product ? `от ${rub(fromPricePerSqm(product))} / м² (DEMO)` : "уточняется";
  return (
    <article className={picked ? "texture-card picked" : "texture-card"}>
      <button type="button" onClick={onPick}>
        <img src={slot.image} alt="" />
      </button>
      <div className="light-row">
        {slot.lights.map((src) => (
          <img key={src} src={src} alt="Свет: уточняется" />
        ))}
      </div>
      <p className="kicker">{slot.ready ? "Готово" : "Заполнится позже"}</p>
      <h2>{slot.name}</h2>
      <p>Эффект: {slot.effect}</p>
      <p>Основа: {slot.base}</p>
      <p>Расход: {slot.coverage}</p>
      <p>Сложность нанесения: {slot.difficulty}</p>
      <p>Цена: {price}</p>
      <p>
        Материал: {product ? <Link to={`/catalog/${product.slug}`}>{product.name}</Link> : slot.productSlug}
      </p>
      <p>Цвет / финиш: {slot.finish}</p>
      <p>Комнаты: {slot.rooms.join(", ")}</p>
      <LeadForm type="sample" title="Заказать образец" texture={slot.id} material={slot.productSlug} />
    </article>
  );
}
