import type { ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { productBySlug } from "../data.ts";
import type { Product } from "../types.ts";
import { Crumb, useTitle } from "../ui.tsx";

export const limeLinks = [
  ["/knowledge/lime", "Почему известь"],
  ["/knowledge/lime/client", "Заказчику"],
  ["/knowledge/lime/master", "Мастеру"],
  ["/knowledge/lime/foreman", "Прорабу"],
  ["/knowledge/lime/designer", "Дизайнеру"],
  ["/knowledge/lime/specifier", "Проектировщику"],
  ["/knowledge/lime/compare", "Сравнение основ"],
  ["/knowledge/lime/choose", "Как выбрать и заказать"],
] as const;

const plasters = ["izvestkovyy-travertin", "izvestkovyy-marmorino", "izvestkovaya-venetsianka"];

function LimeNav() {
  return (
    <nav className="lime-nav" aria-label="Раздел Известь">
      {limeLinks.map(([href, label]) => (
        <NavLink key={href} to={href} end={href === "/knowledge/lime"}>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

function Frame({ title, crumb, children }: { title: string; crumb?: string; children: ReactNode }) {
  useTitle(title);
  return (
    <div className="wrap section lime-page">
      <Crumb items={crumb ? [{ label: "База знаний", to: "/knowledge" }, { label: "Известь", to: "/knowledge/lime" }, { label: crumb }] : [{ label: "База знаний", to: "/knowledge" }, { label: "Известь" }]} />
      <LimeNav />
      <h1>{title}</h1>
      {children}
    </div>
  );
}

function Actions({
  links,
}: {
  links: { href: string; label: string; primary?: boolean }[];
}) {
  return (
    <div className="btn-row">
      {links.map((item) => (
        <Link key={item.href + item.label} className={item.primary ? "btn btn-primary" : "btn btn-ghost"} to={item.href}>
          {item.label}
        </Link>
      ))}
    </div>
  );
}

function downloadCard(name: string, lines: string[]) {
  const body = [
    "Crost. Демонстрационная техкарта",
    "Это текстовая заглушка. Технологическая карта Crost не приложена, режим на объекте из неё не брать.",
    "",
    name,
    ...lines,
  ].join("\n");
  const url = URL.createObjectURL(new Blob([body], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "crost-lime-tehkarta-zaglushka.txt";
  link.click();
  URL.revokeObjectURL(url);
}

function CardButton({ title, lines }: { title: string; lines: string[] }) {
  return (
    <button type="button" className="btn btn-ghost" onClick={() => downloadCard(title, lines)}>
      Скачать техкарту-заглушку
    </button>
  );
}

function ProductLinks({ slugs }: { slugs: string[] }) {
  const list = slugs.map((slug) => productBySlug(slug)).filter((item): item is Product => Boolean(item));
  return (
    <ul>
      {list.map((product) => (
        <li key={product.slug}>
          <Link to={`/catalog/${product.slug}`}>{product.name}</Link>
          {product.inStock ? " — есть в наличии, можно положить в корзину" : " — в наличии нет, оформляется заказом"}
        </li>
      ))}
    </ul>
  );
}

export function LimePage() {
  return (
    <Frame title="Почему известь">
      <p className="lead">
        Декоративная штукатурка и краска для жилой стены должны быть известковыми. Полимерная плёнка красит поверхность.
        Известь строит минеральный слой: свет сидит в массе, стена остаётся паропроницаемой, ремонт идёт тем же материалом.
      </p>
      <div className="grid-2">
        <article className="panel">
          <h2>Слой, а не плёнка</h2>
          <p>Известковое вяжущее схватывается в минеральную массу. Отдельный воск или лак в опубликованной линейке Crost не назван.</p>
        </article>
        <article className="panel">
          <h2>Пар уходит</h2>
          <p>Минеральный слой пропускает пар. Это не гидроизоляция и не разрешение на мокрый душ: воду держат другие узлы, известь даёт стене сохнуть.</p>
        </article>
        <article className="panel">
          <h2>Цвет в массе</h2>
          <p>Тон известковой штукатурки и известковой краски читается глубже плёночного колера. Царапина остаётся в том же материале, а не белым пластиком под краской.</p>
        </article>
        <article className="panel">
          <h2>Краска тоже</h2>
          <p>Речь не только о фактуре. Ровная окраска жилой стены тем же правилом начинается с известковой краски, а не с укрывистой полимерной.</p>
        </article>
      </div>
      <p>
        Щелочность минерального слоя не заменяет антиплесневую обработку и не лечит сырость. Если основание мокрое, сначала сушат и защищают узел, потом выбирают декор.
      </p>
      <h2>Дальше по роли</h2>
      <div className="grid-4">
        {limeLinks.slice(1).map(([href, label]) => (
          <Link key={href} to={href} className="tile">
            <h3>{label}</h3>
          </Link>
        ))}
      </div>
      <Actions
        links={[
          { href: "/catalog?type=lime", label: "Купить известковую штукатурку", primary: true },
          { href: "/samples?effect=travertine", label: "Заказать образец" },
        ]}
      />
    </Frame>
  );
}

export function LimeClientPage() {
  return (
    <Frame title="Заказчику" crumb="Заказчику">
      <p className="lead">Вам жить с этой стеной. Известь выбирают не «для состава в смете», а чтобы комната не выглядела окрашенным пластиком.</p>
      <h2>Что вы получаете</h2>
      <ul className="steps">
        <li>Матовая минеральная стена: TRAVERTIN, MARMO, VENEZIANA LIME. Чем закрывать блеск, в опубликованной линейке не названо.</li>
        <li>Мелкий ремонт тем же составом. Не нужно вскрывать плёнку до основания из-за одной потёртости.</li>
        <li>Понятный запрет: известь не облицовывает чашу душа и не заменяет гидроизоляцию у мойки.</li>
      </ul>
      <p>Попросите в договоре имя материала, а не слова «декоративная штукатурка». Иначе на объект приедет акрил, потому что его проще закрыть за смену.</p>
      <h2>Что купить</h2>
      <ProductLinks slugs={plasters} />
      <Actions
        links={[
          { href: "/catalog/izvestkovyy-travertin", label: "Купить травертин", primary: true },
          { href: "/samples?effect=marble", label: "Заказать образец мрамора" },
          { href: "/knowledge/lime/compare", label: "Сравнить с акрилом" },
        ]}
      />
    </Frame>
  );
}

export function LimeMasterPage() {
  return (
    <Frame title="Мастеру" crumb="Мастеру">
      <p className="lead">Известь прощает меньше спешки, чем акрил, и больше говорит о руке. Вести её нужно системой, а не набором случайных банок.</p>
      <h2>Как работать</h2>
      <ul className="steps">
        <li>Грунт — кварцевый, из той же витрины. Чужой грунт меняет впитывание, и второй слой пятнит.</li>
        <li>Слои тонкие. Рисунок травертина и полировка венецианки делаются кельмой, а не толщиной «под плитку».</li>
        <li>Чем закрывать слой, смотрите в паспорте. Отдельный воск и лак на сайте завода не названы.</li>
        <li>Второй проход только по высохшему первому. Часы из паспорта сюда не подставлены: их нет в поставке.</li>
      </ul>
      <CardButton
        title="Конспект для мастера"
        lines={[
          "1. Кварцевый грунт системы, без пропусков.",
          "2. Известковый слой тонкими проходами.",
          "3. Воск системы после высыхания декора.",
          "4. Не подменять известковый слой чужим финишем.",
          "5. Душевую чашу этим составом не делать.",
        ]}
      />
      <Actions
        links={[
          { href: "/school/schedule", label: "Записаться в школу", primary: true },
          { href: "/catalog?type=lime", label: "Купить состав" },
          { href: "/system?material=izvestkovyy-travertin", label: "Собрать систему" },
        ]}
      />
    </Frame>
  );
}

export function LimeForemanPage() {
  return (
    <Frame title="Прорабу" crumb="Прорабу">
      <p className="lead">Срыв случается не на кельме, а в строке сметы: «декоративка» без вяжущего. Подрядчик привозит то, что быстрее сохнет.</p>
      <h2>Что зафиксировать до закупки</h2>
      <ul className="steps">
        <li>Вяжущее: известь. Не «или аналог», если в проекте известковая стена.</li>
        <li>В опубликованной линейке названы грунт PRIMER LIME и известковые составы. Отдельная защита не названа.</li>
        <li>Выкрас на стене объекта до заказа объёма. Планшет в офисе не равен свету квартиры.</li>
        <li>Приёмка по сухому слою. Закрывать сырой декор, чтобы сдать этаж, нельзя.</li>
      </ul>
      <p>Замена на акрил «чтобы не ждать» меняет предмет договора. Это уже другая стена, и её надо согласовать заново, а не провести как ту же позицию.</p>
      <CardButton
        title="Каркас строки для производства работ"
        lines={[
          "Основание: сухое, без сыпучего слоя.",
          "Грунт: кварцевый, система Crost, демонстрационная позиция.",
          "Декор: известковый состав по карточке, без замены на акрил.",
          "Защита: в линейке не названа, в паспорте «уточняется».",
          "Выкрас на объекте до объёма.",
          "Режим сушки из паспорта Crost не приложен.",
        ]}
      />
      <Actions
        links={[
          { href: "/calculator?material=izvestkovyy-travertin", label: "Посчитать банки", primary: true },
          { href: "/catalog?type=lime", label: "Смета по известковым" },
          { href: "/order?type=invoice&material=izvestkovyy-travertin&pack=15&qty=1", label: "Счёт на объект" },
        ]}
      />
    </Frame>
  );
}

export function LimeDesignerPage() {
  return (
    <Frame title="Дизайнеру" crumb="Дизайнеру">
      <p className="lead">Известковая стена держит свет в массе. Это другой инструмент, чем укрывистая краска: тон, фактура и защита решаются до презентации заказчику.</p>
      <h2>Чем пользоваться в проекте</h2>
      <ul className="steps">
        <li>Травертин — горизонтальный камень. Мрамор — облачный марморино или полированная венецианка. Это разные задачи, не два имени одной банки.</li>
        <li>Палитра витрины демонстрационная, но логика верная: известняк, песок, глина. Холодный «пластиковый» белый здесь не цель.</li>
        <li>Образец заказывают до защиты концепции. Иначе заказчик утверждает картинку, а на стене оказывается акрил с похожим названием эффекта.</li>
        <li>Выезд с планшетами и карточки материалов — на странице для дизайнера. Этот текст объясняет, почему известь; там оформляется работа по объекту.</li>
      </ul>
      <Actions
        links={[
          { href: "/samples?effect=travertine", label: "Заказать образец", primary: true },
          { href: "/designers", label: "Выезд и контакт проекта" },
          { href: "/effects/marble", label: "Смотреть мрамор" },
        ]}
      />
      <p>
        <CardButton
          title="Карточка для альбома"
          lines={[
            "Эффект: травертин или мрамор.",
            "Основа: известь.",
            "Защита: «уточняется».",
            "Не для чаши душа.",
            "Цвета и фото Crost в файл не вложены.",
          ]}
        />
      </p>
    </Frame>
  );
}

export function LimeSpecifierPage() {
  return (
    <Frame title="Проектировщику" crumb="Проектировщику">
      <p className="lead">В спецификации должно быть вяжущее, слой и граница применения. Слоган «декоративное покрытие» не спецификация.</p>
      <h2>Что писать</h2>
      <ul className="steps">
        <li>Основа: воздушная известь в готовом составе. Не «минеральная или полимерная по наличию».</li>
        <li>Слои: PRIMER LIME, известковый декоративный слой или OREOL LIME. Защита в линейке не названа.</li>
        <li>Расход брать из карточки и помечать, что в этой версии сайта он демонстрационный. Не переносить чужие цифры из паспорта, которого нет.</li>
        <li>Исключения той же строкой: слой не является гидроизоляцией, не применяется в чаше душа, класс пожарной безопасности не указан, пока нет документа.</li>
      </ul>
      <p>Силикатная и силиконовая логика фасада этим разделом не подменяется. Для интерьерного декоративного слоя в спецификации первая основа — известь.</p>
      <CardButton
        title="Каркас примечания в спецификацию"
        lines={[
          "Декоративный слой: готовый известковый состав.",
          "Грунт системы с кварцевым наполнителем.",
          "Защита: «уточняется».",
          "Не гидроизоляция. Не чаша душа.",
          "Класс пожарной безопасности: не указан, документ не приложен.",
          "Расход: см. карточку витрины, цифра демонстрационная.",
        ]}
      />
      <h2>Карточки, на которые можно сослаться</h2>
      <ProductLinks slugs={[...plasters, "izvestkovaya-kraska"]} />
      <Actions links={[{ href: "/catalog?type=lime", label: "Открыть известковые позиции", primary: true }]} />
    </Frame>
  );
}

export function LimeComparePage() {
  return (
    <Frame title="Сравнение основ" crumb="Сравнение основ">
      <p className="lead">
        Сравниваются вяжущие, не марки. Для декоративной штукатурки и краски в интерьере первая основа — известь. Остальные решают другие задачи.
      </p>
      <div className="table-wrap">
        <table className="compare">
          <thead>
            <tr>
              <th>Основа</th>
              <th>Как держится слой</th>
              <th>Где уместна</th>
              <th>Почему не с неё начинают декор</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>Известь</th>
              <td>Минеральная масса, пар проходит, цвет в толщине тонкого слоя.</td>
              <td>Жилые и общественные стены: фактура и известковая окраска.</td>
              <td>Это как раз начало. Не ставят под постоянную воду.</td>
            </tr>
            <tr>
              <th>Акрил</th>
              <td>Полимерная плёнка. Эластичнее, быстрее закрывает смену, хуже отпускает пар.</td>
              <td>Когда нужно пережить подвижку основания или собрать эффект, который известь не обещает.</td>
              <td>Плёнка стареет иначе и выглядит иначе. Похожее имя эффекта не делает стену известковой.</td>
            </tr>
            <tr>
              <th>Силикат</th>
              <td>Минеральное сцепление с минеральным основанием, свой грунт, своя палитра.</td>
              <td>Минеральные фасады и основания, где силикатная система уже задана.</td>
              <td>Это не замена известковому декору комнаты и не «та же известь, только крепче».</td>
            </tr>
            <tr>
              <th>Силикон</th>
              <td>Водоотталкивающая фасадная логика.</td>
              <td>Улица, где задача — сбрасывать воду с окраски.</td>
              <td>Интерьерную декоративную стену силиконом не улучшают.</td>
            </tr>
            <tr>
              <th>Цемент в декоре</th>
              <td>Жёсткий минеральный слой другой пластики.</td>
              <td>Бетонный рисунок и нагрузка, если это прямо указано в карточке.</td>
              <td>Прочность не повод подменить известковый мрамор или травертин.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Акриловые позиции в каталоге остаются для тех задач, где известь не обещана. Для штукатурки с каменным или мраморным рисунком и для краски жилой комнаты берут известь.
      </p>
      <Actions
        links={[
          { href: "/catalog?type=lime", label: "Купить известь", primary: true },
          { href: "/knowledge/lime/choose", label: "Как заказать" },
        ]}
      />
    </Frame>
  );
}

export function LimeChoosePage() {
  return (
    <Frame title="Как выбрать и заказать" crumb="Как выбрать и заказать">
      <p className="lead">Сначала эффект, потом образец, потом банки. Известковая краска в этой витрине идёт заказом: на складе её нет.</p>
      <ol className="steps">
        <li>
          Выберите рисунок: <Link to="/effects/travertine">травертин</Link> или <Link to="/effects/marble">мрамор</Link>.
        </li>
        <li>
          Закажите выкрас, пока не утвердили объём. <Link to="/samples?effect=travertine">Образец травертина</Link>.
        </li>
        <li>
          Посчитайте упаковки. <Link to="/calculator?material=izvestkovyy-travertin">Калькулятор по травертину</Link>.
        </li>
        <li>Купите штукатурку, которая есть в наличии, или закажите известковую краску.</li>
        <li>
          Мастеру — <Link to="/school">школа</Link>. Дизайнеру — <Link to="/designers">образцы, выезд и проект</Link>.
        </li>
      </ol>
      <h2>Известковые позиции</h2>
      <ProductLinks slugs={[...plasters, "izvestkovaya-kraska"]} />
      <Actions
        links={[
          { href: "/catalog?type=lime", label: "Каталог известковых", primary: true },
          { href: "/catalog/izvestkovaya-kraska", label: "Заказать известковую краску" },
          { href: "/school/schedule", label: "Запись в школу" },
        ]}
      />
    </Frame>
  );
}
