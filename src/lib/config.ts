// Wszystkie reguły biznesowe w jednym miejscu — w pełnej wersji edytowalne w panelu administratora.
export const CONFIG = {
  openHour: 12,
  closeHour: 24,
  minHours: 2,
  bufferHours: 1, // sprzątanie / przygotowanie między rezerwacjami
  // Najkrótszy „sprzedawalny” kawałek na koniec dnia. TZ: 3 h (np. 18–21 odpada, bo 22–00 to martwe okno).
  // Na rozmowie padło też 2 h — wtedy wystarczy zmienić na 2.
  minTailHours: 3,
  leadColdHours: 2.5, // tego dnia nie było rezerwacji: dojazd 0,5 h + rozpalenie 2 h
  leadWarmHours: 1.5, // tego dnia była już rezerwacja — piec rozgrzany
  highSeasonMonths: [9, 10, 11, 12, 1, 2, 3],
  keepEvening: { hours: 3, maxLoad: 0.3 },
  maxDaysAhead: 183, // domyślnie 6 miesięcy — właściciel zmienia w panelu
  deposit: 200,
  holdMinutes: 5,
  baseGuests: 6,
  maxGuests: 12,
  extraGuestPerHour: 30,
  prices: {
    weekday: 200,
    weekend: 250,
    tubPerHour: 150,
    tubMinHours: 2,
    discountFromHour: 3,
    discount: 0.5,
  },
  phone: "+48 662 755 272",
  phoneHref: "tel:+48662755272",
  address: "Rakietowa 21, 54-615 Wrocław",
  instagram: "https://www.instagram.com/the_bania_/",
  facebook: "https://www.facebook.com/thebaniawro",
  googleMaps: "https://maps.app.goo.gl/w3BnjgbU5LdwLYu48",
  // Na stronie startowej jako dowód społeczny. W pełnej wersji — pobierane z Google Places API.
  googleRating: "4,8",
  googleReviews: 60,
  instagramFollowers: "6 tys.",
  // Osadzenie wizytówki Google (nazwa, ocena, liczba opinii), a nie samego adresu
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2505.0!2d16.9363247!3d51.0986454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470fc1216855bca5%3A0x97b7271198682370!2sThe%20Bania!5e0!3m2!1spl!2spl!4v1700000000000!5m2!1spl!2spl",
};

export type Addon = {
  id: string;
  name: string;
  price: number | null; // null = wycena indywidualna
  unit: string;
  hint?: string;
  max?: number;
  short: string; // skrót do kalendarza i raportu dla zmiany
  ru: string;
  en: string;
};

// Ceny z cennika na Instagramie (Oferta).
// Parmistrz: gość tylko zaznacza, że chce parowania — liczbę osób i wejść ustala się na miejscu (90 zł / os., kolejne wejście 40 zł).
export const ADDONS: Addon[] = [
  { id: "witki-brzoza", name: "Witki brzozowe", price: 50, unit: "szt.", short: "brzoza", ru: "Берёзовый веник", en: "Birch whisk" },
  { id: "witki-dab", name: "Witki dębowe", price: 50, unit: "szt.", short: "dąb", ru: "Дубовый веник", en: "Oak whisk" },
  { id: "witki-eukaliptus", name: "Witki eukaliptusowe", price: 50, unit: "szt.", short: "eukaliptus", ru: "Эвкалиптовый веник", en: "Eucalyptus whisk" },
  { id: "grill", name: "Rozpalenie grilla + węgiel", price: 40, unit: "usł.", hint: "Grill sam w sobie jest bezpłatny", max: 1, short: "grill", ru: "Разожжём гриль + уголь", en: "Grill lighting + charcoal" },
  { id: "parmistrz", name: "Ceremonia z parmistrzem", price: null, unit: "rez.", max: 1, short: "parowanie", ru: "Парение с пармастером", en: "Steam ceremony with a banya master" },
];
export const PARMISTRZ_PRICE = { first: 90, next: 40 };

export const INCLUDED = ["Czapeczki saunowe", "Rękawiczki dla witków", "Kapcie", "Herbata oraz kawa", "Miód", "Owoce", "Zimna beczka"];
export const BRING = ["Ręcznik", "Napoje", "Jedzenie", "Strój kąpielowy*"];
export const INCLUDED_I18N = {
  pl: INCLUDED,
  ru: ["Банные шапки", "Рукавицы для веников", "Тапочки", "Чай и кофе", "Мёд", "Фрукты", "Холодная купель"],
  en: ["Sauna hats", "Gloves for the whisks", "Slippers", "Tea and coffee", "Honey", "Fruit", "Cold plunge tub"],
};
export const BRING_I18N = {
  pl: BRING,
  ru: ["Полотенце", "Напитки", "Еду", "Купальник или плавки*"],
  en: ["Towel", "Drinks", "Food", "Swimwear*"],
};

export type Promo = { code: string; percent: number; label: string };

export const PROMOS: Promo[] = [
  { code: "BANIA10", percent: 10, label: "−10% na całą rezerwację" },
  { code: "PREZENT-7KQ2", percent: 100, label: "Bon podarunkowy (jednorazowy)" },
];

// Czarna lista — gość nie zobaczy powodu, tylko neutralny komunikat.
export const BLACKLIST = { phones: ["500500500"], emails: ["zablokowany@example.com"] };

// Święta — liczone jak weekend.
export const HOLIDAYS = new Set([
  "2026-01-01", "2026-01-06", "2026-04-05", "2026-04-06", "2026-05-01", "2026-05-03",
  "2026-05-24", "2026-06-04", "2026-08-15", "2026-11-01", "2026-11-11", "2026-12-24",
  "2026-12-25", "2026-12-26", "2027-01-01", "2027-01-06", "2027-03-28", "2027-03-29",
  "2027-05-01", "2027-05-03", "2027-05-16", "2027-05-27", "2027-08-15",
]);
