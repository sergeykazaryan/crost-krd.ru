import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { contacts } from "../../brand.ts";
import { media } from "../../media.ts";
import { LeadForm } from "../../components/LeadForm.tsx";
import "./studios.css";

const pair = [
  ["/cw", "в духе Clayworks"],
  ["/mb", "в духе Matteo Brioni"],
] as const;

export function StudioSwitch({ root }: { root: "/cw" | "/mb" }) {
  const path = useLocation().pathname;
  return (
    <p className="studio-switch">
      <span>Варианты:</span>
      {pair.map(([href, label], index) => {
        const on = path === href || path.startsWith(`${href}/`);
        return (
          <span key={href}>
            {index > 0 ? " · " : " "}
            <Link to={href} className={on && root === href ? "on" : undefined} aria-current={on && root === href ? "page" : undefined}>
              {label}
            </Link>
          </span>
        );
      })}
    </p>
  );
}

function Menu({ root, items, open, onClose }: { root: string; items: readonly (readonly [string, string])[]; open: boolean; onClose: () => void }) {
  return (
    <nav className={open ? "studio-menu open" : "studio-menu"} aria-label="Разделы">
      {items.map(([to, label]) => (
        <NavLink key={to} to={to} end={to === root} onClick={onClose}>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

export function StudioFrame({
  tone,
  root,
  items,
}: {
  tone: "cw" | "mb";
  root: "/cw" | "/mb";
  items: readonly (readonly [string, string])[];
}) {
  const [open, setOpen] = useState(false);
  const path = useLocation().pathname;
  useEffect(() => setOpen(false), [path]);
  return (
    <div className={`studio ${tone}`}>
      <header className="studio-head">
        <Link to={root} className="studio-logo">
          <img src={media.brand.logo} alt="CROST" />
        </Link>
        <p className="studio-tag">Известковые покрытия</p>
        <Menu root={root} items={items} open={false} onClose={() => setOpen(false)} />
        <Link className="studio-contact" to={`${root}/contacts`}>
          Связаться
        </Link>
        <button type="button" className="studio-burger" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? "Закрыть" : "Меню"}
        </button>
      </header>
      {open ? <Menu root={root} items={items} open onClose={() => setOpen(false)} /> : null}
      <StudioSwitch root={root} />
      <Outlet />
      <footer className="studio-foot">
        <p>{contacts.showroom.address}</p>
        <p>{contacts.hours}</p>
        <p>
          <a href={contacts.phoneHref ?? undefined}>{contacts.phone}</a>
          {" · "}
          <a href={contacts.messengers.telegram.href} rel="noreferrer">
            Telegram
          </a>
          {" · MAX · "}
          {contacts.messengers.max.value}
        </p>
        <p className="studio-foot-links">
          <Link to={`${root}/contacts`}>Общий запрос</Link>
          <Link to={`${root}/showroom`}>Образцы и визит</Link>
          <Link to={`${root}/for/designers`}>Спецификация</Link>
          <Link to={`${root}/journal`}>Журнал</Link>
        </p>
      </footer>
    </div>
  );
}

export function Illu() {
  return <span className="illu">иллюстрация</span>;
}

export function Enquire({ title, note }: { title: string; note: string }) {
  return <LeadForm type="contact" title={title} noteLabel={note} />;
}
