import { useMemo, useState, type ReactNode } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ActionRow, BuyingPath, LeadForm } from "../components/LeadForm.tsx";
import {
  compareRows,
  libraryAudiences,
  libraryDocs,
  libraryTypes,
  limePages,
  masterMistakes,
  masterSteps,
  rooms,
  showroomLine,
  styleCollections,
  techCards,
} from "../content/structure.ts";
import { Crumb } from "../ui.tsx";
import { useSeo } from "../seo.ts";
import { NotFoundPage } from "./NotFound.tsx";

function Shell({
  title,
  description,
  crumb,
  parent,
  children,
}: {
  title: string;
  description: string;
  crumb: string;
  parent?: { label: string; to: string };
  children: ReactNode;
}) {
  useSeo(title, description);
  return (
    <div className="wrap section">
      <Crumb items={parent ? [parent, { label: crumb }] : [{ label: crumb }]} />
      <h1>{title}</h1>
      <p className="lead">{description}</p>
      {children}
    </div>
  );
}

export function LimeHubPage() {
  return (
    <Shell title="Известь" description="Вход в известковые штукатурки и краски CROST: что это, зачем, сравнение и выбор фактуры." crumb="Известь" parent={{ label: "База знаний", to: "/knowledge" }}>
      <ul className="sheet-list">
        {limePages.map((page) => (
          <li key={page.slug}>
            <Link to={`/knowledge/lime/${page.slug}`}>{page.title}</Link>
            <span>{page.description}</span>
          </li>
        ))}
      </ul>
      <p>
        Роли на объекте: <Link to="/knowledge/lime/client">заказчик</Link>, <Link to="/knowledge/lime/master">мастер</Link>,{" "}
        <Link to="/knowledge/lime/foreman">прораб</Link>, <Link to="/knowledge/lime/designer">дизайнер</Link>,{" "}
        <Link to="/knowledge/lime/specifier">проектировщик</Link>.
      </p>
      <BuyingPath />
      <ActionRow />
    </Shell>
  );
}

export function LimeTopicPage() {
  const location = useLocation();
  const topic = location.pathname.split("/").filter(Boolean).pop();
  const page = limePages.find((item) => item.slug === topic);
  useSeo(page?.title ?? "Известь", page?.description ?? "");
  if (!page) return <NotFoundPage />;
  return (
    <div className="wrap section">
      <Crumb items={[{ label: "База знаний", to: "/knowledge" }, { label: "Известь", to: "/knowledge/lime" }, { label: page.title }]} />
      <h1>{page.title}</h1>
      <p className="lead">{page.description}</p>
      {page.slug === "vs-acrylic" ? (
        <div className="table-wrap">
          <table className="compare">
            <thead>
              <tr>
                <th></th>
                <th>Известь</th>
                <th>Акрил</th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell) => (
                    <td key={cell}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <ul>
          {page.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      <p className="banner">Шоурум: {showroomLine}</p>
      <ActionRow />
    </div>
  );
}

export function ClientsPage() {
  return (
    <Shell title="Клиентам" description="Как выбрать известковое покрытие, из чего складывается цена и как за ним ухаживать." crumb="Клиентам">
      <h2>Как выбрать</h2>
      <p>Комната, свет, образец, шоурум. Карточка материала говорит, где слой уместен. Если допуска нет — «уточняется».</p>
      <h2>Цена за м²</h2>
      <p>На карточке есть «от … ₽/м²». Это демонстрационный пересчёт упаковки, не смета объекта. Работа мастера — «уточняется».</p>
      <h2>Уход</h2>
      <p>Сухая мягкая ткань. Моющие средства и парогенератор — «уточняется» по техлисту.</p>
      <h2>Вопросы</h2>
      <ul>
        <li>Можно ли в детскую? Минеральный слой для жилья применяют. Допуск партии — «уточняется».</li>
        <li>Сколько сохнет? Часы — «уточняется».</li>
        <li>Кто наносит? Мастер из каталога или ваш. Реестр сертифицированных пока пуст.</li>
      </ul>
      <h2>Комнаты</h2>
      <ul className="sheet-list">
        {rooms.map((room) => (
          <li key={room.slug}>
            <Link to={`/clients/${room.slug}`}>{room.title}</Link>
          </li>
        ))}
      </ul>
      <h2>Объекты до и после</h2>
      <p className="banner">Фото Краснодара до и после — заглушка. Съёмки не переданы.</p>
      <BuyingPath />
      <ActionRow />
    </Shell>
  );
}

export function ClientRoomPage() {
  const { room } = useParams();
  const item = rooms.find((entry) => entry.slug === room);
  useSeo(item ? `${item.title}: известковая штукатурка` : "Комната", "Подбор фактуры под комнату. Краснодар.");
  if (!item) return <NotFoundPage />;
  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Клиентам", to: "/clients" }, { label: item.title }]} />
      <h1>{item.title}</h1>
      <p>Подбор фактуры для «{item.title}». Ограничения по влаге и фасаду смотрите в карточке материала. Примеры интерьера — «уточняется».</p>
      <Link to="/textures">Открыть каталог фактур</Link>
      <ActionRow />
    </div>
  );
}

export function MastersPage() {
  return (
    <Shell title="Мастерам" description="Ступени обучения, карты технологии, ошибки и запись в программу." crumb="Мастерам">
      <h2>Программа</h2>
      <ol className="steps">
        {masterSteps.map((step) => (
          <li key={step.id}>
            <b>{step.title}.</b> {step.text}
          </li>
        ))}
      </ol>
      <h2>Технологические карты</h2>
      <dl className="specs">
        {techCards.map(([title, text]) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <h2>Ошибки</h2>
      <ul>
        {masterMistakes.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h2>Видео нанесения</h2>
      <p>
        Ролики не подключены. Список заглушек: <Link to="/knowledge/video">видео</Link>.
      </p>
      <p>
        <Link to="/masters/certified">Сертифицированные мастера</Link>
      </p>
      <p>
        Мастер-классы в шоуруме: <Link to="/school/schedule">расписание</Link>. {showroomLine}
      </p>
      <LeadForm type="master" roleDefault="master" title="Запись мастера на программу" />
    </Shell>
  );
}

export function CertifiedMastersPage() {
  return (
    <Shell title="Сертифицированные мастера" description="Публичный список мастеров CROST. Сейчас в нём никого нет." crumb="Мастера">
      <p className="banner">Реестр пуст. Имена, города и телефоны появятся после аттестации. Выдуманных карточек нет.</p>
      <article className="panel">
        <h2>Место в списке</h2>
        <p>Имя — уточняется. Город — уточняется. Статус — не аттестован.</p>
      </article>
      <LeadForm type="master" roleDefault="master" title="Подать анкету" />
    </Shell>
  );
}

export function DesignersLandingPage() {
  return (
    <Shell title="Дизайнерам" description="Спецификации, файлы фактур, коллекции и образцы для проекта." crumb="Дизайнерам">
      <h2>Спецификация</h2>
      <p>В проект кладут имя материала, фактуру, грунт и защиту. PDF спецификации — «уточняется».</p>
      <h2>Файлы фактур</h2>
      <p>
        Сейчас JPG в <Link to="/textures">каталоге фактур</Link>. CAD и BIM — позже, файлов нет.
      </p>
      <h2>Коллекции по стилю</h2>
      <ul>
        {styleCollections.map((item) => (
          <li key={item.slug}>
            <Link to={`/textures?effect=${item.slug}`}>{item.title}</Link>
          </li>
        ))}
      </ul>
      <h2>Образцы</h2>
      <p>Образцы для проекта бесплатно не обещаны: цена и условия — «уточняется». Форма ниже фиксирует запрос.</p>
      <LeadForm type="designer" roleDefault="designer" title="Партнёрство и образцы для проекта" />
      <ActionRow />
    </Shell>
  );
}

export function LibraryPage() {
  const [type, setType] = useState("all");
  const [audience, setAudience] = useState("all");
  const [unlocked, setUnlocked] = useState(false);
  const docs = useMemo(
    () =>
      libraryDocs.filter((doc) => (type === "all" || doc.type === type) && (audience === "all" || doc.audience === audience || doc.audience === "all")),
    [type, audience],
  );
  return (
    <Shell title="Библиотека" description="Техлисты, сертификаты, каталоги, прайс, гайды и уход. Файлы, которых нет, помечены «уточняется»." crumb="Библиотека">
      <div className="btn-row">
        <button type="button" className={type === "all" ? "chip active" : "chip"} onClick={() => setType("all")}>
          Все типы
        </button>
        {libraryTypes.map(([id, label]) => (
          <button key={id} type="button" className={type === id ? "chip active" : "chip"} onClick={() => setType(id)}>
            {label}
          </button>
        ))}
      </div>
      <div className="btn-row">
        {libraryAudiences.map(([id, label]) => (
          <button key={id} type="button" className={audience === id ? "chip active" : "chip"} onClick={() => setAudience(id)}>
            {label}
          </button>
        ))}
      </div>
      <ul className="sheet-list">
        {docs.map((doc) => (
          <li key={doc.id}>
            <b>{doc.title}</b>
            <span>{doc.gated ? "Нужна короткая форма" : "Файл уточняется, форма не нужна"}</span>
          </li>
        ))}
      </ul>
      {unlocked ? (
        <p className="banner">Доступ отмечен в этом браузере. Самих PDF нет: каталог и прайс — «уточняется».</p>
      ) : (
        <LeadForm type="download" title="Каталог и прайс" noteLabel="Что нужно в проекте" onSent={() => setUnlocked(true)} />
      )}
    </Shell>
  );
}

export function VenetianLandingPage() {
  useSeo(
    "Венецианская штукатурка в Краснодаре",
    "Венецианская штукатурка CROST в Краснодаре: образец, шоурум на Суздальской, 21, нанесение мастером.",
  );
  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Венецианская штукатурка в Краснодаре" }]} />
      <h1>Венецианская штукатурка в Краснодаре</h1>
      <p className="lead">
        Посадочная страница под запрос. Материал в каталоге — VENEZIANA LIME. Цифры расхода и цена работ — «уточняется», если их нет в карточке как DEMO.
      </p>
      <p>
        <Link to="/catalog/izvestkovaya-venetsianka">Карточка VENEZIANA LIME</Link>
      </p>
      <p>{showroomLine}</p>
      <BuyingPath />
      <ActionRow material="izvestkovaya-venetsianka" />
    </div>
  );
}

export function productDownload(name: string) {
  const blob = new Blob([`${name}\nФайл не приложен. Статус: уточняется.\n`], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name}.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

export function ProductTabs({
  name,
  slug,
  consumption,
  packs,
}: {
  name: string;
  slug: string;
  consumption: number;
  packs: { kg: number; price: number; sku: string }[];
}) {
  const [tab, setTab] = useState("about");
  const tabs = [
    ["about", "Описание"],
    ["video", "Видео"],
    ["colors", "Цвета и фактуры"],
    ["ideas", "Идеи"],
    ["tech", "Техописание"],
  ] as const;
  return (
    <section className="section">
      <div className="tabs" role="tablist">
        {tabs.map(([id, label]) => (
          <button key={id} type="button" className={tab === id ? "chip active" : "chip"} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>
      {tab === "about" ? (
        <div>
          <p>{name}: известковый или декоративный состав линейки CROST. Текст карточки короткий и будет заменён.</p>
          <h3>Таблица цены</h3>
          <p className="muted">Цены DEMO, не прайс завода. Расход в карточке демонстрационный.</p>
          <div className="table-wrap">
            <table className="compare">
              <thead>
                <tr>
                  <th>₽</th>
                  <th>Фасовка</th>
                  <th>На м²</th>
                  <th>Артикул</th>
                </tr>
              </thead>
              <tbody>
                {packs.map((pack) => (
                  <tr key={pack.sku}>
                    <td>{pack.price} ₽</td>
                    <td>{pack.kg} кг</td>
                    <td>{consumption > 0 ? `≈ ${(pack.kg / consumption).toFixed(1)} м² (DEMO)` : "уточняется"}</td>
                    <td>{pack.sku}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Работа «от … ₽/м²» — уточняется. В карточке выше есть пересчёт материала DEMO.</p>
          <h3>Уход</h3>
          <p>Сухая ткань. Средства и циклы мойки — уточняется.</p>
        </div>
      ) : null}
      {tab === "video" ? <p>Ролик нанесения {name} не подключён.</p> : null}
      {tab === "colors" ? (
        <p>
          Выкрасы карточки демонстрационные. Веер завода — уточняется. <Link to="/textures">Каталог фактур</Link>
        </p>
      ) : null}
      {tab === "ideas" ? (
        <p>
          Интерьеры по комнатам: {rooms.map((room) => room.title).join(", ")}. Фото объектов Краснодара — заглушка.{" "}
          <Link to="/projects">Работы</Link>
        </p>
      ) : null}
      {tab === "tech" ? (
        <div>
          <p className="banner">Паспорт, техлист и класс пожарной безопасности не подставлены. Ниже только то, что уже есть в карточке, и пометки «уточняется».</p>
          <dl className="specs">
            {techCards.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <h3>Скачать</h3>
          <div className="btn-row">
            {["Техлист", "Сертификат", "Паспорт безопасности", "Спецификация для дизайнера"].map((file) => (
              <button key={file} type="button" className="btn btn-ghost" onClick={() => productDownload(`${slug}-${file}`)}>
                {file}: уточняется
              </button>
            ))}
          </div>
        </div>
      ) : null}
      <BuyingPath />
      <ActionRow material={slug} />
    </section>
  );
}

