import { Link } from "react-router-dom";
import "@fontsource/cormorant-garamond/500.css";
import { Plate, RoomIndex, Showroom, shots, sqm } from "./shared.tsx";
import { useTitle } from "../../ui.tsx";
import "./concepts.css";

const line = [
  ["izvestkovaya-venetsianka", "VENEZIANA LIME", "венецианская известь"],
  ["izvestkovaya-kraska", "OREOL LIME", "известковая краска"],
  ["kvarcevyy-grunt", "PRIMER LIME", "грунт с мраморной крошкой"],
  ["akrilovyy-art-beton", "SENATOR", "камень"],
] as const;

export function ConceptA() {
  useTitle("Концепт A · галерея");
  return (
    <article className="ca">
      <figure className="ca-hero">
        <img src={shots.macro.src} alt="Крупный план известковой фактуры Crost" width={shots.macro.w} height={shots.macro.h} />
      </figure>
      <header className="ca-lead">
        <p className="kicker">Концепт A · галерея</p>
        <h1>Стена как экспонат</h1>
        <p>Известь CROST смотрят вблизи: свет сидит в слое, а не на плёнке. Дальше — фактуры, комнаты и шоурум, без витрины из кнопок.</p>
        <p className="concept-next">
          <Link to="/knowledge/lime">Об известковой стене →</Link>
        </p>
      </header>

      <Plate id="macro" alt="Фактура известкового травертина Crost">
        <div className="ca-label">
          <span className="ca-num">01 — эффект</span>
          <h2>TRAVERTIN</h2>
          <p>Камень, который ведёт кельма. Одна известь, другое чтение поверхности.</p>
          <p>
            {sqm("izvestkovyy-travertin")} · DEMO, не прайс завода. Расчёт площади —{" "}
            <Link to="/calculator">в калькуляторе</Link>.
          </p>
          <p className="concept-next">
            <Link to="/catalog/izvestkovyy-travertin">Карточка материала →</Link>
          </p>
        </div>
      </Plate>

      <Plate id="stone" alt="Мраморная фактура Crost">
        <div className="ca-label">
          <span className="ca-num">02 — эффект</span>
          <h2>MARMO</h2>
          <p>Жила читается в массе. Цвет здесь не кружок: он лежит в камне.</p>
          <p>{sqm("izvestkovyy-marmorino")} · DEMO.</p>
          <p className="concept-next">
            <Link to="/catalog/izvestkovyy-marmorino">Карточка материала →</Link>
          </p>
        </div>
      </Plate>

      <Plate id="ribbed" alt="Рельефная фактура Crost в интерьере">
        <div className="ca-label">
          <span className="ca-num">03 — эффект</span>
          <h2>Рельеф</h2>
          <p>Дуга, прочерченная по сырому слою. Свет меняет её к вечеру.</p>
          <p>{sqm("akrilovyy-pesok")} · DEMO.</p>
          <p className="concept-next">
            <Link to="/textures">Весь лукбук фактур →</Link>
          </p>
        </div>
      </Plate>

      <section className="ca-note">
        <p className="kicker">Остальная линейка</p>
        <h2>Имя и цена, без карточек</h2>
        <ol className="concept-index">
          {line.map(([slug, name, note]) => (
            <li key={slug}>
              <Link to={`/catalog/${slug}`}>{name}</Link>
              <span>
                {note} · {sqm(slug)}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <Plate id="interior" alt="Гостиная со стеной из декоративной штукатурки Crost">
        <div className="ca-label">
          <span className="ca-num">Идеи и объекты</span>
          <h2>По типу комнаты</h2>
          <p>Сначала стена, потом имя помещения. Краснодарские съёмки объектов ещё не переданы.</p>
          <RoomIndex />
        </div>
      </Plate>

      <section className="ca-fields" aria-label="Цвет в материи">
        <div className="ca-f1">
          <b>Известняк</b>
        </div>
        <div className="ca-f2">
          <b>Терракота</b>
        </div>
        <div className="ca-f3">
          <b>Олива</b>
        </div>
      </section>
      <section className="ca-note">
        <p className="kicker">Подбор цвета</p>
        <p>Оттенок смотрят на фактуре, не на плоском кружке. Примерка на стену — черновик в каталоге фактур, живой выкрас — в шоуруме.</p>
        <p className="concept-next">
          <Link to="/colors">К цвету и колеровке →</Link>
        </p>
        <p className="kicker">Документы</p>
        <p>Свидетельство о регистрации покрывает SENATOR, SENATOR FINE, TRAVERTIN, VENEZIANA LIME и MARMO. Паспорта и техлисты — уточняется.</p>
        <p className="concept-next">
          <Link to="/certificates">Сертификаты →</Link>
        </p>
        <p className="kicker">Мастерам и проектировщикам</p>
        <p>
          Школа в шоуруме: слои, карты, ошибки. Архитекторам и дизайнерам — спецификация и образцы.{" "}
          <Link to="/school">Школа</Link>
          {" · "}
          <Link to="/designers">дизайнерам</Link>
          {" · "}
          <Link to="/builders">строительным компаниям</Link>.
        </p>
        <p>Выкрас и образец. Условия — уточняется, бесплатность не обещана, пока её нет в документах.</p>
        <p className="concept-next">
          <Link to="/samples">Запросить образец →</Link>
        </p>
      </section>
      <Showroom />
    </article>
  );
}
