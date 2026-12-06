import { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Phone, Send, X } from "lucide-react";
import { contacts } from "../brand.ts";

export function FloatContacts() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className={`float-contacts ${open ? "open" : ""}`}>
        {open ? (
          <div className="float-panel">
            <a href={contacts.phoneHref ?? undefined} aria-label="Позвонить">
              <Phone size={18} />
            </a>
            <a href={contacts.messengers.telegram.href} rel="noreferrer" aria-label="Telegram">
              <Send size={18} />
            </a>
            <Link to="/contacts#messengers" aria-label="MAX">
              <MessageCircle size={18} />
            </Link>
          </div>
        ) : null}
        <button type="button" className="float-toggle" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? <X size={18} /> : <Phone size={18} />}
        </button>
      </div>
      <div className="mobile-contact-bar">
        <a href={contacts.phoneHref ?? undefined}>Звонок</a>
        <a href={contacts.messengers.telegram.href} rel="noreferrer">Telegram</a>
        <Link to="/contacts#messengers">MAX</Link>
      </div>
    </>
  );
}
