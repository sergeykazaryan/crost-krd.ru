import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { brand, contacts } from "./brand.ts";
import { useCart } from "./cart.tsx";
import { categories } from "./data.ts";
import { media } from "./media.ts";
import { FloatContacts } from "./components/FloatContacts.tsx";

const knowledgeLinks = [
  ["/knowledge", "База знаний"],
  ["/school", "Школа мастеров"],
  ["/school/schedule", "Мастер-классы"],
  ["/knowledge/video", "Видео по нанесению"],
] as const;

export function Layout() {
  const { count } = useCart();
  const location = useLocation();
  const [menu, setMenu] = useState(false);
  const [assort, setAssort] = useState(false);
  const [knowledge, setKnowledge] = useState(false);

  useEffect(() => {
    setMenu(false);
    setAssort(false);
    setKnowledge(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenu(false);
        setAssort(false);
        setKnowledge(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const catalogOn = location.pathname.startsWith("/catalog") || location.pathname.startsWith("/textures");
  const knowledgeOn = ["/knowledge", "/school"].some((path) => location.pathname === path || location.pathname.startsWith(`${path}/`));

  return (
    <div className="page">
      <a className="skip" href="#content">
        К содержанию
      </a>
      <header className="site-header">
        <div className="wrap topbar">
          <Link to="/" className="brand">
            <img src={media.brand.logo} alt="CROST" />
          </Link>
          <p className="tagline">{brand.tagline}</p>
          {contacts.phoneHref ? (
            <a className="phone-pill" href={contacts.phoneHref}>
              {contacts.phone}
            </a>
          ) : (
            <span className="phone-pill">{contacts.phone}</span>
          )}
          <button type="button" className="menu-button" aria-expanded={menu} onClick={() => setMenu((value) => !value)}>
            Меню
          </button>
        </div>
        <nav className="desktop-nav wrap" aria-label="Основное">
          <NavLink to="/lime" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Известь
          </NavLink>
          <NavLink to="/clients" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Клиентам
          </NavLink>
          <NavLink to="/masters" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Мастерам
          </NavLink>
          <NavLink to="/designers" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Дизайнерам
          </NavLink>
          <NavLink to="/library" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Библиотека
          </NavLink>
          <div className={`dropdown ${assort ? "open" : ""}`}>
            <button
              type="button"
              className={catalogOn ? "nav-link active" : "nav-link"}
              aria-expanded={assort}
              onClick={() => {
                setAssort((value) => !value);
                setKnowledge(false);
              }}
            >
              Ассортимент
            </button>
            {assort ? (
              <div className="dropdown-panel" role="menu">
                <Link to="/catalog">Весь каталог</Link>
                {categories.map((category) => (
                  <Link key={category.id} to={`/catalog?type=${category.id}`}>
                    {category.menu}
                  </Link>
                ))}
                <Link to="/textures">Каталог фактур</Link>
              </div>
            ) : null}
          </div>
          <NavLink to="/projects" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Наши работы
          </NavLink>
          <NavLink to="/certificates" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Сертификаты качества
          </NavLink>
          <div className={`dropdown ${knowledge ? "open" : ""}`}>
            <button
              type="button"
              className={knowledgeOn ? "nav-link active" : "nav-link"}
              aria-expanded={knowledge}
              onClick={() => {
                setKnowledge((value) => !value);
                setAssort(false);
              }}
            >
              База знаний
            </button>
            {knowledge ? (
              <div className="dropdown-panel" role="menu">
                {knowledgeLinks.map(([href, label]) => (
                  <Link key={href} to={href}>
                    {label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          <NavLink to="/news" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Новости/Отзывы
          </NavLink>
          <NavLink to="/dealers" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Стать дилером
          </NavLink>
          <NavLink to="/contacts" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Где купить
          </NavLink>
          <NavLink to="/textures" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Каталог фактур
          </NavLink>
          <Link to="/cart" className="nav-link cart-link" aria-label={count ? `Корзина, ${count}` : "Корзина"}>
            Корзина
            {count > 0 ? <b>{count}</b> : null}
          </Link>
        </nav>
        {menu ? (
          <div className="mobile-panel wrap">
            <Link to="/lime">Известь</Link>
            <Link to="/lime/what">Что такое известь</Link>
            <Link to="/lime/why">Почему известь</Link>
            <Link to="/lime/vs-acrylic">Известь или акрил</Link>
            <Link to="/lime/myths">Мифы</Link>
            <Link to="/lime/texture">Как выбрать фактуру</Link>
            <Link to="/clients">Клиентам</Link>
            <Link to="/masters">Мастерам</Link>
            <Link to="/masters/certified">Сертифицированные мастера</Link>
            <Link to="/designers">Дизайнерам</Link>
            <Link to="/library">Библиотека</Link>
            <Link to="/venetsianskaya-shtukaturka-krasnodar">Венецианская в Краснодаре</Link>
            <Link to="/about">О компании</Link>
            <Link to="/catalog">Ассортимент</Link>
            {categories.map((category) => (
              <Link key={category.id} to={`/catalog?type=${category.id}`}>
                {category.menu}
              </Link>
            ))}
            <Link to="/textures">Каталог фактур</Link>
            <Link to="/projects">Наши работы</Link>
            <Link to="/certificates">Сертификаты качества</Link>
            {knowledgeLinks.map(([href, label]) => (
              <Link key={href} to={href}>
                {label}
              </Link>
            ))}
            <Link to="/news">Новости/Отзывы</Link>
            <Link to="/dealers">Стать дилером</Link>
            <Link to="/contacts">Где купить</Link>
            <Link to="/calculator">Калькулятор</Link>
            <Link to="/cart">Корзина{count > 0 ? ` (${count})` : ""}</Link>
          </div>
        ) : null}
      </header>
      <main id="content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <Link to="/" className="footer-logo">
              <img src={media.brand.logo} alt="CROST" />
            </Link>
            <p>{contacts.company}</p>
            <p>
              {contacts.inn}
              <br />
              {contacts.ogrn}
            </p>
            <p>
              <a href={contacts.phoneHref ?? undefined}>{contacts.phone}</a>
              <br />
              {contacts.hours}
              <br />
              {contacts.email}
              <br />
              <a href={contacts.messengers.telegram.href} rel="noreferrer">
                {contacts.messengers.telegram.label}: {contacts.messengers.telegram.value}
              </a>
              <br />
              {contacts.messengers.max.label}: {contacts.messengers.max.value}
            </p>
          </div>
          <div>
            <h2>Каталог</h2>
            <Link to="/catalog">Весь каталог</Link>
            {categories.map((category) => (
              <Link key={category.id} to={`/catalog?type=${category.id}`}>
                {category.title}
              </Link>
            ))}
            <Link to="/textures">Каталог фактур</Link>
          </div>
          <div>
            <h2>Полезное</h2>
            <Link to="/knowledge">База знаний</Link>
            <Link to="/school">Школа мастеров</Link>
            <Link to="/certificates">Сертификаты</Link>
            <Link to="/calculator">Калькулятор</Link>
            <Link to="/samples">Образцы</Link>
            <Link to="/effects">Эффекты</Link>
            <Link to="/lime">Известь</Link>
            <Link to="/clients">Клиентам</Link>
            <Link to="/masters">Мастерам</Link>
            <Link to="/designers">Дизайнерам</Link>
            <Link to="/library">Библиотека</Link>
          </div>
          <div>
            <h2>Контакты</h2>
            <Link to="/contacts">Связаться</Link>
            <Link to="/where">Дистрибьюторы</Link>
            <Link to="/dealers">Стать дилером</Link>
            <Link to="/about">О компании</Link>
            <Link to="/privacy">Политика конфиденциальности</Link>
            <Link to="/map">Карта сайта</Link>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <p>© {new Date().getFullYear()} CROST®</p>
          <p>Заказ этой версии сохраняется в браузере и никуда не отправляется. Цены с артикулом DEMO — не прайс завода.</p>
        </div>
      </footer>
      <FloatContacts />
    </div>
  );
}
