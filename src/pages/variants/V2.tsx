import { Link, useLocation } from "react-router-dom";
import "@fontsource/literata/400.css";
import { LeadForm } from "../../components/LeadForm.tsx";
import { frame, Illu, Onward, price, Shell, ShowroomClose, Wide } from "./shell.tsx";
import { useTitle } from "../../ui.tsx";

const rooms = [
  ["living", "Гостиная", "Marmo", "izvestkovyy-marmorino", frame.sunset, "Тёплый камень"],
  ["bedroom", "Спальня", "Veneziana Lime", "izvestkovaya-venetsianka", frame.window, "Тихий шёлк"],
  ["kitchen", "Кухня", "Travertin", "izvestkovyy-travertin", frame.bath, "Графит"],
] as const;

const ideas = {
  "krd-012": rooms[0],
  "krd-018": rooms[1],
  "krd-021": rooms[2],
} as const;

export function V2Home() {
  useTitle("2 · Идеи с ценой");
  const [, title, effect, slug, src, color] = rooms[0];
  return (
    <Shell tone="v2">
      <section className="v2-stage">
        <img src={src} alt="" />
        <div className="v2-cap">
          <p className="v2-code">КРД-012</p>
          <h1>
            {title} · {effect}
          </h1>
          <p>
            Цвет {color}. <span className="v2-price">{price(slug)}</span>
          </p>
          <Illu />
          <Onward to={`/v2/idea/krd-012`}>Смотреть эту стену</Onward>
        </div>
      </section>
      <section>
        {rooms.map(([room, name, fx, product, image]) => (
          <article key={room} className="v2-room" style={{ backgroundImage: `url(${image})` }}>
            <Link to={`/v2/room/${room}`}>
              <span className="kicker">Комната</span>
              <strong>{name}</strong>
              <span>
                {fx} · {price(product)}
              </span>
              <Illu />
            </Link>
          </article>
        ))}
      </section>
      <section className="v-prose">
        <p className="kicker">Одна стена, три эффекта</p>
        <p>Та же комната читается иначе в Travertin, Marmo и Relief. Прокрутка сменяет кадр, не кнопку.</p>
        <Wide src={frame.stone} alt="Травертин" />
        <p>Travertin. {price("izvestkovyy-travertin")}.</p>
        <Wide src={frame.tile} alt="Мраморная фактура" />
        <p>Marmo. {price("izvestkovyy-marmorino")}.</p>
        <Wide src={frame.lime} alt="Рельеф" />
        <p>Relief. {price("akrilovyy-pesok")}.</p>
        <p>
          Почему известь: <Link to="/knowledge/lime/why">дышит</Link>, минеральный слой, цвет в массе, ремонт тем же составом.
        </p>
        <p>Объекты Краснодара и края — съёмка уточняется. Пока это иллюстрации известковых стен.</p>
        <Onward to="/v2/request">Хочу такую стену</Onward>
      </section>
      <ShowroomClose />
    </Shell>
  );
}

export function V2Room() {
  const id = useLocation().pathname.split("/").filter(Boolean).pop();
  const room = rooms.find((item) => item[0] === id);
  useTitle(room ? room[1] : "Комната");
  if (!room) {
    return (
      <Shell tone="v2">
        <section className="v-prose">
          <h1>Комната не выбрана</h1>
          <Onward to="/v2">К идеям</Onward>
        </section>
      </Shell>
    );
  }
  const [, title, effect, slug, src, color] = room;
  const code = room[0] === "living" ? "krd-012" : room[0] === "bedroom" ? "krd-018" : "krd-021";
  return (
    <Shell tone="v2">
      <Wide src={src} alt="" />
      <section className="v-prose">
        <p className="kicker">{title}</p>
        <h1>
          {effect}, цвет {color}
        </h1>
        <p className="v2-price">{price(slug)}</p>
        <p>Стена для этой комнаты, не банка. Система слоёв — на карточке идеи.</p>
        <Illu />
        <Onward to={`/v2/idea/${code}`}>Карточка идеи с ценой</Onward>
      </section>
    </Shell>
  );
}

export function V2Idea() {
  const code = useLocation().pathname.split("/").filter(Boolean).pop() ?? "";
  const idea = ideas[code as keyof typeof ideas];
  useTitle(code.toUpperCase());
  if (!idea) {
    return (
      <Shell tone="v2">
        <section className="v-prose">
          <h1>Идея не найдена</h1>
          <Onward to="/v2">К идеям</Onward>
        </section>
      </Shell>
    );
  }
  const [, title, effect, slug, src, color] = idea;
  return (
    <Shell tone="v2">
      <Wide src={src} alt="" />
      <section className="v-prose">
        <p className="v2-code">{code.toUpperCase()}</p>
        <h1>
          {title} · {effect}
        </h1>
        <p>Цвет {color}.</p>
        <p className="v2-price">{price(slug)}</p>
        <h2>Описание</h2>
        <p>Готовая стена: эффект, цвет и примерная цена материала за метр. Работа мастера — уточняется.</p>
        <h2>Система</h2>
        <dl className="v2-facts">
          <div>
            <dt>Грунт</dt>
            <dd>Primer Lime</dd>
          </div>
          <div>
            <dt>Слои</dt>
            <dd>уточняется</dd>
          </div>
          <div>
            <dt>Расход</dt>
            <dd>уточняется, кг/м²</dd>
          </div>
          <div>
            <dt>Инструмент</dt>
            <dd>кельма</dd>
          </div>
        </dl>
        <p>
          <Link to="/knowledge/lime/texture">Статья о выборе фактуры</Link>
          {" · техкарта PDF — уточняется."}
        </p>
        <Illu />
        <Onward to={`/v2/request?idea=${code}`}>Хочу такую стену</Onward>
      </section>
    </Shell>
  );
}

export function V2Request() {
  const idea = new URLSearchParams(useLocation().search).get("idea") ?? "";
  useTitle("Заявка на стену");
  return (
    <Shell tone="v2">
      <section className="v-prose">
        <p className="kicker">{idea ? idea.toUpperCase() : "Заявка"}</p>
        <h1>Хочу такую стену</h1>
        <p>Код идеи уходит в комментарий. Выкрас в шоуруме, образец или звонок. Интеграция с Битрикс24 — уточняется, заявка сохраняется в браузере.</p>
        <LeadForm type="showroom" title="Запись" material={idea} noteLabel="Код идеи и комментарий" />
      </section>
    </Shell>
  );
}
