import { CONFIG, HOLIDAYS } from "./config";

export const pad = (n: number) => String(n).padStart(2, "0");

export function toKey(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function fromKey(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(key: string, days: number) {
  const d = fromKey(key);
  d.setDate(d.getDate() + days);
  return toKey(d);
}

export function todayKey(now = new Date()) {
  return toKey(now);
}

// `holidays` — lista z panelu administratora; domyślnie wbudowane święta.
export function isWeekendRate(key: string, holidays?: string[]) {
  const dow = fromKey(key).getDay(); // 0 nd, 5 pt, 6 sob
  return dow === 0 || dow === 5 || dow === 6 || isHoliday(key, holidays);
}

export function isHoliday(key: string, holidays?: string[]) {
  return holidays ? holidays.includes(key) : HOLIDAYS.has(key);
}

export function isHighSeason(key: string) {
  return CONFIG.highSeasonMonths.includes(fromKey(key).getMonth() + 1);
}

export function fmtHour(h: number) {
  return `${pad(Math.floor(h) % 24)}:${pad(Math.round((h % 1) * 60))}`;
}

import type { Lang } from "./i18n";

const MONTHS = {
  pl: ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"],
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};
const MONTHS_NOM = {
  pl: ["Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec", "Lipiec", "Sierpień", "Wrzesień", "Październik", "Listopad", "Grudzień"],
  ru: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};
const DAYS = {
  pl: ["niedziela", "poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota"],
  ru: ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
};
const SHORT = {
  pl: ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"],
  ru: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
  en: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
};

// Panel administratora jest po polsku — stąd domyślne "pl".
export const DAYS_SHORT = SHORT.pl;
export const daysShort = (lang: Lang = "pl") => SHORT[lang];

export function fmtDate(key: string, lang: Lang = "pl") {
  const d = fromKey(key);
  return `${DAYS[lang][d.getDay()]}, ${d.getDate()} ${MONTHS[lang][d.getMonth()]}`;
}

export function fmtDateShort(key: string, lang: Lang = "pl") {
  const d = fromKey(key);
  return `${d.getDate()} ${MONTHS[lang][d.getMonth()]}`;
}

export function monthName(year: number, month: number, lang: Lang = "pl") {
  return `${MONTHS_NOM[lang][month]} ${year}`;
}
