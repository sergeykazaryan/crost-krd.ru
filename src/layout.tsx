import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, Send, X } from "lucide-react";
import { contacts } from "./brand.ts";
import { useCart } from "./cart.tsx";
import { categories } from "./data.ts";
import { media } from "./media.ts";

const concepts = [
  ["/concept-a", "A"],
  ["/concept-b", "B"],
  ["/concept-c", "C"],
] as const;

function ConceptSwitch({ pathname }: { pathname: string }) {
  const path = pathname.replace(/\/$/, "") || "/";
  const onConcept = concepts.some(([href]) => path === href);
  if (path !== "/" && !onConcept) return null;
  return (
    <p className="concept-switch">
      <span>Варианты дизайна:</span>
      {concepts.map(([href, label], index) => (
        <span key={href}>
          {index > 0 ? " · " : " "}
          <Link to={href} className={path === href ? "on" : undefined} aria-current={path === href ? "page" : undefined}>
            {label}
          </Link>
        </span>
      ))}
    </p>
  );
}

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
  const [who, setWho] = useState(false);

  useEffect(() => {
    setMenu(false);
    setAssort(false);
    setWho(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenu(false);
        setAssort(false);
        setWho(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const catalogOn = location.pathname.startsWith("/catalog") || location.pathname.startsWith("/textures");
  const whoOn = ["/private-buyers", "/masters", "/designers", "/contractors", "/builders"].some((path) => location.pathname === path || location.pathname.startsWith(`${path}/`));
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
          <nav className="desktop-nav" aria-label="Основное">
            <NavLink to="/knowledge" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>База знаний</NavLink>
            <div className={`dropdown ${assort ? "open" : ""}`}>
              <button type="button" className={catalogOn ? "nav-link active" : "nav-link"} aria-expanded={assort} onClick={() => setAssort((value) => !value)}>
                Материалы и фактуры
              </button>
              {assort ? (
                <div className="dropdown-panel" role="menu">
                  <Link to="/catalog">Каталог материалов</Link>
                  <Link to="/textures">Каталог фактур</Link>
                  {categories.map((category) => (
                    <Link key={category.id} to={`/catalog?type=${category.id}`}>{category.menu}</Link>
                  ))}
                </div>
              ) : null}
            </div>
            <div className={`dropdown ${who ? "open" : ""}`}>
              <button type="button" className={whoOn ? "nav-link active" : "nav-link"} aria-expanded={who} onClick={() => { setWho((value) => !value); setAssort(false); }}>
                Для кого
              </button>
              {who ? (
                <div className="dropdown-panel" role="menu">
                  <Link to="/private-buyers">Частным покупателям</Link>
                  <Link to="/masters">Мастерам</Link>
                  <Link to="/designers">Дизайнерам</Link>
                  <Link to="/contractors">Подрядным организациям</Link>
                  <Link to="/builders">Строительным компаниям</Link>
                </div>
              ) : null}
            </div>
            <NavLink to="/contacts" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>Шоурум</NavLink>
          </nav>
          <div className="header-tools">
            <a className="phone-pill" href={contacts.phoneHref ?? undefined}>{contacts.phone}</a>
            <a className="icon-link" href={contacts.messengers.telegram.href} rel="noreferrer" aria-label="Telegram"><Send size={16} /></a>
            <Link className="icon-link" to="/contacts#messengers" aria-label="MAX">M</Link>
            <button type="button" className="menu-button" aria-expanded={menu} onClick={() => setMenu((value) => !value)}>
              {menu ? <X size={18} /> : <Menu size={18} />}
              <span>Меню</span>
            </button>
          </div>
        </div>
        {menu ? (
          <div className="mobile-panel wrap">
            <Link to="/knowledge">База знаний</Link>
            <Link to="/knowledge/lime/what">Что такое известь</Link>
            <Link to="/knowledge/lime/why">Почему известь</Link>
            <Link to="/knowledge/lime/vs-acrylic">Известь или акрил</Link>
            <Link to="/knowledge/lime/myths">Мифы</Link>
            <Link to="/knowledge/lime/texture">Как выбрать фактуру</Link>
            <Link to="/private-buyers">Частным покупателям</Link>
            <Link to="/masters">Мастерам</Link>
            <Link to="/contractors">Подрядным организациям</Link>
            <Link to="/builders">Строительным компаниям</Link>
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
            <Link to="/partners">Стать партнёром</Link>
            <Link to="/contacts">Где купить</Link>
            <Link to="/calculator">Калькулятор</Link>
            <Link to="/cart">Корзина{count > 0 ? ` (${count})` : ""}</Link>
          </div>
        ) : null}
      </header>
      <ConceptSwitch pathname={location.pathname} />
      <main id="content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <Link to="/" className="footer-logo">
              <img src={media.brand.logo} alt="CROST" />
            </Link>
            <p>{contacts.showroom.address}</p>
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
            <Link to="/knowledge">База знаний</Link>
            <Link to="/private-buyers">Частным покупателям</Link>
            <Link to="/masters">Мастерам</Link>
            <Link to="/contractors">Подрядным организациям</Link>
            <Link to="/builders">Строительным компаниям</Link>
            <Link to="/designers">Дизайнерам</Link>
            <Link to="/library">Библиотека</Link>
          </div>
          <div>
            <h2>Контакты</h2>
            <Link to="/contacts">Связаться</Link>
            <Link to="/where">Дистрибьюторы</Link>
            <Link to="/partners">Стать партнёром</Link>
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
    </div>
  );
}
