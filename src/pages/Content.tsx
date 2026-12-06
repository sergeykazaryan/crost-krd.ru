import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  articleBySlug,
  articles,
  certificates,
  productBySlug,
  products,
  projectBySlug,
  projects,
  salons,
  schoolTopics,
} from "../data.ts";
import { saveOrder } from "../storage.ts";
import {
  BuyerFields,
  Crumb,
  customerPayload,
  emptyCustomer,
  useTitle,
  validateCustomer,
  type CustomerState,
} from "../ui.tsx";
import { contacts, yandexMapEmbed, yandexMapLink } from "../brand.ts";
import { gallerySrc, media } from "../media.ts";
import { PageBanner } from "../banner.tsx";
import { Interior } from "../visuals.tsx";
import { NotFoundPage } from "./NotFound.tsx";

function send(
  navigate: ReturnType<typeof useNavigate>,
  type: "masterclass" | "dealer" | "contact",
  customer: CustomerState,
  name: string,
  meta: string,
) {
  const saved = saveOrder({
    type,
    ...customerPayload(customer),
    lines: [{ name, meta, qty: 1, unitPrice: null }],
    areaNote: "",
  });
  navigate(`/receipt/${saved.id}`);
}

export function AboutPage() {
  useTitle("О компании");
  return (
    <div className="wrap section narrow">
      <Crumb items={[{ label: "О компании" }]} />
      <h1>О компании</h1>
      <p className="lead">Crost выпускает декоративные штукатурки и покрытия своей линейки: известковые и акриловые составы, краску OREOL LIME и грунт PRIMER LIME.</p>
      <p>
        Материалы берут для жилья и общественных интерьеров. Реставрационный допуск, город производства и цифры, которые можно публиковать,
        в эту версию не переданы.
      </p>
      <div className="grid-2">
        <Link to="/catalog?type=lime" className="tile"><h2>Известковые</h2><p>Камень и мрамор.</p></Link>
        <Link to="/catalog?type=acrylic" className="tile"><h2>Акриловые</h2><p>ETERNA, VENEZIANA, PLASTER, RELIEF и мелкие версии.</p></Link>
        <Link to="/catalog?type=paint" className="tile"><h2>Краски</h2><p>OREOL LIME.</p></Link>
        <Link to="/catalog?type=ground" className="tile"><h2>Грунты</h2><p>PRIMER LIME.</p></Link>
      </div>
      <p className="banner">
        {contacts.company}. {contacts.inn}. {contacts.ogrn}.
      </p>
    </div>
  );
}

export function KnowledgePage() {
  useTitle("База знаний");
  return (
    <>
    <img className="section-hero" src={gallerySrc("close")} alt="" loading="lazy" decoding="async" />
    <div className="wrap section">
      <Crumb items={[{ label: "База знаний" }]} />
      <h1>База знаний</h1>
      <p className="lead">Сначала известь, затем темы по аудитории. Файлы — в библиотеке.</p>
      <h2>Известь</h2>
      <ul className="sheet-list">
        <li><Link to="/knowledge/lime">Раздел об извести</Link><span>Что это, зачем, сравнение, мифы, фактура и роли.</span></li>
        <li><Link to="/knowledge/lime/what">Что такое известь</Link></li>
        <li><Link to="/knowledge/lime/why">Почему известь</Link></li>
        <li><Link to="/knowledge/lime/vs-acrylic">Известь или акрил</Link></li>
        <li><Link to="/knowledge/lime/myths">Мифы об извести</Link></li>
        <li><Link to="/knowledge/lime/texture">Как выбрать фактуру</Link></li>
      </ul>
      <h2>По темам</h2>
      <div className="grid-3">
        {articles.map((article) => (
          <Link key={article.slug} to={`/knowledge/${article.slug}`} className="tile">
            <p className="kicker">{article.section}</p>
            <h2>{article.title}</h2>
            <p>{article.lead}</p>
          </Link>
        ))}
        <Link to="/knowledge/video" className="tile">
          <p className="kicker">Видео</p>
          <h2>Ролики нанесения</h2>
          <p>Список материалов без чужих вставок.</p>
        </Link>
      </div>
      <h2>По аудитории</h2>
      <div className="grid-3">
        <Link className="tile" to="/private-buyers"><h2>Частным покупателям</h2><p>Выбор, комнаты, уход.</p></Link>
        <Link className="tile" to="/masters"><h2>Мастерам</h2><p>Слои, ошибки, обучение.</p></Link>
        <Link className="tile" to="/designers"><h2>Дизайнерам</h2><p>Спецификация и фактуры.</p></Link>
        <Link className="tile" to="/contractors"><h2>Подрядным организациям</h2><p>Объёмы, техкарты, бригада.</p></Link>
        <Link className="tile" to="/builders"><h2>Строительным компаниям</h2><p>Фасад, интерьер, тендер.</p></Link>
      </div>
      <p><Link to="/library">Библиотека документов</Link></p>
    </div>
    </>
  );
}

export function ArticlePage() {
  const { slug } = useParams();
  const article = articleBySlug(slug);
  useTitle(article?.title ?? "Статья");
  if (!article) return <NotFoundPage />;
  return (
    <div className="wrap section narrow">
      <Crumb items={[{ label: "База знаний", to: "/knowledge" }, { label: article.title }]} />
      <p className="kicker">{article.section}</p>
      <h1>{article.title}</h1>
      <p className="banner">{article.lead}</p>
      <ol className="steps">
        {article.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <h2>Связанные материалы</h2>
      <ul>
        {article.related.map((item) => {
          const product = productBySlug(item);
          if (!product) return null;
          return (
            <li key={item}>
              <Link to={`/catalog/${item}`}>{product.name}</Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function VideoPage() {
  useTitle("Видео нанесения");
  return (
    <div className="wrap section">
      <Crumb items={[{ label: "База знаний", to: "/knowledge" }, { label: "Видео" }]} />
      <h1>Видео нанесения</h1>
      <p className="lead">Роликов нет. Чужое видео не подставляется. Ниже материалы, для которых ролик ещё не передан.</p>
      <ul className="sheet-list">
        {products.map((product) => (
          <li key={product.slug}>
            <div>
              <Link to={`/catalog/${product.slug}`}>{product.name}</Link>
              <p className="muted">Ролика нет</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SchoolPage() {
  useTitle("Школа мастеров");
  return (
    <div className="wrap section narrow">
      <Crumb items={[{ label: "Школа мастеров" }]} />
      <h1>Школа мастеров</h1>
      <p className="lead">Программа объясняет систему слоёв. Утверждённый курс и даты Crost не передал.</p>
      {schoolTopics.map((topic) => (
        <section key={topic.title}>
          <h2>{topic.title}</h2>
          <p>{topic.text}</p>
        </section>
      ))}
      <p className="banner">Публичного реестра мастеров в этой версии нет.</p>
      <Link className="btn btn-primary" to="/school/schedule">
        Сообщить о наборе
      </Link>
    </div>
  );
}

export function SchedulePage() {
  useTitle("Расписание");
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<CustomerState>(emptyCustomer());
  const [error, setError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    const problem = validateCustomer(customer, {});
    if (problem) {
      setError(problem);
      return;
    }
    send(navigate, "masterclass", customer, "Сообщить о наборе", "Дата не назначена");
  }

  return (
    <div className="wrap section narrow">
      <Crumb items={[{ label: "Школа", to: "/school" }, { label: "Расписание" }]} />
      <h1>Расписание мастер-классов</h1>
      <p className="banner">Дат нет. Свободные места не объявлены. Форма просит сообщить о наборе и получает номер обращения.</p>
      <form className="panel" onSubmit={submit}>
        <BuyerFields value={customer} onChange={setCustomer} commentLabel="Комментарий" />
        {error ? <p className="error">{error}</p> : null}
        <button className="btn btn-primary" type="submit">
          Сообщить о наборе
        </button>
      </form>
    </div>
  );
}

export function ProjectsPage() {
  useTitle("Работы");
  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Работы" }]} />
      <h1>Наши работы</h1>
      <p className="lead">Объекты ниже демонстрационные. Это не реализованные работы Crost и не фото с площадок.</p>
      <div className="grid-2">
        {projects.map((project) => {
          const material = productBySlug(project.materialSlug);
          if (!material) return null;
          return (
            <Link key={project.slug} to={`/projects/${project.slug}`} className="project-card">
              <Interior texture={material.texture} caption={project.room} />
              <h2>{project.title}</h2>
              <p>
                {project.room} · {project.city} · {project.year}
              </p>
              <p className="muted">{material.name}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function ProjectPage() {
  const { slug } = useParams();
  const project = projectBySlug(slug);
  const material = productBySlug(project?.materialSlug);
  useTitle(project?.title ?? "Объект");
  if (!project || !material) return <NotFoundPage />;
  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Работы", to: "/projects" }, { label: project.title }]} />
      <div className="product-layout">
        <Interior texture={material.texture} caption={project.room} />
        <div>
          <h1>{project.title}</h1>
          <p className="banner">{project.summary}</p>
          <dl className="specs">
            <div><dt>Помещение</dt><dd>{project.room}</dd></div>
            <div><dt>Город</dt><dd>{project.city}</dd></div>
            <div><dt>Год</dt><dd>{project.year}</dd></div>
            <div><dt>Материал</dt><dd><Link to={`/catalog/${material.slug}`}>{material.name}</Link></dd></div>
          </dl>
          {material.inStock ? (
            <Link className="btn btn-primary" to={`/catalog/${material.slug}`}>
              Купить состав
            </Link>
          ) : (
            <Link className="btn btn-primary" to={`/order?type=invoice&material=${material.slug}&pack=${material.packs[0].kg}&qty=1`}>
              Заказать состав
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export function CertificatesPage() {
  useTitle("Сертификаты");
  return (
    <div className="wrap section narrow">
      <Crumb items={[{ label: "Сертификаты" }]} />
      <h1>Сертификаты</h1>
      <p className="lead">Типы документов заведены. Файлов нет, цифры испытаний не выдуманы.</p>
      {certificates.map((item) => (
        <article key={item.id} id={item.id} className="panel">
          <p className="kicker">{item.type}</p>
          <h2>{item.title}</h2>
          <p>{item.text}</p>
          <p className="muted">{item.linked ? "На карточке материала есть ссылка сюда." : "К составам не привязана."}</p>
        </article>
      ))}
    </div>
  );
}

export function DealersPage() {
  useTitle("Стать партнёром");
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<CustomerState>(emptyCustomer());
  const [error, setError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    const problem = validateCustomer(customer, { company: true });
    if (customer.comment.trim().length < 2) {
      setError("Коротко опишите опыт.");
      return;
    }
    if (problem) {
      setError(problem);
      return;
    }
    send(navigate, "dealer", customer, customer.company, customer.comment);
  }

  return (
    <>
    <img className="section-hero" src={gallerySrc("warm")} alt="" loading="lazy" decoding="async" />
    <div className="wrap section narrow">
      <Crumb items={[{ label: "Стать партнёром" }]} />
      <h1>Стать партнёром</h1>
      <p className="banner">Условия партнёрства не переданы. Текст программы здесь не сформулирован.</p>
      <p>Анкета фиксирует город, компанию, телефон и опыт и получает номер обращения.</p>
      <form className="panel" onSubmit={submit}>
        <BuyerFields value={customer} onChange={setCustomer} showCompany commentLabel="Опыт" />
        {error ? <p className="error">{error}</p> : null}
        <button className="btn btn-primary" type="submit">
          Отправить анкету
        </button>
      </form>
    </div>
    </>
  );
}

export function DecoratorsPage() {
  useTitle("Декораторам");
  const links = [
    ["/catalog", "Каталог", "Фасовки, цены и наличие."],
    ["/school", "Школа", "Программа без дат и запись на набор."],
    ["/samples", "Образцы", "Выкрас с цветом и суммой."],
    ["/knowledge", "База знаний", "Подготовка, защита, ошибки."],
    ["/system", "Система", "Грунт, декор и защита одним комплектом."],
  ] as const;
  return (
    <div className="wrap section narrow">
      <Crumb items={[{ label: "Декораторам" }]} />
      <h1>Декораторам</h1>
      <p className="lead">Короткий вход для мастера нанесения. Это не страница дизайнера и не отдельная витрина.</p>
      <div className="grid-2">
        {links.map(([href, title, text]) => (
          <Link key={href} to={href} className="tile">
            <h2>{title}</h2>
            <p>{text}</p>
          </Link>
        ))}
      </div>
      <p>
        Проект, карточки и выезд — на странице <Link to="/designers">дизайнерам</Link>.
      </p>
    </div>
  );
}

export function WherePage() {
  useTitle("Где купить");
  const cities = [...new Set(salons.map((salon) => salon.city))];
  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Где купить" }]} />
      <h1>Где купить</h1>
      <p className="banner">Шоурум один: {contacts.showroom.address}. {contacts.hours}.</p>
      {cities.map((city) => (
        <section key={city}>
          <h2>{city}</h2>
          <div className="grid-2">
            {salons
              .filter((salon) => salon.city === city)
              .map((salon) => (
                <article key={salon.id} className="panel">
                  <h3>{salon.name}</h3>
                  <p>{salon.address}</p>
                  <p>{salon.phone}</p>
                  <p className="muted">{salon.pickup}</p>
                </article>
              ))}
          </div>
        </section>
      ))}
      <p>
        <Link to="/contacts">Карта шоурума на странице контактов</Link>
      </p>
    </div>
  );
}

export function ContactsPage() {
  useTitle("Контакты");
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<CustomerState>(emptyCustomer());
  const [error, setError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    const problem = validateCustomer(customer, { topic: true });
    if (problem) {
      setError(problem);
      return;
    }
    send(navigate, "contact", customer, customer.topic, customer.comment || "Без комментария");
  }

  const mapLink = yandexMapLink(contacts.showroom.mapQuery);
  return (
    <>
      <PageBanner title="Контакты" image={media.contacts.banner} />
      <div className="wrap section">
        <Crumb items={[{ label: "Контакты" }]} />
        <div className="split">
          <div>
            <h2>Связаться с нами</h2>
            <p>
              <strong>Телефон:</strong> <a href={contacts.phoneHref ?? undefined}>{contacts.phone}</a>
            </p>
            <p>
              <strong>Почта:</strong> {contacts.email}
            </p>
            <p>
              <strong>Часы:</strong> {contacts.hours}
            </p>
            <p id="messengers">
              <a href={contacts.messengers.telegram.href} rel="noreferrer">
                {contacts.messengers.telegram.label}: {contacts.messengers.telegram.value}
              </a>
            </p>
            <p>
              {contacts.messengers.max.label}: {contacts.messengers.max.value}
            </p>
            <form className="panel" onSubmit={submit}>
              <h2>Обращение</h2>
              <BuyerFields value={customer} onChange={setCustomer} showTopic commentLabel="Комментарий" />
              {error ? <p className="error">{error}</p> : null}
              <button className="btn btn-primary" type="submit">
                Получить номер обращения
              </button>
            </form>
          </div>
          <div>
            <h2>Шоурум</h2>
            <p>{contacts.showroom.address}</p>
            <p className="muted">{contacts.hours}</p>
            <div className="map-frame">
              <iframe title="Шоурум на Яндекс Картах" src={yandexMapEmbed(contacts.showroom.mapQuery)} loading="lazy" />
            </div>
            <p>
              <a href={mapLink} rel="noreferrer">
                Открыть адрес в Яндекс Картах
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export function PrivacyPage() {
  useTitle("Политика");
  return (
    <div className="wrap section narrow">
      <Crumb items={[{ label: "Политика" }]} />
      <h1>Политика персональных данных</h1>
      <p>Эта версия сайта не отправляет имя, телефон и состав заказа на сервер. Они остаются в локальном хранилище браузера на этом компьютере.</p>
      <p>Чтобы стереть заказы, очистите данные сайта в браузере. Отдельного кабинета и рассылки нет.</p>
      <p className="banner">Текст политики Crost для публикации не приложен. Здесь описано только поведение демонстрационной витрины.</p>
    </div>
  );
}

export function NewsPage() {
  useTitle("Новости и отзывы");
  return (
    <div className="wrap section narrow">
      <h1>Новости и отзывы</h1>
      <p>Раздел откроется после первой публикации Crost. Заглушка новости и чужие отзывы не ставятся.</p>
      <Link to="/">На главную</Link>
    </div>
  );
}

const mapGroups = [
  {
    title: "Известь",
    links: [
      ["/knowledge/lime", "Хаб известь"],
      ["/knowledge/lime/what", "Что такое известь"],
      ["/knowledge/lime/why", "Почему известь"],
      ["/knowledge/lime/vs-acrylic", "Известь или акрил"],
      ["/knowledge/lime/myths", "Мифы об извести"],
      ["/knowledge/lime/texture", "Как выбрать фактуру"],
      ["/knowledge/lime/client", "Заказчику"],
      ["/knowledge/lime/master", "Мастеру"],
      ["/knowledge/lime/foreman", "Прорабу"],
      ["/knowledge/lime/designer", "Дизайнеру"],
      ["/knowledge/lime/specifier", "Проектировщику"],
      ["/knowledge/lime/compare", "Сравнение основ"],
      ["/knowledge/lime/choose", "Как выбрать и заказать"],
    ],
  },
  {
    title: "Выбор и покупка",
    links: [
      ["/catalog", "Каталог"],
      ["/private-buyers", "Частным покупателям"],
      ["/contractors", "Подрядным организациям"],
      ["/builders", "Строительным компаниям"],
      ["/masters", "Мастерам"],
      ["/masters/certified", "Сертифицированные мастера"],
      ["/designers", "Дизайнерам"],
      ["/library", "Библиотека"],
      ["/venetsianskaya-shtukaturka-krasnodar", "Венецианская штукатурка в Краснодаре"],
      ["/textures", "Каталог фактур"],
      ["/effects", "Эффекты"],
      ["/trends", "Тренды"],
      ["/samples", "Образцы"],
      ["/system", "Система покрытия"],
      ["/colors", "Колеровка"],
      ["/calculator", "Калькулятор"],
      ["/cart", "Корзина"],
      ["/checkout", "Покупка"],
      ["/order", "Заказ"],
    ],
  },
  {
    title: "Людям и компании",
    links: [
      ["/designers", "Дизайнерам"],
      ["/decorators", "Декораторам"],
      ["/partners", "Стать партнёром"],
      ["/school", "Школа мастеров"],
      ["/school/schedule", "Расписание"],
      ["/knowledge", "База знаний"],
      ["/knowledge/video", "Видео нанесения"],
      ["/projects", "Работы"],
      ["/certificates", "Сертификаты"],
      ["/about", "О компании"],
      ["/where", "Где купить"],
      ["/contacts", "Контакты"],
      ["/privacy", "Политика"],
    ],
  },
] as const;

export function MapPage() {
  useTitle("Карта сайта");
  return (
    <div className="wrap section">
      <Crumb items={[{ label: "Карта сайта" }]} />
      <h1>Карта сайта</h1>
      <p className="lead">Разделы первой версии. Сравнение материалов, реестр мастеров, личный кабинет и оплата картой в неё не входят.</p>
      <div className="grid-2">
        {mapGroups.map((group) => (
          <section key={group.title} className="panel">
            <h2>{group.title}</h2>
            <ul>
              {group.links.map(([href, label]) => (
                <li key={href}>
                  <Link to={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="muted">Новости и отзывы в меню не показаны: публикаций ещё нет.</p>
    </div>
  );
}
