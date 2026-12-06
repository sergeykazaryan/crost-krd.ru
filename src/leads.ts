/**
 * Единая точка заявок.
 * Сейчас заявка пишется в localStorage. Реальная отправка подключается переменными:
 * VITE_LEAD_WEBHOOK_URL — входящий вебхук Bitrix24 или другой CRM
 * VITE_LEAD_TELEGRAM_CHAT — id чата, если бот будет слать заявки в Telegram
 * VITE_LEAD_EMAIL — ящик для копии письма
 * Пока переменные пустые, модуль ничего наружу не отправляет.
 */
export type LeadType =
  | "sample"
  | "showroom"
  | "video"
  | "site-visit"
  | "master"
  | "designer"
  | "download"
  | "contact"
  | "estimate"
  | "object";

export type LeadRole = "client" | "master" | "designer" | "architect" | "foreman" | "contractor" | "builder" | "other";

export type LeadDraft = {
  type: LeadType;
  role: LeadRole;
  name: string;
  phone: string;
  material: string;
  texture: string;
  source: string;
  utm: Record<string, string>;
  note: string;
};

export type StoredLead = LeadDraft & { id: string; createdAt: string };

const KEY = "crost-leads-v1";

export function readUtm(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  params.forEach((value, key) => {
    if (key.startsWith("utm_")) utm[key] = value;
  });
  return utm;
}

export function submitLead(draft: LeadDraft): StoredLead {
  const lead: StoredLead = {
    ...draft,
    id: `L-${Date.now().toString(36)}`,
    createdAt: new Date().toISOString(),
  };
  const all = readLeads();
  all.unshift(lead);
  localStorage.setItem(KEY, JSON.stringify(all.slice(0, 100)));
  const webhook = import.meta.env.VITE_LEAD_WEBHOOK_URL;
  const telegram = import.meta.env.VITE_LEAD_TELEGRAM_CHAT;
  const email = import.meta.env.VITE_LEAD_EMAIL;
  if (webhook || telegram || email) {
    console.info("Заявка готова к отправке, маршрутизация ещё не подключена", {
      webhook: Boolean(webhook),
      telegram: Boolean(telegram),
      email: Boolean(email),
      lead,
    });
  }
  return lead;
}

export function readLeads(): StoredLead[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as StoredLead[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
