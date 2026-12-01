// Języki strony. Polski bez prefiksu w adresie, pozostałe pod /ru i /en — każda wersja ma własny adres dla Google.
export type Lang = "pl" | "ru" | "en";
export const LANGS: Lang[] = ["pl", "ru", "en"];

export function langOf(pathname: string): Lang {
  const m = pathname.match(/^\/(ru|en)(?=\/|$)/);
  return (m?.[1] as Lang) || "pl";
}

// Adres bez prefiksu języka — do przełącznika języków.
export function stripLang(pathname: string) {
  return pathname.replace(/^\/(ru|en)(?=\/|$)/, "") || "/";
}

// Link w danym języku: lp("en", "/cennik") → "/en/cennik".
export function lp(lang: Lang, path: string) {
  if (lang === "pl") return path;
  if (path === "/") return `/${lang}`;
  if (path.startsWith("/#")) return `/${lang}/${path.slice(1)}`;
  return `/${lang}${path}`;
}

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://thebania.pages.dev";

// Tytuł, opis i wskazanie wersji językowych (hreflang) dla jednej strony.
export function pageMeta(lang: Lang, path: string, title: string, description?: string) {
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    alternates: {
      canonical: lp(lang, path),
      languages: { pl: lp("pl", path), ru: lp("ru", path), en: lp("en", path), "x-default": lp("pl", path) },
    },
  };
}

// Teksty wspólne: menu, stopka, przyciski.
export const UI = {
  pl: {
    nav: { about: "O nas", prices: "Cennik", booking: "Rezerwacja", gallery: "Galeria", rules: "Regulamin i FAQ", jobs: "Praca", contact: "Kontakt" },
    cta: "Zarezerwuj termin",
    ctaShort: "Zarezerwuj",
    home: "The Bania — strona główna",
    menuOpen: "Otwórz menu",
    menuClose: "Zamknij menu",
    lang: "Język",
    footerAbout: "Bania opalana drewnem, wynajem na wyłączność. Twoje miejsce na reset — tylko dla Ciebie i Twoich bliskich.",
    hours: "Codziennie 12:00–00:00",
    site: "Strona",
    bookOnline: "Rezerwacja online",
    follow: "Obserwuj nas",
    review: "Zostaw opinię w Google →",
    legal: "Polityka prywatności · Regulamin rezerwacji",
  },
  ru: {
    nav: { about: "О нас", prices: "Цены", booking: "Бронирование", gallery: "Галерея", rules: "Правила и FAQ", jobs: "Работа", contact: "Контакты" },
    cta: "Забронировать",
    ctaShort: "Забронировать",
    home: "The Bania — главная",
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
    lang: "Язык",
    footerAbout: "Баня на дровах, которую вы снимаете целиком. Место, где можно выдохнуть — только вы и ваши близкие.",
    hours: "Ежедневно 12:00–00:00",
    site: "Сайт",
    bookOnline: "Онлайн-бронирование",
    follow: "Мы в соцсетях",
    review: "Оставить отзыв в Google →",
    legal: "Политика конфиденциальности · Правила бронирования",
  },
  en: {
    nav: { about: "About", prices: "Prices", booking: "Booking", gallery: "Gallery", rules: "Rules & FAQ", jobs: "Jobs", contact: "Contact" },
    cta: "Book now",
    ctaShort: "Book now",
    home: "The Bania — home",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    lang: "Language",
    footerAbout: "A wood-fired banya for private hire. Your place to reset — just you and the people you love.",
    hours: "Daily 12:00–00:00",
    site: "Pages",
    bookOnline: "Book online",
    follow: "Follow us",
    review: "Leave a Google review →",
    legal: "Privacy policy · Booking terms",
  },
} as const;
