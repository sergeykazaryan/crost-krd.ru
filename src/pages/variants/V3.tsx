import { LeadForm } from "../../components/LeadForm.tsx";
import { contacts } from "../../brand.ts";
import { frame, Illu, Onward, Shell, ShowroomClose } from "./shell.tsx";
import { useTitle } from "../../ui.tsx";

export function V3Home() {
  useTitle("3 · Шоурум");
  return (
    <Shell tone="v3">
      <header className="v3-open" style={{ backgroundImage: `url(${frame.sunset})` }}>
        <div>
          <p className="kicker">Краснодар</p>
          <h1>Приходите потрогать известь</h1>
          <p className="addr">{contacts.showroom.address}</p>
          <p>{contacts.hours}</p>
          <p>Видео-проход по шоуруму ещё не снят. Кадр — иллюстрация известковой стены.</p>
          <Illu />
          <Onward to="/v3/visit">Записаться на визит</Onward>
        </div>
      </header>
      <section className="v3-zone">
        <img src={frame.lime} alt="" />
        <div>
          <p className="kicker">Стенды</p>
          <h2>Эффекты как на стене, не на полке</h2>
          <p>Veneziana Lime, Marmo, Travertin, Senator, Relief. Каталог здесь вторичен: сначала рука по поверхности.</p>
          <Illu />
        </div>
      </section>
      <section className="v3-zone">
        <img src={frame.tile} alt="" />
        <div>
          <p className="kicker">Палитра</p>
          <h2>Цвет подбирают при вашем свете</h2>
          <p>Студия образцов: выкрас в цвете комнаты, не плоский квадрат. Имена тонов — Тёплый камень, Тихий шёлк, Олива.</p>
          <Illu />
        </div>
      </section>
      <section className="v3-zone">
        <img src={frame.process} alt="" />
        <div>
          <p className="kicker">Мастер на месте</p>
          <h2>Визит на 30–40 минут</h2>
          <p>Подбор эффекта, выкрас, примерный расчёт. События: мастер-классы и дни дизайнера. Даты — уточняется.</p>
          <Illu />
        </div>
      </section>
      <section className="v-prose v3-hours">
        <p className="kicker">Как проходит визит</p>
        <p>Сначала смотрят стену. Потом называют комнату. Потом считают метры. Карта края появится, когда будут свои объекты. Пока адрес один.</p>
        <p>{contacts.showroom.address}. {contacts.hours}.</p>
        <Onward to="/v3/visit">Выбрать время</Onward>
      </section>
      <ShowroomClose />
    </Shell>
  );
}

export function V3Visit() {
  useTitle("Запись в шоурум");
  return (
    <Shell tone="v3">
      <section className="v-prose">
        <p className="kicker">Визит</p>
        <h1>День и время</h1>
        <p>
          {contacts.showroom.address}. {contacts.hours}. Запасной путь — звонок, Telegram или MAX на {contacts.phone}.
        </p>
        <LeadForm type="showroom" title="Записаться" noteLabel="Удобный день и час" />
      </section>
    </Shell>
  );
}
