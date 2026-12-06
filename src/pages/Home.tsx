import { Link } from "react-router-dom";
import { categories, effects, productBySlug, products, projects, salons } from "../data.ts";
import { limeLinks } from "./Lime.tsx";
import { Calculator, EffectCard, ProductCard, useTitle } from "../ui.tsx";
import { Interior } from "../visuals.tsx";

export function HomePage() {
  useTitle("Crost");
  const shelf = products.filter((item) => item.category === "lime" && item.inStock).slice(0, 3);
  const preview = salons.slice(0, 2);
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="kicker">Известковые декоративные покрытия</p>
          <h1>Штукатурка и краска, с которых стоит начинать: известь</h1>
          <p className="lead">
            Crost разбирает известковую стену по ролям и сразу даёт банку, образец и расчёт. Акрил в каталоге есть, но для
            декоративной штукатурки и краски это не первая основа.
          </p>
          <div className="btn-row">
            <Link className="btn btn-primary" to="/lime">
              Известь
            </Link>
            <Link className="btn btn-ghost" to="/catalog?type=lime">
              В каталог
            </Link>
          </div>
          <p>
            <Link to="/samples?effect=travertine">Заказать образец известкового травертина</Link>
          </p>
          <p className="muted">Телефон в шапке демонстрационный. Заказы этой версии остаются в вашем браузере.</p>
        </div>
        <div className="hero-visual">
          <Interior texture="travertine" caption="Демонстрационная фактура стены" />
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <div>
            <p className="kicker">Консультация</p>
            <h2>Известь</h2>
            <p>
              Отдельный раздел, не статья и не фильтр каталога. Заказчик, мастер, прораб, дизайнер и проектировщик
              получают свой разбор и следующий шаг: купить, взять образец или скачать карту-заглушку.
            </p>
          </div>
          <Link to="/lime">Весь раздел</Link>
        </div>
        <div className="grid-4">
          {limeLinks.map(([href, label]) => (
            <Link key={href} to={href} className="tile">
              <h3>{label}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Ассортимент</h2>
          <Link to="/catalog">Весь каталог</Link>
        </div>
        <div className="grid-4">
          {categories.map((category) => (
            <Link key={category.id} to={`/catalog?type=${category.id}`} className="tile">
              <h3>{category.title}</h3>
              <p>{category.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Эффекты</h2>
          <Link to="/effects">Все эффекты</Link>
        </div>
        <div className="grid-4">
          {effects.map((effect) => (
            <EffectCard key={effect.slug} effect={effect} />
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="grid-2 entry-row">
          <Link to="/designers" className="entry">
            <p className="kicker">Для проектов</p>
            <h2>Дизайнерам</h2>
            <p>Фактуры, карточки материалов, образцы, выезд и контакт по объекту.</p>
          </Link>
          <Link to="/trends" className="entry">
            <p className="kicker">Сезон</p>
            <h2>Тренды</h2>
            <p>Шесть сочетаний цвета и фактуры со ссылками в каталог. Это не статья базы знаний.</p>
          </Link>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Известковые банки в наличии</h2>
          <Link to="/catalog">Смотреть фасовки</Link>
        </div>
        <div className="grid-3">
          {shelf.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Объекты</h2>
          <Link to="/projects">Все работы</Link>
        </div>
        <div className="grid-4">
          {projects.map((project) => {
            const material = productBySlug(project.materialSlug);
            if (!material) return null;
            return (
              <Link key={project.slug} to={`/projects/${project.slug}`} className="project-card">
                <Interior texture={material.texture} caption={project.room} />
                <h3>{project.title}</h3>
                <p>
                  {project.city} · {project.year}
                </p>
                <p className="muted">{material.name}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="wrap section split">
        <div>
          <h2>Школа мастеров</h2>
          <p>
            Программа объясняет систему «грунт — декор — защита». Даты набора Crost не передал, поэтому ближайшего
            мастер-класса в расписании нет.
          </p>
          <div className="btn-row">
            <Link className="btn btn-primary" to="/school/schedule">
              Сообщить о наборе
            </Link>
            <Link className="btn btn-ghost" to="/school">
              О программе
            </Link>
          </div>
        </div>
        <div className="panel">
          <p className="kicker">Ближайший мастер-класс</p>
          <h3>Дата не назначена</h3>
          <p className="muted">Запись откроется, когда появится расписание. Сейчас форма только просит сообщить о наборе.</p>
        </div>
      </section>

      <section className="wrap section split">
        <div>
          <h2>Калькулятор</h2>
          <p>Площадь переводится в килограммы, число упаковок и сумму. Расход берётся из демонстрационной карточки.</p>
          <Calculator compact />
        </div>
        <div>
          <h2>Где купить</h2>
          <ul className="salon-list">
            {preview.map((salon) => (
              <li key={salon.id}>
                <strong>{salon.city}</strong>
                <p>{salon.name}</p>
                <p className="muted">{salon.address}</p>
              </li>
            ))}
          </ul>
          <Link to="/where">Полный список точек</Link>
        </div>
      </section>
    </>
  );
}
