import { ADDONS, BLACKLIST, CONFIG, HOLIDAYS, PROMOS, type Promo } from "./config";
import { PHOTOS, type Photo } from "./gallery";

// Zdarzenia, o których obsługa dostaje SMS.
export type NotifyEvent = "www" | "phone" | "paid" | "cancel" | "move";
export const NOTIFY_EVENTS: { id: NotifyEvent; label: string }[] = [
  { id: "www", label: "Nowa rezerwacja online" },
  { id: "phone", label: "Nowa rezerwacja ręczna" },
  { id: "paid", label: "Zadatek opłacony" },
  { id: "cancel", label: "Anulowanie" },
  { id: "move", label: "Zmiana terminu" },
];
export type Recipient = { id: string; name: string; phone: string; events: NotifyEvent[] };

// Ustawienia, które właściciel zmienia w panelu. W demo trzymane w przeglądarce, w pełnej wersji — w bazie.
export type AdminSettings = {
  deposit: number;
  weekday: number;
  weekend: number;
  tubPerHour: number;
  holidays: string[];
  addonPrices: Record<string, number | null>;
  addonsOff: string[]; // usługi wstrzymane (np. brak witek do dostawy); "tub" = gorąca beczka
  horizonMonths: number; // na ile miesięcy do przodu można rezerwować
  promos: Promo[];
  usedPromos: { code: string; date: string }[];
  blacklist: { value: string; note: string }[];
  bank: { owner: string; iban: string; bank: string; nip: string };
  templates: { confirm: string; reminder: string; depositLink: string };
  recipients: Recipient[];
  formsEmail: string;
  gallery: Photo[];
  cms: { about: string; careers: string; rules: string };
  pin: string; // PIN właściciela
  managerPin: string; // PIN wejścia do panelu (menedżer)
};

export const ADMIN_DEFAULTS: AdminSettings = {
  deposit: CONFIG.deposit,
  weekday: CONFIG.prices.weekday,
  weekend: CONFIG.prices.weekend,
  tubPerHour: CONFIG.prices.tubPerHour,
  holidays: [...HOLIDAYS].sort(),
  addonPrices: Object.fromEntries(ADDONS.map((a) => [a.id, a.price])),
  addonsOff: [],
  horizonMonths: 6,
  promos: PROMOS,
  usedPromos: [],
  blacklist: [
    ...BLACKLIST.phones.map((v) => ({ value: v, note: "Zniszczenia, brak kontaktu" })),
    ...BLACKLIST.emails.map((v) => ({ value: v, note: "" })),
  ],
  bank: { owner: "", iban: "", bank: "", nip: "" },
  templates: {
    confirm: "The Bania: rezerwacja potwierdzona — {data}, {godziny}. Na miejscu: {na_miejscu}. Zadatek {zadatek} zł otrzymany (bezzwrotny). Rakietowa 21, dojazd: {mapa}",
    reminder: "The Bania: przypominamy o jutrzejszej wizycie — {data}, {godziny}. Do zobaczenia! Dojazd: {mapa}",
    depositLink: "The Bania: aby potwierdzić rezerwację {data}, {godziny}, wpłać zadatek {zadatek} zł: {link}. Masz 1 godzinę. Zadatek jest bezzwrotny.",
  },
  recipients: [{ id: "owner", name: "Właściciel", phone: CONFIG.phone, events: ["www", "phone", "paid", "cancel", "move"] }],
  formsEmail: "",
  gallery: PHOTOS,
  cms: {
    about: "Prawdziwa bania opalana drewnem we Wrocławiu. Wynajmujecie cały obiekt: łaźnię, gorącą beczkę, strefę relaksu i ogród.",
    careers: "Szukamy parmistrza / parmistrzyni. Elastyczny grafik, przyuczymy.",
    rules: "Przed wejściem do bani weź ciepły prysznic bez mydła. …",
  },
  pin: "1234",
  managerPin: "1234",
};

export const horizonDays = (s: Pick<AdminSettings, "horizonMonths">) => Math.round(s.horizonMonths * 30.5);

// Zmienne w szablonach SMS / e-mail — system wstawia je sam.
export const TEMPLATE_VARS: Record<string, string> = {
  imie: "imię gościa",
  data: "data wizyty",
  godziny: "godziny, np. 17:00–20:00",
  zadatek: "kwota zadatku",
  na_miejscu: "do zapłaty na miejscu (+ parowanie, jeśli wybrane)",
  dodatki: "wybrane dodatki",
  mapa: "link do Google Maps",
  link: "link do płatności (tylko rezerwacja ręczna)",
};

export function fillTemplate(t: string, vars: Record<string, string>) {
  return t.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? vars[k] : m));
}

// Literówki w zmiennych, np. {Data} albo {godzina} — system ich nie rozpozna.
export function unknownVars(t: string) {
  return [...t.matchAll(/\{([^{}]*)\}/g)].map((m) => m[1]).filter((k) => !(k in TEMPLATE_VARS));
}

export function normalizePhone(v: string) {
  return v.replace(/\D/g, "").replace(/^48(?=\d{9}$)/, "");
}

// Czarna lista: dopasowanie po numerze telefonu (główne) lub e-mailu, jeśli gość go podał.
export function isBlacklisted(s: AdminSettings, phone: string, email: string) {
  const p = normalizePhone(phone);
  const e = email.trim().toLowerCase();
  return s.blacklist.some((b) => {
    const v = b.value.trim().toLowerCase();
    return (p && normalizePhone(v) === p) || (e && v === e);
  });
}

// Kod działa tylko raz — po użyciu znika z aktywnych.
export function activePromo(s: AdminSettings, code: string) {
  const c = code.trim().toLowerCase();
  if (!c || s.usedPromos.some((u) => u.code.toLowerCase() === c)) return null;
  return s.promos.find((p) => p.code.toLowerCase() === c) || null;
}
