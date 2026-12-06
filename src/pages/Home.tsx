import { brand, contacts } from "../brand.ts";
import { AudienceLine, ArrowLink, Reveal, Still, StoryFigure } from "../components/Story.tsx";
import { media } from "../media.ts";
import { useTitle } from "../ui.tsx";

export function HomePage() {
  useTitle("CROST | Декоративная штукатурка");
  return (
    <>
      <section className="story-open">
        <StoryFigure id="close" alt="Крупный план известковой фактуры Crost" priority />
        <div className="story-passage">
          <p className="kicker">Краснодар</p>
          <h1>Известковая стена остаётся спокойной</h1>
          <p>{brand.tagline}. Свет сидит в минеральном слое, а не на плёнке.</p>
          <ArrowLink to="/knowledge/lime">Об известковой стене</ArrowLink>
        </div>
      </section>

      <Reveal>
        <section className="story-passage">
          <p className="kicker">Известь</p>
          <h2>Слой, который дышит</h2>
          <p>
            Гашёная известь даёт паропроницаемую стену и цвет в массе. Состав нетоксичен. Расход, часы сушки и класс
            пожарной безопасности партии — уточняется.
          </p>
          <AudienceLine />
          <ArrowLink to="/knowledge/lime/why">Почему выбирают известь</ArrowLink>
        </section>
      </Reveal>

      <Reveal>
        <section>
          <StoryFigure id="marble" alt="Фактура мраморной штукатурки Crost" />
          <div className="story-passage">
            <p className="kicker">Фактуры</p>
            <h2>Камень, мрамор, тихий рельеф</h2>
            <p>Фактуру смотрят вблизи: зерно ловит свет комнаты, а не рисунок с планшета.</p>
            <ArrowLink to="/textures">Смотреть фактуры</ArrowLink>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section>
          <Still
            src={media.catalog.banner}
            alt="Интерьер со стеной из декоративной штукатурки Crost"
            frame={1200}
            width={1200}
            height={1000}
          />
          <div className="story-passage">
            <p className="kicker">Интерьеры</p>
            <h2>Стена в комнате</h2>
            <p>
              На заводе показывают ЖК FUSION, Голден Сити и Классика. Краснодарские съёмки ещё не переданы — здесь только
              то, что уже есть в материалах Crost.
            </p>
            <ArrowLink to="/projects">К работам</ArrowLink>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="story-passage">
          <p className="kicker">Нанесение</p>
          <h2>Сначала грунт, затем фактура</h2>
          <p>
            Мастер ведёт слой за слоем. В шоуруме разбирают ступени, карты и ошибки. Ролики нанесения — уточняется, чужое
            видео не подставляется.
          </p>
          <ArrowLink to="/knowledge/video">Как это наносят</ArrowLink>
        </section>
      </Reveal>

      <Reveal>
        <section>
          <Still
            src={media.contacts.banner}
            alt="Каменная фактура Crost"
            frame={1680}
            width={1680}
            height={840}
          />
          <div className="story-passage">
            <p className="kicker">Шоурум и образец</p>
            <h2>Сверить со светом комнаты</h2>
            <p>
              {contacts.showroom.address}. {contacts.hours}. Образец увозят с собой и смотрят у своего окна.
            </p>
            <ArrowLink to="/samples">Запросить образец</ArrowLink>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="story-passage">
          <p className="kicker">Контакт</p>
          <h2>Написать или зайти</h2>
          <p>
            <a href={contacts.phoneHref ?? undefined}>{contacts.phone}</a>
          </p>
          <p>{contacts.hours}</p>
          <p>Telegram и MAX — тот же номер.</p>
          <ArrowLink to="/contacts">Как добраться</ArrowLink>
        </section>
      </Reveal>
    </>
  );
}
