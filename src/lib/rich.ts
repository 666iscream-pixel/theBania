import { CONTENT } from "./content";
import { lp, type Lang } from "./i18n";

// Teksty z formatowaniem (pogrubienie, listy, linki) edytowane w panelu wizualnym edytorem.
// Zapisywane jako HTML w admin.cms pod kluczem „rich.<pole>.<język>”.
export type RichKey = "job" | "bania" | "balia";
export type FaqItem = { q: string; a: string };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const PRICE_LINK = { pl: "Zobacz cennik →", ru: "Смотреть цены →", en: "See prices →" };

export const richId = (key: RichKey | "faq", lang: Lang) => `rich.${key}.${lang}`;

export function richDefault(key: RichKey, lang: Lang) {
  const c = CONTENT[lang];
  if (key === "job") return `<p>${esc(c.jobText)}</p><ul>${c.duties.map((d) => `<li><p>${esc(d)}</p></li>`).join("")}</ul>`;
  return `<ol>${c[key].map((r) => `<li><p>${esc(r)}</p></li>`).join("")}</ol>`;
}

export function faqDefault(lang: Lang): FaqItem[] {
  const list = CONTENT[lang].faq;
  return list.map(([q, a], i) => ({
    q,
    a: `<p>${esc(a)}${i === list.length - 1 ? ` <a href="${lp(lang, "/cennik")}">${PRICE_LINK[lang]}</a>` : ""}</p>`,
  }));
}

export function readFaq(cms: Record<string, string>, lang: Lang): FaqItem[] {
  const own = cms[richId("faq", lang)];
  if (!own) return faqDefault(lang);
  try {
    return JSON.parse(own) as FaqItem[];
  } catch {
    return faqDefault(lang);
  }
}

// Dane kontaktowe wspólne dla całej strony (nagłówek, stopka, kontakt).
export const SITE_KEYS = { phone: "site.phone", address: "site.address" } as const;

// Krótkie teksty strony „Praca” edytowane w panelu nad opisem oferty.
export const PRACA_FIELDS = [
  { key: "title", label: "Tytuł strony" },
  { key: "intro", label: "Wstęp pod tytułem" },
  { key: "where", label: "Miejsce i grafik (nad stanowiskiem)" },
  { key: "job", label: "Stanowisko" },
] as const;
