import { Link } from "react-router-dom";
import { brand } from "../brand.ts";
import { productBySlug, projects } from "../data.ts";
import { media, productGalleryId } from "../media.ts";
import { Photo } from "../components/Photo.tsx";
import { BuyingPath } from "../components/LeadForm.tsx";
import { limePages } from "../content/structure.ts";
import { useTitle } from "../ui.tsx";

const featured = [
  ["akrilovyy-art-beton", "Декоративная штукатурка для имитации фактуры камня"],
  ["akrilovyy-mikrotsement", "Декоративная штукатурка для имитации фактуры мрамора и микроцемента"],
  ["izvestkovyy-travertin", "Декоративная штукатурка для имитации натурального камня травертин"],
  ["kvarcevyy-grunt", "Грунт на известковой основе с мраморным песком"],
] as const;

export function HomePage() {
  useTitle("CROST | Декоративная штукатурка");
  return (
    <>
      <section className="brand-hero">
        <Photo id="close" className="hero-sky" alt="Крупный план известковой фактуры Crost" priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="wrap hero-copy">
          <p className="kicker">Краснодар · известковые покрытия</p>
          <h1>Декоративная штукатурка в Краснодаре</h1>
          <p>{brand.tagline}</p>
          <div className="btn-row">
            <Link className="btn btn-primary" to="/textures">Подобрать фактуру</Link>
            <Link className="btn btn-ghost" to="/contacts">Записаться в шоурум</Link>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <p className="kicker">Для кого</p>
        <h2>Пять входов в одну известь</h2>
        <div className="audience-grid">
          <Link className="audience-card" to="/private-buyers">
            <Photo id="interior" alt="" sizes="(max-width: 720px) 100vw, 33vw" />
            <div>
              <p className="kicker">Частным покупателям</p>
              <h3>Стена, которая дышит и остаётся спокойной</h3>
              <p>Фактура, уход и понятная цена за метр.</p>
              <span>Смотреть направление</span>
            </div>
          </Link>
          <Link className="audience-card" to="/masters">
            <Photo id="close" alt="" sizes="(max-width: 720px) 100vw, 33vw" />
            <div>
              <p className="kicker">Мастерам</p>
              <h3>Научиться класть известь в шоуруме</h3>
              <p>Ступени, карты слоёв и разбор ошибок.</p>
              <span>Открыть программу</span>
            </div>
          </Link>
          <Link className="audience-card" to="/designers">
            <Photo id="marble" alt="" sizes="(max-width: 720px) 100vw, 33vw" />
            <div>
              <p className="kicker">Дизайнерам</p>
              <h3>Фактуры и спецификация для проекта</h3>
              <p>Коллекции, JPG и запрос образцов.</p>
              <span>Собрать папку</span>
            </div>
          </Link>
          <Link className="audience-card" to="/contractors">
            <Photo id="sand" alt="" sizes="(max-width: 720px) 100vw, 50vw" />
            <div>
              <p className="kicker">Подрядным организациям</p>
              <h3>Объём, техкарты и обучение бригады</h3>
              <p>Поставка и сопровождение. Условия — уточняется.</p>
              <span>Запросить условия</span>
            </div>
          </Link>
          <Link className="audience-card" to="/builders">
            <Photo id="stone" alt="" sizes="(max-width: 720px) 100vw, 50vw" />
            <div>
              <p className="kicker">Строительным компаниям</p>
              <h3>Системы для жилых и общественных зданий</h3>
              <p>Фасад, интерьер и пакет для проекта.</p>
              <span>Обсудить объект</span>
            </div>
          </Link>
        </div>
      </section>
      <section className="wrap section">
        <h2>Как покупают</h2>
        <BuyingPath />
        <p><Link to="/knowledge">База знаний</Link> начинается с извести.</p>
        <ul>
          {limePages.map((page) => (
            <li key={page.slug}><Link to={`/knowledge/lime/${page.slug}`}>{page.title}</Link></li>
          ))}
        </ul>
      </section>
      <section className="wrap section">
        <h2>Доверие</h2>
        <p><Link to="/projects">Объекты</Link> — фото Краснодара пока заглушки.</p>
        <p className="banner">Отзывы Яндекс Карт — заглушка, виджет не подключён.</p>
        <p><Link to="/certificates">Сертификаты</Link> — файлы «уточняется».</p>
      </section>

      <section className="wrap section company-split">
        <div>
          <p className="kicker">[ Компания ]</p>
          <p>
            CROST® придерживается экологического направления и производит материалы, используя безопасные ингредиенты, в
            том числе декоративную штукатурку из натуральной гашеной извести. Материалы являются нетоксичными,
            негорючими, паропроницаемыми. Собственное производство позволяет выпускать любые партии продукции, вследствие
            чего Crost® пользуется высоким спросом как у частных клиентов при отделке квартир, так и у крупных
            застройщиков, на социальных объектах и для реставрации объектов культурного наследия.
          </p>
          <p>
            CROST® — это успешная российская компания-производитель декоративных штукатурок и красок с 2011 года. За это
            время компания сумела завоевать доверие покупателей и профессионалов.
          </p>
          <p>
            <Link to="/about">[ Мероприятия и обучение от компании ]</Link>
          </p>
        </div>
        <Photo id="interior" alt="Интерьер с декоративной штукатуркой Crost" sizes="(max-width: 720px) 100vw, 45vw" />
      </section>

      <section className="wrap section">
        <h2 className="display">Мероприятия и обучение от компании</h2>
        <div className="grid-2">
          <article className="feature-card">
            <Photo id="blush" alt="Фактура известковой штукатурки" sizes="(max-width: 720px) 100vw, 40vw" />
            <div>
              <h3>Школа мастеров</h3>
              <p>Полноценные курсы для повышения квалификации или освоения новой профессии.</p>
              <Link to="/school">Подробнее</Link>
            </div>
          </article>
          <article className="feature-card">
            <Photo id="warm" alt="Фактура покрытия" sizes="(max-width: 720px) 100vw, 40vw" />
            <div>
              <h3>Мастер-классы</h3>
              <p>Расписание ближайших мастер-классов и запись на них.</p>
              <Link to="/school/schedule">Расписание</Link>
            </div>
          </article>
        </div>
      </section>

      <section className="wrap section">
        <p className="kicker">[ Продукция ]</p>
        <h2 className="display">Ассортимент</h2>
        <p className="lead">
          Декоративные материалы на известковой основе. Использование натуральных материалов в дизайне штукатурки
          является важной тенденцией: известь даёт экологичную стену и фактуру камня, мрамора или бетона.
        </p>
        <div className="grid-4 product-shelf">
          {featured.map(([slug, line]) => {
            const product = productBySlug(slug);
            if (!product) return null;
            return (
              <Link key={slug} to={`/catalog/${slug}`} className="shelf-card">
                <Photo id={productGalleryId(slug)} alt="" sizes="(max-width: 720px) 100vw, 25vw" />
                <h3>{product.name}</h3>
                <p>{line}</p>
              </Link>
            );
          })}
        </div>
        <p>
          <Link className="btn btn-primary" to="/catalog">
            Перейти в каталог
          </Link>
        </p>
      </section>

      <section className="wrap section">
        <p className="kicker">[ Проекты ]</p>
        <h2 className="display">Наши работы</h2>
        <p>Мы гордимся реализованными проектами и сотрудничеством с лучшими компаниями России. Примеры работ:</p>
        <div className="grid-3">
          {projects.map((project) => (
            <Link key={project.slug} to={`/projects/${project.slug}`} className="work-card">
              <Photo id={project.slug === "zhk-fusion" ? "interior" : project.slug === "zhk-golden" ? "stone" : "marble"} alt="" sizes="(max-width: 720px) 100vw, 30vw" />
              <p className="kicker">[ Жилой комплекс ]</p>
              <h3>{project.title}</h3>
              <p>{project.year}</p>
            </Link>
          ))}
        </div>
        <p>
          <Link to="/projects">Больше проектов</Link>
        </p>
      </section>

      <section className="partner-band">
        <div className="wrap">
          <h2>
            Мы ищем партнеров
            <br />
            в регионах России
          </h2>
          <Link className="btn btn-red" to="/partners">
            Узнай условия сотрудничества
          </Link>
        </div>
      </section>

      <section className="wrap section">
        <p className="kicker">[ Качество ]</p>
        <h2 className="display">Сертификаты</h2>
        <div className="cert-row">
          <img src={media.certificates.registration} alt="Свидетельство о государственной регистрации продукции" />
          <div>
            <p>Свидетельство о государственной регистрации продукции. Срок действия не ограничен.</p>
            <p>Штукатурки: SENATOR, SENATOR FINE, TRAVERTIN, VENEZIANA LIME, MARMO.</p>
            <p>Также в линейке: PRIMER LIME, OREOL LIME, ETERNA, VENEZIANA, PLASTER, RELIEF, PLASTER FINE, RELIEF FINE.</p>
            <Link to="/certificates">Сертификаты качества</Link>
          </div>
        </div>
      </section>
    </>
  );
}
