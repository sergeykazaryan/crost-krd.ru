import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { contacts } from "../../brand.ts";
import { productBySlug } from "../../data.ts";
import { fromPricePerSqm, rub } from "../../logic.ts";
import { asset } from "../../media.ts";
import "./variants.css";

export const frame = {
  lime: asset("/images/v/lime-wall.webp"),
  sunset: asset("/images/v/lime-sunset.webp"),
  window: asset("/images/v/lime-window.webp"),
  bath: asset("/images/v/tadelakt.webp"),
  process: asset("/images/v/tadelakt-lime.webp"),
  stone: asset("/images/v/travertine.webp"),
  tile: asset("/images/v/travertine-tile.webp"),
  grey: asset("/images/v/travertine-grey.webp"),
  relief: asset("/images/v/relief.webp"),
  close: asset("/images/v/closeup.webp"),
};

const variants = [
  ["/v1", "1 Ателье", "Мастерская: известь как ремесло, каждая стена — глава."],
  ["/v2", "2 Идеи с ценой", "Готовая стена для комнаты: интерьер, эффект и цена за метр."],
  ["/v3", "3 Шоурум", "Приглашение на Суздальскую: всё, что на сайте, можно потрогать."],
  ["/v4", "4 Образец", "Три шага от вопроса «какую стену» до набора выкрасов."],
  ["/v5", "5 Академия", "Открытая библиотека систем, техкарт и обучения."],
] as const;

export function VariantBar() {
  const path = useLocation().pathname.replace(/\/$/, "") || "/";
  const current = variants.find(([href]) => path === href || path.startsWith(`${href}/`));
  return (
    <div className="v-switch">
      <p>
        <span>Концепции:</span>
        {variants.map(([href, label], index) => (
          <span key={href}>
            {index > 0 ? " · " : " "}
            <Link to={href} className={current?.[0] === href ? "on" : undefined} aria-current={current?.[0] === href ? "page" : undefined}>
              {label}
            </Link>
          </span>
        ))}
      </p>
      {current ? <p className="v-switch-line">{current[2]}</p> : null}
    </div>
  );
}

export function price(slug: string): string {
  const product = productBySlug(slug);
  if (!product) return "примерно, уточняется";
  return `примерно от ${rub(fromPricePerSqm(product))} / м²`;
}

export function Illu() {
  return <span className="illu">иллюстрация</span>;
}

export function Wide({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="v-wide">
      <img src={src} alt={alt} />
      <Illu />
    </figure>
  );
}

export function Onward({ to, children }: { to: string; children: ReactNode }) {
  return (
    <p className="v-onward">
      <Link to={to}>{children} →</Link>
    </p>
  );
}

export function ShowroomClose() {
  return (
    <section className="v-close">
      <p className="kicker">Шоурум</p>
      <h2>Потрогать на Суздальской</h2>
      <p>{contacts.showroom.address}</p>
      <p>{contacts.hours}</p>
      <p>
        <a href={contacts.phoneHref ?? undefined}>{contacts.phone}</a>
      </p>
      <p>
        <a href={contacts.messengers.telegram.href} rel="noreferrer">
          Telegram
        </a>
        {" · MAX · "}
        {contacts.messengers.max.value}
      </p>
    </section>
  );
}

export function Shell({ tone, children }: { tone: string; children: ReactNode }) {
  return (
    <article className={tone}>
      <VariantBar />
      {children}
    </article>
  );
}
