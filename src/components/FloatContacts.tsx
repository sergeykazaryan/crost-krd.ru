import { Link } from "react-router-dom";
import { contacts } from "../brand.ts";

export function FloatContacts() {
  return (
    <div className="float-contacts">
      <a href={contacts.phoneHref ?? undefined}>Звонок</a>
      <a href={contacts.messengers.telegram.href} rel="noreferrer">
        Telegram
      </a>
      <Link to="/contacts#messengers">MAX {contacts.messengers.max.value}</Link>
    </div>
  );
}
