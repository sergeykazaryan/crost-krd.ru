import { Link, useLocation } from "react-router-dom";
import { frame, Illu, Onward, price, Shell, ShowroomClose, Wide } from "./shell.tsx";
import { useTitle } from "../../ui.tsx";

const effects = {
  veneziana: { name: "Veneziana Lime", slug: "izvestkovaya-venetsianka", src: frame.close, line: "Гладкий камень, который полируют рукой." },
  marmo: { name: "Marmo", slug: "izvestkovyy-marmorino", src: frame.tile, line: "Жила, как у мрамора, но это известь." },
  travertin: { name: "Travertin", slug: "izvestkovyy-travertin", src: frame.stone, line: "Пористый камень в скользящем свете." },
  senator: { name: "Senator", slug: "akrilovyy-art-beton", src: frame.grey, line: "Плотный камень для стены, которую смотрят издалека." },
  relief: { name: "Relief", slug: "akrilovyy-pesok", src: frame.lime, line: "След кельмы, оставленный по сырому слою." },
} as const;

const path = [
  ["01", "Камень", frame.stone],
  ["02", "Обжиг", frame.grey],
  ["03", "Гашение", frame.process],
  ["04", "Паста", frame.bath],
  ["05", "Слой", frame.lime],
  ["06", "Стена", frame.sunset],
] as const;

export function V1Home() {
  useTitle("1 · Ателье извести");
  return (
    <Shell tone="v1">
      <header className="v-prose v1-hero">
        <p className="kicker">Ателье</p>
        <h1>Известь. Руками мастера</h1>
        <p>Сайт мастерской, не витрина банок. Клиент покупает ремесло: живой слой, который делают руками.</p>
        <p className="illu">Видео шпателя ещё не снято. Ниже — немой кадр фактуры.</p>
      </header>
      <Wide src={frame.lime} alt="Известковая стена в скользящем свете" />
      <p className="v1-line">
        <span>Дышит</span>
        <span>Не горит</span>
        <span>Минеральный антисептик</span>
        <span>Служит десятилетиями</span>
      </p>
      <section className="v-prose">
        <p className="kicker">Почему известь</p>
        <p>Четыре свойства на одной строке, без плакатов. Цифры класса пожарной безопасности партии — уточняется. Глубже — в базе знаний.</p>
        <Onward to="/knowledge/lime/why">Узнать глубже</Onward>
      </section>
      <section className="v1-path" aria-label="Путь материала">
        {path.map(([num, title, src]) => (
          <article key={num} className="v1-step" style={{ backgroundImage: `url(${src})` }}>
            <div>
              <b>{num}</b>
              <h2>{title}</h2>
              <Illu />
            </div>
          </article>
        ))}
      </section>
      <section className="v-prose">
        <p className="kicker">Эффекты как ремёсла</p>
        <h2>Пять глав</h2>
        {(Object.keys(effects) as (keyof typeof effects)[]).map((id) => (
          <p key={id}>
            <Link to={`/v1/effect/${id}`}>{effects[id].name}</Link>
            {" — "}
            {effects[id].line} {price(effects[id].slug)}.
          </p>
        ))}
        <Onward to="/v1/effect/veneziana">Открыть главу Veneziana Lime</Onward>
      </section>
      <section className="v1-black">
        <div className="v-prose">
          <p className="kicker">Мастер Краснодара</p>
          <h2>«Слой прощает меньше спешки, чем акрил.»</h2>
          <p>Имя мастера — уточняется. Портрет не выдумываем. Объект месяца собран как архитектурный проект, не как карточка.</p>
          <Onward to="/v1/object">Объект месяца</Onward>
        </div>
      </section>
      <ShowroomClose />
    </Shell>
  );
}

export function V1Effect() {
  const slug = useLocation().pathname.split("/").filter(Boolean).pop();
  const effect = effects[(slug ?? "") as keyof typeof effects];
  useTitle(effect ? effect.name : "Эффект");
  if (!effect) {
    return (
      <Shell tone="v1">
        <section className="v-prose">
          <h1>Такой главы нет</h1>
          <Onward to="/v1">К ателье</Onward>
        </section>
      </Shell>
    );
  }
  return (
    <Shell tone="v1">
      <section className="v1-effect">
        <img src={effect.src} alt="" />
        <div>
          <p className="kicker">Глава</p>
          <h1>{effect.name}</h1>
          <p>{effect.line}</p>
          <p>{price(effect.slug)}. Это примерный пересчёт упаковки, не прайс завода.</p>
          <p>Где уместен: жилые комнаты. Душевую чашу этим слоем не облицовывают. Технические часы сушки — уточняется.</p>
          <Illu />
          <Onward to={`/catalog/${effect.slug}`}>Карточка материала</Onward>
          <Onward to="/knowledge/lime/what">Узнать глубже</Onward>
          <Onward to="/v1/object">Дальше — объект месяца</Onward>
        </div>
      </section>
    </Shell>
  );
}

export function V1Object() {
  useTitle("Объект месяца");
  return (
    <Shell tone="v1">
      <Wide src={frame.sunset} alt="Известковая стена на закате" />
      <section className="v-prose">
        <p className="kicker">Объект месяца</p>
        <h1>Дом на холме. Место — уточняется</h1>
        <p>Один интерьер целиком, как проект Clayworks: имя, место, «смотреть проект». Краснодарская съёмка ещё не передана, кадр — иллюстрация известковой стены.</p>
        <p>Эффект главы: Travertin. {price("izvestkovyy-travertin")}.</p>
        <Onward to="/v3/visit">Потрогать в шоуруме</Onward>
      </section>
      <ShowroomClose />
    </Shell>
  );
}
