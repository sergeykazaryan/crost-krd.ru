import { Link } from "react-router-dom";
import "@fontsource/literata/400.css";
import "@fontsource/literata/500.css";
import { Plate, RoomIndex, Showroom, sqm } from "./shared.tsx";
import { useTitle } from "../../ui.tsx";
import "./concepts.css";

export function ConceptB() {
  useTitle("Концепт B · архитектура");
  return (
    <article className="cb">
      <header className="cb-open">
        <div>
          <p className="kicker">Концепт B · архитектура</p>
          <h1>Тишина известковой стены</h1>
        </div>
        <p className="cb-aside">
          Краснодар. CROST кладёт минеральный слой в жильё и общественные интерьеры. Сначала комната, потом имя фактуры.
        </p>
      </header>

      <div className="cb-shift">
        <Plate id="interior" alt="Интерьер со стеной из штукатурки Crost" />
      </div>

      <section className="cb-col">
        <p className="kicker">Идеи и объекты</p>
        <h2>Помещение за помещением</h2>
        <p>Список, как оглавление проекта: имя комнаты и чем там живёт стена. Отдельных плиток нет.</p>
        <RoomIndex />
        <p className="concept-next">
          <Link to="/projects">К названным работам →</Link>
        </p>
      </section>

      <section className="cb-split">
        <div>
          <p className="kicker">Лукбук</p>
          <h2>Одна пластина вместо сетки</h2>
          <p>Рельеф прочерчен по сырому слою. Рядом — короткая опись линейки и цена за метр, пересчёт DEMO.</p>
          <p>
            TRAVERTIN {sqm("izvestkovyy-travertin")}. MARMO {sqm("izvestkovyy-marmorino")}. VENEZIANA LIME{" "}
            {sqm("izvestkovaya-venetsianka")}.
          </p>
          <p className="concept-next">
            <Link to="/textures">Смотреть фактуры →</Link>
          </p>
        </div>
        <Plate id="ribbed" alt="Рельефная стена Crost" />
      </section>

      <section className="cb-col">
        <p className="kicker">Цвет</p>
        <h2>Оттенок проверяют на стене</h2>
        <p>
          Визуализатор на сайте — черновик смены картинки. Настоящий подбор — выкрас при свете шоурума на Суздальской.{" "}
          <Link to="/colors">Колеровка</Link>
          {" · "}
          <Link to="/textures">примерка</Link>.
        </p>
        <p className="kicker">Метр</p>
        <p>
          Цена материала за м² написана выше, это не смета работ. Площадь считают{" "}
          <Link to="/calculator">калькулятором</Link>. Работа мастера — уточняется.
        </p>
        <p className="kicker">Качество</p>
        <p>
          Регистрация есть на SENATOR, SENATOR FINE, TRAVERTIN, VENEZIANA LIME и MARMO. Техлисты — уточняется.{" "}
          <Link to="/certificates">Сертификаты</Link>.
        </p>
        <p className="kicker">Для кого ведут слой</p>
        <p>
          <Link to="/designers">Архитекторам и дизайнерам</Link>
          {" — спецификация и файлы фактур. "}
          <Link to="/masters">Мастерам</Link>
          {" — школа слоёв. "}
          <Link to="/private-buyers">Частным покупателям</Link>
          {" — уход и комната."}
        </p>
        <p>Образец и выкрас запрашивают отдельно. Бесплатность не объявлена: условия — уточняется.</p>
        <p className="concept-next">
          <Link to="/samples">Запросить образец →</Link>
        </p>
      </section>
      <Showroom />
    </article>
  );
}
