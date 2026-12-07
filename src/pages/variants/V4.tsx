import { Link, useLocation } from "react-router-dom";
import { LeadForm } from "../../components/LeadForm.tsx";
import { frame, Illu, Onward, price, Shell } from "./shell.tsx";
import { useTitle } from "../../ui.tsx";

const faces = [
  ["smooth", "Гладкий камень", "Veneziana Lime", "izvestkovaya-venetsianka", frame.close],
  ["rough", "Природная шероховатость", "Travertin", "izvestkovyy-travertin", frame.stone],
  ["relief", "Рельеф", "Relief", "akrilovyy-pesok", frame.lime],
] as const;

const tones = [
  ["Тёплый камень", frame.tile],
  ["Тихий шёлк", frame.close],
  ["Графит", frame.grey],
  ["Олива", frame.sunset],
] as const;

export function V4Home() {
  useTitle("4 · Образец");
  return (
    <Shell tone="v4">
      <header className="v-prose">
        <p className="kicker">Подбор</p>
        <h1>Какую стену вы хотите</h1>
        <p>Три ответа — три кадра. Не меню кнопок: прокрутите и остановитесь на том, который ближе.</p>
      </header>
      {faces.map(([id, title, effect, slug, src]) => (
        <article key={id} className="v4-ask" style={{ backgroundImage: `url(${src})` }}>
          <Link to={`/v4/box?face=${id}`}>
            <span className="kicker">{effect}</span>
            <strong>{title}</strong>
            <span>{price(slug)}</span>
            <Illu />
          </Link>
        </article>
      ))}
      <section className="v-prose">
        <p className="kicker">Почему</p>
        <p>Марморино — минеральный слой с жилой, не плёнка. Во влажной зоне без прямого душа. Душевую чашу им не облицовывают.</p>
        <Onward to="/v4/box">Собрать набор образцов</Onward>
      </section>
    </Shell>
  );
}

export function V4Box() {
  const face = new URLSearchParams(useLocation().search).get("face") ?? "smooth";
  const chosen = faces.find((item) => item[0] === face) ?? faces[0];
  useTitle("Набор образцов");
  return (
    <Shell tone="v4">
      <section className="v-prose">
        <p className="kicker">Коробка</p>
        <h1>Пять выкрасов</h1>
        <p>
          Вы выбрали «{chosen[1]}», {chosen[2]}. {price(chosen[3])}. В набор входят этот эффект и четыре тона. В шоуруме — без обещания бесплатности, условия уточняется. Доставка — уточняется.
        </p>
        <div className="v4-box">
          {tones.map(([name, src]) => (
            <div key={name} className="v4-swatch">
              <i style={{ backgroundImage: `url(${src})` }} />
              <div>
                <b>{name}</b>
                <Illu />
              </div>
            </div>
          ))}
        </div>
        <p>Площадь потом считают калькулятором. Смета материалов — примерная.</p>
        <Onward to={`/calculator`}>Посчитать метры</Onward>
        <Onward to={`/v4/order?face=${chosen[0]}`}>Заказать этот набор</Onward>
      </section>
    </Shell>
  );
}

export function V4Order() {
  const face = new URLSearchParams(useLocation().search).get("face") ?? "";
  useTitle("Заказ образцов");
  return (
    <Shell tone="v4">
      <section className="v-prose">
        <p className="kicker">Заказ</p>
        <h1>Выкрас или набор</h1>
        <p>Выбор «{face || "не указан"}» попадёт в комментарий. Менеджер перезванивает. Отправка в Telegram и MAX — тот же номер, автоматическая пересылка ещё не подключена.</p>
        <LeadForm type="sample" title="Образцы" texture={face} noteLabel="Эффект, цвет, адрес" />
      </section>
    </Shell>
  );
}
