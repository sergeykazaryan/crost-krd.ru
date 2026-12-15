import { Link, useLocation } from "react-router-dom";
import { Enquire, Illu, StudioFrame } from "./frame.tsx";
import { approx, cwFinishes as finishes, cwPic as pic, cwProjects as projects } from "./data.ts";
import { contacts } from "../../brand.ts";
import { useTitle } from "../../ui.tsx";

const menu = [
  ["/cw", "Проекты"],
  ["/cw/finishes", "Фактуры"],
  ["/cw/journal", "Журнал"],
  ["/cw/for/private", "Для кого"],
  ["/cw/showroom", "Шоурум"],
] as const;

export function CwLayout() {
  return <StudioFrame tone="cw" root="/cw" items={[...menu]} />;
}

function Cap({ name, place, to }: { name: string; place: string; to: string }) {
  return (
    <figcaption className="cw-cap">
      <span>
        {name}
        <br />
        <Link to={to}>Смотреть проект</Link>
      </span>
      <span>{place}</span>
    </figcaption>
  );
}

export function CwHome() {
  useTitle("CROST · проекты");
  const fold = [
    { id: finishes[0].id, name: finishes[0].name, product: finishes[0].product, image: pic.texSmooth },
    { id: finishes[1].id, name: finishes[1].name, product: finishes[1].product, image: pic.texVein },
    { id: finishes[2].id, name: finishes[2].name, product: finishes[2].product, image: pic.texMineral },
  ];
  return (
    <>
      <section className="fold" aria-label="Фактуры">
        {fold.map((item, index) => (
          <Link key={item.id} to={`/cw/finishes/${item.id}`}>
            <img src={item.image} alt="" loading="eager" decoding={index === 0 ? "sync" : "async"} fetchPriority={index === 0 ? "high" : "auto"} />
            <span className="fold-cap">
              {index === 0 ? <i className="fold-kicker">Фактуры</i> : null}
              <b>{item.name}</b>
              <small>{item.product}</small>
              <em className="illu">иллюстрация</em>
            </span>
          </Link>
        ))}
      </section>
      <div className="cw-wrap">
      <div className="cw-hero-grid">
        {projects.map((project) => (
          <figure key={project.id}>
            <img src={project.image} alt="" />
            <Cap name={project.name} place={project.place} to={`/cw/projects/${project.id}`} />
            <Illu />
          </figure>
        ))}
      </div>
      <p>
        <Link className="more" to="/cw/projects">
          Все проекты
        </Link>
      </p>
      <section className="cw-split">
        <img src={pic.planes} alt="" />
        <div>
          <h1>Фактуры</h1>
          <h2>Короткие имена, как у камня и ткани</h2>
          {finishes.map((item) => (
            <p key={item.id}>
              <Link to={`/cw/finishes/${item.id}`}>{item.name}</Link>
              {" — "}
              {item.product}. <span className="price">{approx(item.slug)}</span>
            </p>
          ))}
          <Illu />
          <p>
            <Link className="more" to="/cw/finishes">
              Все фактуры
            </Link>
          </p>
        </div>
      </section>
      </div>
    </>
  );
}

export function CwProjects() {
  useTitle("Проекты");
  return (
    <div className="cw-wrap">
      <h1>Проекты</h1>
      <div className="cw-mosaic">
        {projects.map((project) => (
          <figure key={project.id}>
            <img src={project.image2} alt="" />
            <Cap name={project.name} place={project.place} to={`/cw/projects/${project.id}`} />
            <Illu />
          </figure>
        ))}
        <figure>
          <img src={pic.studio} alt="" />
          <figcaption className="cw-cap">
            <span>Светлая комната</span>
            <span>иллюстрация</span>
          </figcaption>
        </figure>
        <figure>
          <img src={pic.close} alt="" />
          <figcaption className="cw-cap">
            <span>Слой вблизи</span>
            <span>иллюстрация</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

export function CwProject() {
  const id = useLocation().pathname.split("/").pop();
  const project = projects.find((item) => item.id === id);
  useTitle(project?.name ?? "Проект");
  if (!project) {
    return (
      <div className="cw-wrap">
        <h1>Проект не найден</h1>
        <Link to="/cw/projects">К проектам</Link>
      </div>
    );
  }
  return (
    <div className="cw-wrap">
      <img src={project.image} alt="" style={{ width: "100%", height: "min(70vh, 720px)", objectFit: "cover" }} />
      <Illu />
      <h1>
        {project.name} {project.place}
      </h1>
      <div className="cw-meta">
        <p>
          <span>Место</span>
          {project.place}
        </p>
        <p>
          <span>Тип</span>
          {project.kind}
        </p>
        <p>
          <span>Автор</span>
          {project.architect}
        </p>
        <p>
          <span>Площадь</span>
          {project.area}
        </p>
      </div>
      <section className="cw-split">
        <div>
          <h2>Эффект {project.effect}</h2>
          <p>{project.text}</p>
          <p>
            <Link className="more" to={`/cw/finishes/${project.effectId}`}>
              К фактуре
            </Link>
          </p>
        </div>
        <img src={project.image2} alt="" />
      </section>
    </div>
  );
}

export function CwFinishes() {
  useTitle("Фактуры");
  return (
    <div className="cw-wrap">
      <h1>Фактуры</h1>
      <div className="cw-mosaic">
        {finishes.map((item) => (
          <figure key={item.id}>
            <Link to={`/cw/finishes/${item.id}`}>
              <img src={item.image} alt="" />
            </Link>
            <figcaption className="cw-cap">
              <span>
                {item.name}
                <br />
                <Link to={`/cw/finishes/${item.id}`}>{item.product}</Link>
              </span>
              <span className="price">{approx(item.slug)}</span>
            </figcaption>
            <Illu />
          </figure>
        ))}
      </div>
    </div>
  );
}

export function CwFinish() {
  const id = useLocation().pathname.split("/").pop();
  const item = finishes.find((finish) => finish.id === id);
  useTitle(item?.name ?? "Фактура");
  if (!item) {
    return (
      <div className="cw-wrap">
        <h1>Фактура не найдена</h1>
      </div>
    );
  }
  return (
    <div className="cw-wrap">
      <img src={item.image} alt="" style={{ width: "100%", maxHeight: "72vh", objectFit: "cover" }} />
      <Illu />
      <h1>{item.name}</h1>
      <h2>{item.product}</h2>
      <p>{item.line}</p>
      <p className="price">{approx(item.slug)}</p>
      <p>Где уместен: {item.where} Душевую чашу этим слоем не облицовывают. Часы сушки — уточняется.</p>
      <p>
        <Link className="more" to="/cw/showroom">
          Посмотреть в студии образцов
        </Link>
        {" · "}
        <Link className="more" to="/cw/tech">
          Техкарта
        </Link>
      </p>
    </div>
  );
}

export function CwJournal() {
  useTitle("Журнал");
  return (
    <div className="cw-wrap" style={{ paddingBottom: "3rem" }}>
      <h1>Журнал</h1>
      <p>Истории дизайнеров и разборы стен. Не новости с восклицаниями.</p>
      <div className="cw-journal">
        <Link to="/cw/journal/izvest">
          <img src={pic.hands} alt="" />
          <div>
            <h2>Известь, которую кладут руками</h2>
            <p>Почему минеральный слой стареет иначе, чем плёнка.</p>
          </div>
        </Link>
        <Link to="/cw/tech">
          <img src={pic.daylight} alt="" />
          <div>
            <h2>Техкарта Travertin</h2>
            <p>Слои, грунт, то, что ещё уточняется.</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export function CwArticle() {
  useTitle("Известь руками");
  return (
    <div className="cw-wrap" style={{ maxWidth: 760, paddingBottom: "3rem" }}>
      <h1>Заметка</h1>
      <h2>Известь, которую кладут руками</h2>
      <img src={pic.geometry} alt="" style={{ width: "100%", height: 420, objectFit: "cover" }} />
      <Illu />
      <p>Слой дышит. Цвет сидит в массе. Царапина остаётся тем же материалом, а не белым пластиком под краской.</p>
      <p>Цифры расхода и класс пожарной безопасности конкретной партии — уточняется. Их нет в опубликованном паспорте на этой странице.</p>
      <p>
        <Link className="more" to="/knowledge/lime/why">
          Полная статья базы знаний
        </Link>
      </p>
    </div>
  );
}

export function CwTech() {
  useTitle("Техкарты");
  return (
    <div className="cw-wrap" style={{ maxWidth: 760, paddingBottom: "3rem" }}>
      <h1>Техкарты</h1>
      <h2>Travertin</h2>
      <p>Основание сухое. Грунт Primer Lime. Число слоёв и часы — уточняется. PDF не приложен.</p>
      <p>Veneziana Lime и Marmo собираются той же логикой: грунт системы, тонкие проходы, выкрас до объёма.</p>
      <p>
        <Link className="more" to="/certificates">
          Сертификаты
        </Link>
      </p>
    </div>
  );
}

const audiences = {
  private: ["Частным", "Стена для своей комнаты. Сначала эффект и свет, потом метры. Выкрас смотрят в шоуруме."],
  designers: ["Дизайнерам и архитекторам", "Спецификация: имя материала, фактура, грунт. Файлы CAD — уточняется. Образцы для проекта запрашивают отдельно."],
  masters: ["Мастерам", "Школа слоёв, разбор ошибок, аттестация. Реестр сертифицированных мастеров пока пуст: выдуманных имён нет."],
  developers: ["Застройщикам", "Система для жилого дома: грунт, декоративный слой, ограничения по фасаду. Цифры тендера — уточняется."],
} as const;

export function CwFor() {
  const id = (useLocation().pathname.split("/").pop() ?? "private") as keyof typeof audiences;
  const block = audiences[id] ?? audiences.private;
  useTitle(block[0]);
  return (
    <div className="cw-wrap cw-split">
      <img src={id === "masters" ? pic.hands : pic.daylight} alt="" />
      <div>
        <h1>Для кого</h1>
        <h2>{block[0]}</h2>
        <p>{block[1]}</p>
        <p>
          <Link to="/cw/for/private">Частным</Link>
          {" · "}
          <Link to="/cw/for/designers">Дизайнерам</Link>
          {" · "}
          <Link to="/cw/for/masters">Мастерам</Link>
          {" · "}
          <Link to="/cw/for/developers">Застройщикам</Link>
        </p>
        <Illu />
      </div>
    </div>
  );
}

export function CwShowroom() {
  useTitle("Шоурум");
  return (
    <div className="cw-wrap">
      <img src={pic.daylight} alt="" style={{ width: "100%", height: "min(64vh, 640px)", objectFit: "cover" }} />
      <Illu />
      <h1>Студия образцов</h1>
      <h2>{contacts.showroom.address}</h2>
      <p>{contacts.hours}</p>
      <p>Стенды эффектов, подбор цвета при вашем свете, выкрас. Съёмка самого зала ещё не передана.</p>
      <Enquire title="Запись на визит" note="Удобный день" />
    </div>
  );
}

export function CwContacts() {
  useTitle("Контакты");
  return (
    <div className="cw-wrap" style={{ maxWidth: 760, paddingBottom: "3rem" }}>
      <h1>Общий запрос</h1>
      <p>
        <a href={contacts.phoneHref ?? undefined}>{contacts.phone}</a>
        {" · Telegram и MAX — тот же номер."}
      </p>
      <p>{contacts.showroom.address}</p>
      <p>{contacts.hours}</p>
      <Enquire title="Написать" note="О проекте" />
    </div>
  );
}
