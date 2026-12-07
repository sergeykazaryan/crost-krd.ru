import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { contacts } from "../../brand.ts";
import { productBySlug } from "../../data.ts";
import { fromPricePerSqm, rub } from "../../logic.ts";
import { asset } from "../../media.ts";

export const shots = {
  macro: { src: asset("/images/concepts/macro.png"), w: 1680, h: 1120 },
  ribbed: { src: asset("/images/concepts/ribbed.png"), w: 1208, h: 1196 },
  interior: { src: asset("/images/concepts/interior.jpg"), w: 1200, h: 1000 },
  stone: { src: asset("/images/concepts/stone.png"), w: 1680, h: 840 },
  lesson: { src: asset("/images/concepts/masterclass.png"), w: 960, h: 1280 },
};

export function sqm(slug: string): string {
  const product = productBySlug(slug);
  return product ? `от ${rub(fromPricePerSqm(product))} / м²` : "уточняется";
}

export function Plate({
  id,
  alt,
  children,
}: {
  id: keyof typeof shots;
  alt: string;
  children?: ReactNode;
}) {
  const shot = shots[id];
  return (
    <figure className="concept-plate" style={{ ["--mw" as string]: `${shot.w}px` }}>
      <img src={shot.src} alt={alt} width={shot.w} height={shot.h} />
      {children ? <figcaption>{children}</figcaption> : null}
    </figure>
  );
}

const rooms = [
  ["/private-buyers/living", "Гостиная", "облачная стена"],
  ["/private-buyers/bedroom", "Спальня", "тихий мрамор"],
  ["/private-buyers/kitchen", "Кухня", "камень, который моют"],
  ["/private-buyers/kids", "Детская", "минеральный слой"],
  ["/private-buyers/horeca", "HoReCa", "общественный интерьер"],
] as const;

export function RoomIndex() {
  return (
    <ol className="concept-index">
      {rooms.map(([to, title, note]) => (
        <li key={to}>
          <Link to={to}>{title}</Link>
          <span>{note}</span>
        </li>
      ))}
    </ol>
  );
}

export function Showroom() {
  return (
    <section className="concept-end">
      <p className="kicker">Шоурум</p>
      <h2>Свет этой комнаты</h2>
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
      <p className="concept-next">
        <Link to="/contacts">Как добраться →</Link>
      </p>
    </section>
  );
}
