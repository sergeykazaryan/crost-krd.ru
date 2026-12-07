import { Link } from "react-router-dom";
import "@fontsource/unbounded/500.css";
import { RoomIndex, Showroom, shots, sqm } from "./shared.tsx";
import { useTitle } from "../../ui.tsx";
import "./concepts.css";

export function ConceptC() {
  useTitle("Концепт C · материя");
  return (
    <article className="cc">
      <header className="cc-open">
        <p className="cc-num">01</p>
        <p className="kicker">Концепт C · материя</p>
        <h1>От извести к стене</h1>
        <p>
          Гашёная известь становится массой, масса — слоем, слой — комнатой. Цифры расхода и сушки — уточняется. Ниже
          только то, что уже можно показать.
        </p>
        <p className="concept-next">
          <Link to="/knowledge/lime/what">Что такое известь →</Link>
        </p>
      </header>

      <section className="cc-band">
        <img className="cc-ground" src={shots.macro.src} alt="" width={shots.macro.w} height={shots.macro.h} />
        <div className="cc-sheet">
          <p className="cc-num">02</p>
          <h2>Масса</h2>
          <p>TRAVERTIN. Кельма оставляет след, который не повторяется на соседнем метре.</p>
          <p>{sqm("izvestkovyy-travertin")} · DEMO.</p>
          <p className="concept-next">
            <Link to="/catalog/izvestkovyy-travertin">К материалу →</Link>
          </p>
        </div>
      </section>

      <section className="cc-band">
        <img className="cc-ground" src={shots.stone.src} alt="" width={shots.stone.w} height={shots.stone.h} />
        <div className="cc-sheet">
          <p className="cc-num">03</p>
          <h2>Жила</h2>
          <p>MARMO. Цвет не выбирают кружком: его смотрят в камне. Рядом в линейке VENEZIANA LIME — {sqm("izvestkovaya-venetsianka")}.</p>
          <p className="concept-next">
            <Link to="/textures">Лукбук фактур →</Link>
          </p>
        </div>
      </section>

      <section className="cc-band">
        <img className="cc-ground" src={shots.interior.src} alt="" width={shots.interior.w} height={shots.interior.h} />
        <div className="cc-sheet">
          <p className="cc-num">04</p>
          <h2>Комната</h2>
          <p>Гостиная. Облачная стена держит мебель, а не рамку карточки.</p>
          <RoomIndex />
        </div>
      </section>

      <section className="cc-band">
        <img className="cc-ground" src={shots.ribbed.src} alt="" width={shots.ribbed.w} height={shots.ribbed.h} />
        <div className="cc-sheet">
          <p className="cc-num">05</p>
          <h2>Рука</h2>
          <p>Рельеф появляется, пока слой ещё живой. Школа в шоуруме разбирает этот жест по ступеням.</p>
          <p className="concept-next">
            <Link to="/school">Школа мастеров →</Link>
          </p>
        </div>
      </section>

      <section className="cc-lesson">
        <img src={shots.lesson.src} alt="Мастер-класс Crost: нанесение на планшете" width={shots.lesson.w} height={shots.lesson.h} />
        <div>
          <p className="kicker">Обучение</p>
          <h2>Планшет, не ролик</h2>
          <p>Чужое видео не подставляется. Занятие идёт в шоуруме. Даты набора — уточняется.</p>
          <p className="concept-next">
            <Link to="/school/schedule">Сообщить о наборе →</Link>
          </p>
        </div>
      </section>

      <section className="cc-chapter">
        <p className="kicker">Цвет, метр, бумага</p>
        <p>
          Примерка фактуры на картинке стены — черновик. Выкрас смотрят на Суздальской.{" "}
          <Link to="/colors">Колеровка</Link>
          {" · "}
          <Link to="/textures">примерка</Link>.
        </p>
        <p>
          Метр TRAVERTIN — {sqm("izvestkovyy-travertin")}, MARMO — {sqm("izvestkovyy-marmorino")}. Это DEMO. Площадь —{" "}
          <Link to="/calculator">калькулятор</Link>.
        </p>
        <p>
          Сертификат регистрации назван на сайте завода. Файлы паспортов — уточняется.{" "}
          <Link to="/certificates">Сертификаты</Link>.
        </p>
        <p>
          <Link to="/designers">Архитекторам и дизайнерам</Link>
          {" — папка спецификации. "}
          <Link to="/builders">Строительным компаниям</Link>
          {" — система для объекта. Образец запрашивают отдельно, условия уточняется."}
        </p>
        <p className="concept-next">
          <Link to="/samples">Запросить образец →</Link>
        </p>
      </section>
      <Showroom />
    </article>
  );
}
