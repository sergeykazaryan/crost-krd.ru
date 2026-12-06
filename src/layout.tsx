import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useCart } from "./cart.tsx";
import { categories } from "./data.ts";
import { limeLinks } from "./pages/Lime.tsx";

const moreLinks = [
  ...limeLinks.map(([href, label]) => [label, href] as const),
  ["Каталог", "/catalog"],
  ["Эффекты", "/effects"],
  ["Тренды", "/trends"],
  ["Дизайнерам", "/designers"],
  ["Образцы", "/samples"],
  ["Система покрытия", "/system"],
  ["Колеровка", "/colors"],
  ["Калькулятор", "/calculator"],
  ["База знаний", "/knowledge"],
  ["Видео нанесения", "/knowledge/video"],
  ["Школа", "/school"],
  ["Расписание", "/school/schedule"],
  ["Работы", "/projects"],
  ["Сертификаты", "/certificates"],
  ["О компании", "/about"],
  ["Дилерам", "/dealers"],
  ["Декораторам", "/decorators"],
  ["Где купить", "/where"],
  ["Контакты", "/contacts"],
  ["Карта сайта", "/map"],
] as const;

export function Layout() {
  const { count } = useCart();
  const location = useLocation();
  const [menu, setMenu] = useState(false);
  const [assort, setAssort] = useState(false);
  const [limeMenu, setLimeMenu] = useState(false);

  useEffect(() => {
    setMenu(false);
    setAssort(false);
    setLimeMenu(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenu(false);
        setAssort(false);
        setLimeMenu(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const catalogOn = location.pathname.startsWith("/catalog");
  const limeOn = location.pathname === "/lime" || location.pathname.startsWith("/lime/");

  return (
    <div className="page">
      <a className="skip" href="#content">
        К содержанию
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link to="/" className="brand">
            <span className="mark texture texture-travertine" aria-hidden="true" />
            Crost
          </Link>
          <nav className="desktop-nav" aria-label="Основное">
            <div className={`dropdown ${limeMenu ? "open" : ""}`}>
              <button
                type="button"
                className={limeOn ? "nav-link active" : "nav-link"}
                aria-expanded={limeMenu}
                onClick={() => {
                  setLimeMenu((value) => !value);
                  setAssort(false);
                }}
              >
                Известь
              </button>
              {limeMenu ? (
                <div className="dropdown-panel" role="menu">
                  {limeLinks.map(([href, label]) => (
                    <Link key={href} to={href}>
                      {label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
            <div className={`dropdown ${assort ? "open" : ""}`}>
              <button
                type="button"
                className={catalogOn ? "nav-link active" : "nav-link"}
                aria-expanded={assort}
                onClick={() => {
                  setAssort((value) => !value);
                  setLimeMenu(false);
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
                </div>
              ) : null}
            </div>
            <NavLink to="/effects" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Эффекты
            </NavLink>
            <NavLink to="/trends" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Тренды
            </NavLink>
            <NavLink to="/designers" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Дизайнерам
            </NavLink>
            <NavLink to="/knowledge" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              База знаний
            </NavLink>
            <NavLink to="/school" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Школа
            </NavLink>
            <NavLink to="/where" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Где купить
            </NavLink>
          </nav>
          <div className="header-tools">
            <p className="header-phone">
              <span>+7 812 000-00-00</span>
              <small>демонстрационный</small>
            </p>
            <Link to="/cart" className="cart-link" aria-label={count ? `Корзина, ${count}` : "Корзина"}>
              Корзина
              {count > 0 ? <b>{count}</b> : null}
            </Link>
            <button type="button" className="menu-button" aria-expanded={menu} onClick={() => setMenu((value) => !value)}>
              Меню
            </button>
          </div>
        </div>
        {menu ? (
          <div className="mobile-panel wrap">
            <p className="header-phone">
              <span>+7 812 000-00-00</span>
              <small>демонстрационный</small>
            </p>
            {moreLinks.map(([label, href]) => (
              <Link key={href} to={href}>
                {label}
              </Link>
            ))}
          </div>
        ) : null}
      </header>
      <main id="content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <p className="brand footer-brand">
              <span className="mark texture texture-travertine" aria-hidden="true" />
              Crost
            </p>
            <p>Готовые декоративные покрытия: известковые и акриловые составы, краски, грунты и защита.</p>
            <p className="muted">
              Цены, расходы, цвета, салоны, документы, объекты и расписание на этом сайте демонстрационные. Фото и видео
              Crost не подключены. Заказ сохраняется в браузере и никуда не отправляется.
            </p>
          </div>
          <div>
            <h2>Каталог</h2>
            <Link to="/lime">Известь</Link>
            <Link to="/catalog">Весь ассортимент</Link>
            <Link to="/effects">Эффекты</Link>
            <Link to="/trends">Тренды</Link>
            <Link to="/designers">Дизайнерам</Link>
            <Link to="/samples">Образцы</Link>
            <Link to="/system">Система покрытия</Link>
            <Link to="/colors">Колеровка</Link>
            <Link to="/calculator">Калькулятор</Link>
          </div>
          <div>
            <h2>Мастерам</h2>
            <Link to="/knowledge">База знаний</Link>
            <Link to="/knowledge/video">Видео нанесения</Link>
            <Link to="/school">Школа</Link>
            <Link to="/school/schedule">Расписание</Link>
            <Link to="/decorators">Декораторам</Link>
            <Link to="/dealers">Дилерам</Link>
          </div>
          <div>
            <h2>Компания</h2>
            <Link to="/about">О компании</Link>
            <Link to="/projects">Работы</Link>
            <Link to="/certificates">Сертификаты</Link>
            <Link to="/where">Где купить</Link>
            <Link to="/contacts">Контакты</Link>
            <Link to="/privacy">Политика</Link>
            <Link to="/map">Карта сайта</Link>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <p>+7 812 000-00-00 · номер демонстрационный</p>
          <p>Почта на домене Crost не передана</p>
        </div>
      </footer>
    </div>
  );
}
