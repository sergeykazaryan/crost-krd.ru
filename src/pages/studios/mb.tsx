import { Link, useLocation } from "react-router-dom";
import { Enquire, Illu, StudioFrame } from "./frame.tsx";
import { approx, mbFinishes as finishes, mbPic as pic, mbProjects as projects } from "./data.ts";
import { contacts } from "../../brand.ts";
import { useTitle } from "../../ui.tsx";

const menu = [
  ["/mb/finishes", "Фактуры"],
  ["/mb/projects", "Проекты"],
  ["/mb/journal", "Знания"],
  ["/mb/for/private", "Для кого"],
  ["/mb/showroom", "Шоурум"],
] as const;

export function MbLayout() {
  return <StudioFrame tone="mb" root="/mb" items={[...menu]} />;
}

export function MbHome() {
  useTitle("CROST · сырьё");
  const fold = [
    { id: finishes[0].id, name: finishes[0].name, product: finishes[0].product, image: pic.texGreige },
    { id: finishes[1].id, name: finishes[1].name, product: finishes[1].product, image: pic.texClay },
    { id: finishes[2].id, name: finishes[2].name, product: finishes[2].product, image: pic.texEarth },
  ];
  return (
    <>
      <section className="fold" aria-label="Фактуры">
        {fold.map((item, index) => (
          <Link key={item.id} to={`/mb/finishes/${item.id}`}>
            <img src={item.image} alt="" loading="eager" decoding={index === 0 ? "sync" : "async"} fetchPriority={index === 0 ? "high" : "auto"} />
            <span className="fold-cap">
              {index === 0 ? <i className="fold-kicker">Известь</i> : null}
              <b>{item.name}</b>
              <small>{item.product}</small>
              <em className="illu">иллюстрация</em>
            </span>
          </Link>
        ))}
      </section>
      <section className="mb-sheet">
        <p>Что мы делаем</p>
        <div className="mb-rule" />
        <div className="mb-list">
          {finishes.map((item) => (
            <Link key={item.id} to={`/mb/finishes/${item.id}`}>
              {item.name}
              <br />
              <small style={{ fontFamily: "Manrope, sans-serif", letterSpacing: "0.08em", fontSize: "0.8rem" }}>{item.product}</small>
            </Link>
          ))}
        </div>
      </section>
      <figure className="mb-wide">
        <img src={pic.living} alt="" />
        <figcaption className="mb-sheet" style={{ paddingTop: "0.6rem" }}>
          <Illu />
        </figcaption>
      </figure>
      <figure className="mb-wide">
        <img src={pic.corridor} alt="" />
        <figcaption className="mb-sheet" style={{ paddingTop: "0.6rem" }}>
          <Illu />
        </figcaption>
      </figure>
    </>
  );
}

export function MbFinishes() {
  useTitle("Фактуры");
  return (
    <section className="mb-sheet">
      <h1>Фактуры</h1>
      <div className="mb-list">
        {finishes.map((item) => (
          <Link key={item.id} to={`/mb/finishes/${item.id}`}>
            {item.product}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function MbFinish() {
  const id = useLocation().pathname.split("/").pop();
  const item = finishes.find((finish) => finish.id === id);
  useTitle(item?.product ?? "Фактура");
  if (!item) return <section className="mb-sheet"><h1>Нет такой фактуры</h1></section>;
  return (
    <>
      <figure className="mb-wide">
        <img src={item.image} alt="" />
      </figure>
      <section className="mb-sheet">
        <p>{item.name}</p>
        <h1>{item.product}</h1>
        <p>{item.line}</p>
        <p className="price">{approx(item.slug)}</p>
        <p>{item.where}</p>
        <Illu />
        <p>
          <Link to="/mb/tech">Техкарта</Link>
          {" · "}
          <Link to="/mb/showroom">Образец в шоуруме</Link>
        </p>
      </section>
    </>
  );
}

export function MbProjects() {
  useTitle("Проекты");
  return (
    <>
      {projects.map((project) => (
        <figure key={project.id} className="mb-wide">
          <img src={project.image} alt="" />
          <figcaption className="mb-sheet">
            <Link to={`/mb/projects/${project.id}`}>{project.name}</Link>
            <p>{project.place}</p>
            <Illu />
          </figcaption>
        </figure>
      ))}
    </>
  );
}

export function MbProject() {
  const id = useLocation().pathname.split("/").pop();
  const project = projects.find((item) => item.id === id);
  useTitle(project?.name ?? "Проект");
  if (!project) return <section className="mb-sheet"><h1>Проект не найден</h1></section>;
  return (
    <>
      <section className="mb-hero">
        <img src={project.image} alt="" />
        <div>
          <h1>{project.name}</h1>
          <p>{project.place}</p>
        </div>
      </section>
      <section className="mb-sheet">
        <p>Автор {project.architect}. Площадь {project.area}. Эффект {project.effect}.</p>
        <p>{project.text}</p>
        <Illu />
        <p>
          <Link to={`/mb/finishes/${project.effectId}`}>К фактуре</Link>
        </p>
      </section>
      <figure className="mb-wide">
        <img src={project.image2} alt="" />
      </figure>
    </>
  );
}

export function MbJournal() {
  useTitle("Знания");
  return (
    <section className="mb-sheet">
      <h1>Знания</h1>
      <div className="mb-list">
        <Link to="/mb/journal/izvest">Почему известь</Link>
        <Link to="/mb/tech">Техкарта слоя</Link>
        <Link to="/knowledge/lime/myths">Мифы</Link>
      </div>
    </section>
  );
}

export function MbArticle() {
  useTitle("Почему известь");
  return (
    <>
      <figure className="mb-wide">
        <img src={pic.corner} alt="" />
      </figure>
      <section className="mb-sheet">
        <h1>Почему известь</h1>
        <p>Слой дышит. Цвет в массе. Ремонт тем же составом. Это не обещание часов сушки: их в паспорте на этой странице нет.</p>
        <Illu />
        <p>
          <Link to="/knowledge/lime/why">Статья базы знаний</Link>
        </p>
      </section>
    </>
  );
}

export function MbTech() {
  useTitle("Техкарта");
  return (
    <section className="mb-sheet">
      <h1>Техкарта</h1>
      <p>Основание сухое. Грунт Primer Lime. Декор тонким слоем. Защита в опубликованной линейке не названа. PDF — уточняется.</p>
      <p>
        <Link to="/certificates">Сертификаты</Link>
      </p>
    </section>
  );
}

export function MbFor() {
  const id = useLocation().pathname.split("/").pop();
  const titles: Record<string, [string, string]> = {
    private: ["Частным", "Жить с этой стеной. Выкрас смотрят при своём свете, на Суздальской."],
    designers: ["Дизайнерам и архитекторам", "В проект кладут имя материала и грунт. Образцы для папки запрашивают отдельно."],
    masters: ["Мастерам", "Курс по слоям. Сертифицированных имён в списке пока нет."],
    developers: ["Застройщикам", "Система для дома. Цифры поставки — уточняется."],
  };
  const block = titles[id ?? ""] ?? titles.private;
  useTitle(block[0]);
  return (
    <section className="mb-sheet">
      <h1>{block[0]}</h1>
      <p>{block[1]}</p>
      <div className="mb-list">
        <Link to="/mb/for/private">Частным</Link>
        <Link to="/mb/for/designers">Дизайнерам</Link>
        <Link to="/mb/for/masters">Мастерам</Link>
        <Link to="/mb/for/developers">Застройщикам</Link>
      </div>
    </section>
  );
}

export function MbShowroom() {
  useTitle("Шоурум");
  return (
    <>
      <section className="mb-hero">
        <img src={pic.chair} alt="" />
        <div>
          <h1>Шоурум</h1>
          <p>{contacts.showroom.address}</p>
          <p>{contacts.hours}</p>
        </div>
      </section>
      <section className="mb-sheet">
        <p>Студия образцов: эффект, цвет, выкрас. Съёмка зала — уточняется.</p>
        <Illu />
        <Enquire title="Запись" note="День и час" />
      </section>
    </>
  );
}

export function MbContacts() {
  useTitle("Контакты");
  return (
    <section className="mb-sheet">
      <h1>Связаться</h1>
      <p>Расскажите о стене. Мы подскажем материал и следующий шаг.</p>
      <p>
        <a href={contacts.phoneHref ?? undefined}>{contacts.phone}</a>
      </p>
      <p>Telegram и MAX — {contacts.phone}.</p>
      <p>{contacts.showroom.address}</p>
      <p>{contacts.hours}</p>
      <Enquire title="О проекте" note="Комната, метраж, срок" />
    </section>
  );
}
