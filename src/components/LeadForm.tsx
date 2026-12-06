import { useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { readUtm, submitLead, type LeadRole, type LeadType } from "../leads.ts";

const roles: { id: LeadRole; label: string }[] = [
  { id: "client", label: "Частный покупатель" },
  { id: "master", label: "Мастер" },
  { id: "designer", label: "Дизайнер" },
  { id: "architect", label: "Архитектор" },
  { id: "foreman", label: "Прораб" },
  { id: "contractor", label: "Подрядная организация" },
  { id: "builder", label: "Строительная компания" },
  { id: "other", label: "Другое" },
];

export function LeadForm({
  type,
  title,
  roleDefault = "client",
  material = "",
  texture = "",
  noteLabel = "Комментарий",
  onSent,
}: {
  type: LeadType;
  title: string;
  roleDefault?: LeadRole;
  material?: string;
  texture?: string;
  noteLabel?: string;
  onSent?: () => void;
}) {
  const location = useLocation();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<LeadRole>(roleDefault);
  const [note, setNote] = useState("");
  const [done, setDone] = useState("");
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError("Укажите имя.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Укажите телефон: не меньше 10 цифр.");
      return;
    }
    const lead = submitLead({
      type,
      role,
      name: name.trim(),
      phone: phone.trim(),
      material,
      texture,
      source: `${location.pathname}${location.search}`,
      utm: readUtm(),
      note: note.trim(),
    });
    setError("");
    setDone(`Заявка ${lead.id} сохранена в браузере. Отправка в CRM, Telegram или почту не подключена.`);
    onSent?.();
  }

  return (
    <form className="panel" onSubmit={onSubmit}>
      <h3>{title}</h3>
      <label className="field">
        <span>Имя</span>
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <label className="field">
        <span>Телефон</span>
        <input value={phone} onChange={(event) => setPhone(event.target.value)} inputMode="tel" />
      </label>
      <label className="field">
        <span>Роль</span>
        <select value={role} onChange={(event) => setRole(event.target.value as LeadRole)}>
          {roles.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>{noteLabel}</span>
        <textarea rows={3} value={note} onChange={(event) => setNote(event.target.value)} />
      </label>
      {error ? <p className="error">{error}</p> : null}
      {done ? <p className="hint">{done}</p> : null}
      <button className="btn btn-primary" type="submit">
        Отправить
      </button>
    </form>
  );
}

export function ActionRow({ material = "", texture = "" }: { material?: string; texture?: string }) {
  return (
    <div className="grid-2">
      <LeadForm type="sample" title="Заказать образец" material={material} texture={texture} />
      <LeadForm type="showroom" title="Записаться в шоурум" material={material} texture={texture} noteLabel="Удобный день" />
      <LeadForm type="video" title="Видеоконсультация" material={material} texture={texture} />
      <LeadForm type="site-visit" title="Выезд с образцами на объект" material={material} texture={texture} noteLabel="Адрес объекта" />
    </div>
  );
}

export function BuyingPath() {
  const steps = ["Выбор фактуры", "Образец", "Шоурум или видеоконсультация", "Доставка", "Нанесение мастером"];
  return (
    <ol className="buy-path">
      {steps.map((step, index) => (
        <li key={step}>
          <b>{index + 1}</b> {step}
        </li>
      ))}
    </ol>
  );
}
