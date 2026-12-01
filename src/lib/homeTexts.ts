import { CONFIG } from "./config";
import { CONTENT, paragraphs } from "./content";
import { pageMeta, type Lang } from "./i18n";

// Teksty strony głównej. Właściciel zmienia je w panelu („Treści strony” → „Strona główna”);
// zmiany z panelu nadpisują te wersje dla danego języka.
export const HOME = {
  pl: {
    metaTitle: "The Bania Wrocław — bania opalana drewnem, wynajem na wyłączność",
    metaDesc: "Prawdziwa bania opalana drewnem we Wrocławiu. Wynajem na wyłączność do 12 osób, gorąca beczka z hydromasażem, witki i ceremonie z parmistrzem. Rezerwacja online.",
    eyebrow: "Bania opalana drewnem · Wrocław",
    h1: "Cała bania tylko dla Was.",
    lead: "Prawdziwy piec na drewno, gorąca beczka i ogród. Do 12 osób, codziennie 12:00–00:00.",
    fromPrice: `od ${CONFIG.prices.weekday} zł/h — cennik`,
    heroAlt: "Ceremonia z witkami dębowymi w The Bania",
    reviews: `${CONFIG.googleReviews} opinii w Google`,
    followers: `${CONFIG.instagramFollowers} obserwujących na IG`,
    hand: "para · witki · spokój",
    aboutEyebrow: "O nas",
    aboutTitle: "Witamy w The Bania.",
    facts: [
      ["Na wyłączność", "cały obiekt tylko dla Waszej grupy"],
      ["Do 12 osób", "cena obejmuje 6, większa grupa za dopłatą"],
      ["Gorąca beczka 40°C", "20 dysz, obok zimna beczka"],
      ["Codziennie 12–24", "minimum 2 godziny"],
    ],
    inPrice: "Co dokładnie jest w cenie →",
    aboutAlt: "Gość z witkami przed wejściem do łaźni",
    visitEyebrow: "Na miejscu",
    visitTitle: "Wszystko, czego potrzeba do pełnego relaksu.",
    visit: [
      ["Łaźnia parowa", "Piec opalany drewnem daje miękką, głęboką parę. Wchodzicie, kiedy chcecie i ile chcecie."],
      ["Witki i parmistrz", "Brzozowe, dębowe lub eukaliptusowe. Doradzimy zestaw, a na życzenie ceremonię poprowadzi parmistrz."],
      ["Gorąca i zimna beczka", "Gorąca beczka 40°C z hydromasażem i zimna beczka na zewnątrz — na zmianę, jak lubicie."],
      ["Strefa relaksu", "Herbata, miód i owoce przy stole, ogród z hamakiem i grill — bez obcych ludzi obok."],
    ],
    occEyebrow: "Dla kogo",
    occTitle: "Na każdą okazję.",
    occasions: [
      ["Urodziny i święta", "Cały obiekt dla Was, grill w ogrodzie i stół na wspólną kolację."],
      ["Wieczór z przyjaciółmi", "Para, gorąca beczka pod gołym niebem i nikt obcy obok."],
      ["We dwoje", "Spokojny wieczór tylko dla Was dwojga — z ceremonią z witkami."],
      ["Spotkanie firmowe", "Integracja dla zespołu do 12 osób. Szczegóły ustalimy indywidualnie."],
    ],
    bigGroup: "Większa grupa lub wydarzenie? Napisz do nas →",
    bookTitle: "Rezerwacja.",
    bookSub: "Bez dzwonienia — wolne terminy widzisz od razu, o każdej porze.",
    steps: [
      ["Wybierz dzień i godzinę", "Kalendarz pokaże tylko naprawdę wolne terminy."],
      ["Dodaj beczkę, witki, grill", "Cenę ze wszystkimi zniżkami liczymy od razu."],
      ["Wpłać zadatek 200 zł", "BLIK, Przelewy24 lub karta — termin jest Wasz."],
      ["Dostaniesz SMS z potwierdzeniem", "Z adresem i mapą, a dzień przed — przypomnienie."],
    ],
    bookCta: "Zarezerwuj termin →",
    bookAlt: "Odpoczynek w strefie relaksu po bani",
    galleryTitle: "Zajrzyj do środka.",
    galleryAlts: ["Bania wiosną", "Łaźnia parowa w promieniach światła", "Gorąca beczka", "Strefa wypoczynku", "Ogród z hamakiem"],
    galleryAll: "Cała galeria →",
    trustTitle: "Goście wracają i polecają.",
    trust: `${CONFIG.googleReviews} opinii w Google i ${CONFIG.instagramFollowers} osób, które obserwują nas na Instagramie.`,
    googleReviews: "Opinie w Google →",
    faq: "Odpowiedzi na często zadawane pytania.",
    faqCta: "Regulamin i FAQ →",
    contact: "Kontakt.",
    address: "Adres",
    phone: "Telefon",
    hours: "Godziny",
    hoursText: "Codziennie 12:00–00:00, wyłącznie po rezerwacji",
    mapTitle: "The Bania na mapie Google",
    mapLink: "Opinie i dojazd w Google Maps",
    instagram: "Instagram",
  },
  ru: {
    metaTitle: "The Bania Вроцлав — баня на дровах, аренда целиком",
    metaDesc: "Настоящая баня на дровах во Вроцлаве. Аренда целиком до 12 человек, горячий чан с гидромассажем, веники и парение с пармастером. Онлайн-бронирование.",
    eyebrow: "Баня на дровах · Вроцлав",
    h1: "Вся баня только для вас.",
    lead: "Настоящая печь на дровах, горячий чан и сад. До 12 человек, ежедневно 12:00–00:00.",
    fromPrice: `от ${CONFIG.prices.weekday} zł/час — цены`,
    heroAlt: "Парение дубовыми вениками в The Bania",
    reviews: `${CONFIG.googleReviews} отзывов в Google`,
    followers: "6 тыс. подписчиков в Instagram",
    hand: "пар · веник · тишина",
    aboutEyebrow: "О нас",
    aboutTitle: "Добро пожаловать в The Bania.",
    facts: [
      ["Только ваша компания", "вся баня и двор — без посторонних"],
      ["До 12 человек", "цена — за 6, за остальных доплата"],
      ["Горячий чан 40°C", "гидромассаж, рядом холодная купель"],
      ["Ежедневно 12–24", "минимум 2 часа"],
    ],
    inPrice: "Что входит в стоимость →",
    aboutAlt: "Гость с вениками перед входом в парную",
    visitEyebrow: "На месте",
    visitTitle: "Всё, чтобы как следует отдохнуть.",
    visit: [
      ["Парная", "Печь на дровах даёт мягкий, глубокий пар. Заходите, когда хотите и сколько хотите."],
      ["Веники и пармастер", "Берёзовые, дубовые или эвкалиптовые. Подскажем, какие взять, а по желанию вас попарит пармастер."],
      ["Горячий чан и купель", "Горячий чан 40°C с гидромассажем и холодная купель на улице — чередуйте, как вам нравится."],
      ["Зона отдыха", "Чай, мёд и фрукты на столе, сад с гамаком и гриль — и никого постороннего."],
    ],
    occEyebrow: "Для кого",
    occTitle: "По любому поводу.",
    occasions: [
      ["Дни рождения и праздники", "Вся баня ваша: гриль в саду и большой стол, чтобы посидеть вместе."],
      ["Вечер с друзьями", "Пар, горячий чан под открытым небом и никого чужого рядом."],
      ["Вдвоём", "Тихий вечер только для двоих — с парением на вениках."],
      ["Корпоратив", "Отдых для команды до 12 человек. Детали обсудим отдельно."],
    ],
    bigGroup: "Большая компания или мероприятие? Напишите нам →",
    bookTitle: "Бронирование.",
    bookSub: "Звонить не нужно — свободное время видно сразу, днём и ночью.",
    steps: [
      ["Выберите день и время", "Календарь показывает только действительно свободное время."],
      ["Добавьте чан, веники, гриль", "Цена со всеми скидками считается сразу."],
      ["Внесите задаток 200 zł", "BLIK, Przelewy24 или картой — и время ваше."],
      ["Получите SMS с подтверждением", "С адресом и картой, а накануне — напоминание."],
    ],
    bookCta: "Забронировать →",
    bookAlt: "Отдых в зоне релакса после бани",
    galleryTitle: "Загляните внутрь.",
    galleryAlts: ["Баня весной", "Парная в лучах света", "Горячий чан", "Зона отдыха", "Сад с гамаком"],
    galleryAll: "Вся галерея →",
    trustTitle: "К нам возвращаются и приводят друзей.",
    trust: `${CONFIG.googleReviews} отзывов в Google и 6 тысяч подписчиков в Instagram.`,
    googleReviews: "Отзывы в Google →",
    faq: "Ответы на частые вопросы.",
    faqCta: "Правила и FAQ →",
    contact: "Контакты.",
    address: "Адрес",
    phone: "Телефон",
    hours: "Часы",
    hoursText: "Ежедневно 12:00–00:00, только по брони",
    mapTitle: "The Bania на карте Google",
    mapLink: "Отзывы и маршрут в Google Maps",
    instagram: "Instagram",
  },
  en: {
    metaTitle: "The Bania Wrocław — wood-fired banya for private hire",
    metaDesc: "A real wood-fired banya in Wrocław. Exclusive hire for up to 12 people, hot tub with hydromassage, whisks and steam ceremonies with a banya master. Book online.",
    eyebrow: "Wood-fired banya · Wrocław",
    h1: "The whole banya, just for you.",
    lead: "A real wood-burning stove, a hot tub and a garden. Up to 12 people, open daily 12:00–00:00.",
    fromPrice: `from ${CONFIG.prices.weekday} zł/h — prices`,
    heroAlt: "Oak whisk ceremony at The Bania",
    reviews: `${CONFIG.googleReviews} Google reviews`,
    followers: "6k followers on Instagram",
    hand: "steam · whisks · calm",
    aboutEyebrow: "About us",
    aboutTitle: "Welcome to The Bania.",
    facts: [
      ["Exclusive hire", "the whole place, just for your group"],
      ["Up to 12 people", "price covers 6, extra guests pay a supplement"],
      ["Hot tub 40°C", "20 jets, cold plunge next to it"],
      ["Daily 12–24", "minimum 2 hours"],
    ],
    inPrice: "What exactly is included →",
    aboutAlt: "Guest with whisks before entering the steam room",
    visitEyebrow: "On site",
    visitTitle: "Everything you need to properly unwind.",
    visit: [
      ["Steam room", "The wood-fired stove gives soft, deep steam. Go in whenever you like, as often as you like."],
      ["Whisks & banya master", "Birch, oak or eucalyptus. We will help you choose, and a banya master can lead a ceremony on request."],
      ["Hot tub & cold plunge", "A 40°C hot tub with hydromassage and a cold plunge outside — switch between them as you like."],
      ["Lounge", "Tea, honey and fruit on the table, a garden with a hammock and a grill — and no strangers around."],
    ],
    occEyebrow: "For whom",
    occTitle: "For any occasion.",
    occasions: [
      ["Birthdays & celebrations", "The whole place for you, a grill in the garden and a table for dinner together."],
      ["Evening with friends", "Steam, a hot tub under the open sky and no strangers around."],
      ["Just the two of you", "A quiet evening for two — with a whisk ceremony."],
      ["Team outing", "A get-together for teams of up to 12. We’ll sort out the details with you."],
    ],
    bigGroup: "Bigger group or an event? Write to us →",
    bookTitle: "Booking.",
    bookSub: "No need to call — see available times instantly, day or night.",
    steps: [
      ["Pick a day and time", "The calendar shows only times that are really free."],
      ["Add the hot tub, whisks, grill", "The price with all discounts is calculated right away."],
      ["Pay a 200 zł deposit", "BLIK, Przelewy24 or card — the slot is yours."],
      ["Get an SMS confirmation", "With the address and map, plus a reminder the day before."],
    ],
    bookCta: "Book now →",
    bookAlt: "Relaxing in the lounge after the banya",
    galleryTitle: "Take a look inside.",
    galleryAlts: ["The banya in spring", "Sunlit steam room", "Hot tub", "Lounge", "Garden with a hammock"],
    galleryAll: "Full gallery →",
    trustTitle: "Guests come back and recommend us.",
    trust: `${CONFIG.googleReviews} Google reviews and 6,000 followers on Instagram.`,
    googleReviews: "Google reviews →",
    faq: "Answers to frequently asked questions.",
    faqCta: "Rules & FAQ →",
    contact: "Contact.",
    address: "Address",
    phone: "Phone",
    hours: "Hours",
    hoursText: "Daily 12:00–00:00, by booking only",
    mapTitle: "The Bania on Google Maps",
    mapLink: "Reviews and directions on Google Maps",
    instagram: "Instagram",
  },
};

export const homeMeta = (lang: Lang) => pageMeta(lang, "/", HOME[lang].metaTitle, HOME[lang].metaDesc);

type Kind = "line" | "area" | "paras" | "pairs";
export type HomeField = { key: string; label: string; kind: Kind; pair?: [string, string] };

// Pola w panelu, w kolejności sekcji na stronie.
export const HOME_FIELDS: { group: string; items: HomeField[] }[] = [
  { group: "Pierwszy ekran", items: [
    { key: "eyebrow", label: "Napis nad tytułem", kind: "line" },
    { key: "h1", label: "Tytuł", kind: "line" },
    { key: "lead", label: "Opis pod tytułem", kind: "area" },
    { key: "fromPrice", label: "Link do cennika", kind: "line" },
    { key: "reviews", label: "Plakietka: opinie w Google", kind: "line" },
    { key: "followers", label: "Plakietka: obserwujący", kind: "line" },
    { key: "hand", label: "Odręczny napis na zdjęciu", kind: "line" },
    { key: "heroAlt", label: "Opis zdjęcia (dla Google i niewidomych)", kind: "line" },
  ] },
  { group: "O nas", items: [
    { key: "aboutEyebrow", label: "Napis nad tytułem", kind: "line" },
    { key: "aboutTitle", label: "Tytuł", kind: "line" },
    { key: "about", label: "Tekst (akapity oddzielaj pustą linią)", kind: "paras" },
    { key: "facts", label: "Krótkie fakty", kind: "pairs", pair: ["Nagłówek", "Opis"] },
    { key: "inPrice", label: "Link pod faktami", kind: "line" },
  ] },
  { group: "Na miejscu", items: [
    { key: "visitEyebrow", label: "Napis nad tytułem", kind: "line" },
    { key: "visitTitle", label: "Tytuł", kind: "line" },
    { key: "visit", label: "Karty", kind: "pairs", pair: ["Nagłówek", "Opis"] },
  ] },
  { group: "Na każdą okazję", items: [
    { key: "occEyebrow", label: "Napis nad tytułem", kind: "line" },
    { key: "occTitle", label: "Tytuł", kind: "line" },
    { key: "occasions", label: "Okazje", kind: "pairs", pair: ["Nagłówek", "Opis"] },
    { key: "bigGroup", label: "Link pod listą", kind: "line" },
  ] },
  { group: "Rezerwacja", items: [
    { key: "bookTitle", label: "Tytuł", kind: "line" },
    { key: "bookSub", label: "Podtytuł", kind: "line" },
    { key: "steps", label: "Kroki", kind: "pairs", pair: ["Krok", "Opis"] },
    { key: "bookCta", label: "Przycisk", kind: "line" },
  ] },
  { group: "Galeria", items: [
    { key: "galleryTitle", label: "Tytuł", kind: "line" },
    { key: "galleryAll", label: "Przycisk", kind: "line" },
  ] },
  { group: "Opinie", items: [
    { key: "trustTitle", label: "Tytuł", kind: "line" },
    { key: "trust", label: "Tekst", kind: "area" },
    { key: "googleReviews", label: "Przycisk Google", kind: "line" },
    { key: "instagram", label: "Przycisk Instagram", kind: "line" },
  ] },
  { group: "Pasek FAQ", items: [
    { key: "faq", label: "Tekst", kind: "line" },
    { key: "faqCta", label: "Przycisk", kind: "line" },
  ] },
  { group: "Kontakt", items: [
    { key: "contact", label: "Tytuł", kind: "line" },
    { key: "address", label: "Etykieta „Adres”", kind: "line" },
    { key: "phone", label: "Etykieta „Telefon”", kind: "line" },
    { key: "hours", label: "Etykieta „Godziny”", kind: "line" },
    { key: "hoursText", label: "Godziny otwarcia", kind: "line" },
    { key: "mapLink", label: "Link pod mapą", kind: "line" },
  ] },
];

const FIELD = Object.fromEntries(HOME_FIELDS.flatMap((g) => g.items).map((f) => [f.key, f]));

export type HomeTexts = (typeof HOME)["pl"] & { about: string[] };

// Wartość domyślna pola w formie do edycji (tekst).
export function homeDefault(lang: Lang, key: string): string {
  const base = { ...HOME[lang], about: CONTENT[lang].about } as Record<string, unknown>;
  const v = base[key];
  const kind = FIELD[key]?.kind;
  if (kind === "paras") return (v as string[]).join("\n\n");
  if (kind === "pairs") return JSON.stringify(v);
  return String(v ?? "");
}

// Teksty strony z nadpisaniami z panelu (klucze „home.<pole>.<język>”).
export function mergeHome(lang: Lang, cms: Record<string, string>): HomeTexts {
  const out = { ...HOME[lang], about: CONTENT[lang].about } as Record<string, unknown>;
  for (const f of Object.values(FIELD)) {
    const v = cms[`home.${f.key}.${lang}`];
    if (v == null || !v.trim()) continue;
    if (f.kind === "paras") out[f.key] = paragraphs(v);
    else if (f.kind === "pairs") {
      try {
        out[f.key] = JSON.parse(v);
      } catch {}
    } else out[f.key] = v;
  }
  return out as HomeTexts;
}
