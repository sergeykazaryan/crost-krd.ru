import { Link } from "react-router-dom";
import { LeadForm } from "../../components/LeadForm.tsx";
import { contacts } from "../../brand.ts";
import { frame, Illu, Onward, price, Shell, Wide } from "./shell.tsx";
import { useTitle } from "../../ui.tsx";

export function V5Home() {
  useTitle("5 · Академия извести");
  return (
    <Shell tone="v5">
      <header className="v-prose">
        <p className="kicker">Академия</p>
        <h1>Всё об извести — открыто</h1>
        <p>Поиск по базе, например «как наносить Travertin на гипсокартон», ведёт в знания. Отдельного поискового поля здесь нет: вопросы уже разложены по статьям.</p>
        <Onward to="/knowledge/lime/what">Что такое известь</Onward>
      </header>
      <nav className="v5-roles" aria-label="Роли">
        <Link to="/private-buyers">Частным <span>комната и уход</span></Link>
        <Link to="/v5/course">Мастерам <span>курс и слои</span></Link>
        <Link to="/designers">Дизайнерам <span>спецификация</span></Link>
        <Link to="/builders">Строителям <span>система объекта</span></Link>
      </nav>
      <section className="v-prose v5-rule">
        <p className="kicker">Система Travertin</p>
        <h2>Слои, не банка</h2>
        <div className="v5-layers" aria-label="Схема слоёв">
          <div><span>Основание</span><b>сухое</b></div>
          <div><span>Грунт</span><b>Primer Lime</b></div>
          <div><span>Слои</span><b>уточняется</b></div>
          <div><span>Расход</span><b>уточняется</b></div>
          <div><span>Защита</span><b>в линейке не названа</b></div>
        </div>
        <p>{price("izvestkovyy-travertin")}. Сравнение с акрилом — в статье.</p>
        <Onward to="/v5/system/travertin">Техкарта</Onward>
      </section>
      <Wide src={frame.lime} alt="Фактура как иллюстрация к системе" />
      <section className="v-prose">
        <p className="kicker">Кейс</p>
        <h2>Почему выбрали известь</h2>
        <p>Объект не назван: краснодарский разбор появится со съёмкой. Пока схема важнее фотографии.</p>
        <Illu />
        <p>
          Технолог: {contacts.phone}. Имя — уточняется.
        </p>
        <Onward to="/v5/course">Ближайший курс</Onward>
      </section>
    </Shell>
  );
}

export function V5Article() {
  useTitle("Техкарта Travertin");
  return (
    <Shell tone="v5">
      <section className="v-prose">
        <p className="kicker">Техкарта</p>
        <h1>Travertin на гипсокартоне</h1>
        <p>Основание сухое, швы закрыты. Грунт — Primer Lime. Число слоёв и часы сушки в паспорт не подставлены: уточняется. Файл PDF — уточняется.</p>
        <div className="v5-layers">
          <div><span>1</span><b>Грунт без пропусков</b></div>
          <div><span>2</span><b>Тонкие проходы кельмой</b></div>
          <div><span>3</span><b>Выкрас до объёма</b></div>
        </div>
        <p>
          <Link to="/knowledge/lime/vs-acrylic">Известь или акрил</Link>
          {" · "}
          <Link to="/certificates">сертификаты</Link>
        </p>
        <Wide src={frame.stone} alt="" />
        <Illu />
        <Onward to="/v5/course">К курсу для мастеров</Onward>
      </section>
    </Shell>
  );
}

export function V5Course() {
  useTitle("Курс для мастеров");
  return (
    <Shell tone="v5">
      <section className="v-prose">
        <p className="kicker">Школа</p>
        <h1>Курс по известковому слою</h1>
        <p>Ближайшая дата — уточняется. В программе: грунт, тонкие проходы, ошибки, приёмка сухого слоя. Сертификат мастера после аттестации. Реестр выпускников пуст.</p>
        <p>Запасные пути: консультация технолога, образцы для проекта, поиск мастера — список появится после первых аттестаций.</p>
        <LeadForm type="master" roleDefault="master" title="Запись на курс" noteLabel="Город и опыт" />
        <Onward to="/v5/system/travertin">Сначала техкарта</Onward>
      </section>
    </Shell>
  );
}
