import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Dashes, PostTitle } from "@/components/Art";
import { Socials } from "@/components/Socials";
import { NextSlot } from "@/components/NextSlot";
import { Occasions } from "@/components/Occasions";
import { HeroBooking } from "@/components/HeroBooking";
import { asset } from "@/lib/asset";
import { CONFIG } from "@/lib/config";
import { lp, pageMeta, type Lang } from "@/lib/i18n";

// Kolejność: pierwsze wrażenie → kim jesteśmy → co jest na miejscu → na jaką okazję → rezerwacja → zdjęcia → opinie → kontakt.

const IMG = { visit: ["steam-room-2", "witki", "cold-plunge", "tea"], occasions: ["tea-2", "tub-evening", "citrus", "lounge"] };
const GALLERY = ["exterior-spring", "steam-light", "tub-day", "lounge-2", "garden-hammock"];

const T = {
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
    about: [
      "To miejsce, w którym naprawdę zwalniasz. Piec opalany drewnem, miękka para i zapach witek — a obok tylko ludzie, z którymi chcesz spędzić ten czas.",
      "Wynajmujecie cały obiekt: łaźnię parową, gorącą beczkę z hydromasażem, strefę relaksu i ogród z hamakiem. Nikt obcy nie wejdzie i nikt nie będzie Was poganiał.",
      "Herbata, kawa, miód i owoce czekają na stole, czapeczki, rękawiczki i kapcie też. Wystarczy, że przyjdziecie z ręcznikiem — resztą zajmiemy się my.",
    ],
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
    about: [
      "Это место, где по-настоящему замедляешься. Печь на дровах, мягкий пар и запах веников — а рядом только те, с кем хочется провести это время.",
      "Вы арендуете всё целиком: парную, горячий чан с гидромассажем, зону отдыха и сад с гамаком. Никто чужой не зайдёт и никто не будет вас торопить.",
      "Чай, кофе, мёд и фрукты ждут на столе, шапки, рукавицы и тапочки тоже. Достаточно прийти с полотенцем — остальное за нами.",
    ],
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
    about: [
      "A place where you truly slow down. A wood-fired stove, soft steam and the scent of whisks — with only the people you want to spend this time with.",
      "You get the whole place: the steam room, the hot tub with hydromassage, the lounge and the garden with a hammock. No strangers, and no one rushing you.",
      "Tea, coffee, honey and fruit are waiting on the table, along with sauna hats, gloves and slippers. Just bring a towel — we’ll take care of the rest.",
    ],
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
  },
};

export const homeMeta = (lang: Lang) => pageMeta(lang, "/", T[lang].metaTitle, T[lang].metaDesc);

export function Home({ lang }: { lang: Lang }) {
  const t = T[lang];
  const L = (p: string) => lp(lang, p);
  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip">
        {/* HERO — obietnica, formularz rezerwacji od razu, zdjęcie z ocenami Google */}
        <section className="bg-peach pb-10 lg:pb-12">
          <div className="wrap grid gap-8 pt-6 lg:h-[calc(100svh-97px-3rem)] lg:max-h-[660px] lg:min-h-[460px] lg:grid-cols-[1.1fr_1fr] lg:grid-rows-1 lg:gap-12 lg:pt-8">
            <div className="order-2 self-center lg:order-1">
              <p className="font-hand text-2xl text-moss">{t.eyebrow}</p>
              <h1 className="mt-1 font-display text-[2.6rem] leading-[1.03] sm:text-6xl xl:text-[4rem] lg:[@media(max-height:720px)]:text-5xl">{t.h1}</h1>
              <p className="mt-4 max-w-lg text-lg text-muted">{t.lead}</p>

              <div className="mt-7 max-w-xl lg:[@media(max-height:720px)]:mt-5">
                <HeroBooking />
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                <NextSlot />
                <Link href={L("/cennik")} className="text-sm font-bold underline underline-offset-4 hover:no-underline">
                  {t.fromPrice}
                </Link>
              </div>
            </div>
            <div className="relative order-1 lg:order-2 lg:min-h-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset("/img/witki-back.webp")}
                alt={t.heroAlt}
                fetchPriority="high"
                className="aspect-[16/10] w-full rounded-[2rem] object-cover shadow-xl sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full lg:rounded-[2.5rem]"
              />
              <a
                href={CONFIG.googleMaps}
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-paper/95 px-4 py-2.5 shadow-lg backdrop-blur transition hover:bg-paper sm:bottom-6 sm:left-6"
              >
                <span className="whitespace-nowrap font-display text-2xl">
                  {CONFIG.googleRating} <span className="text-[#f2a33a]" aria-hidden>★</span>
                </span>
                <span className="text-xs leading-tight text-muted">
                  <b className="block text-sm text-ink">{t.reviews}</b>
                  {t.followers}
                </span>
              </a>
              <span className="pointer-events-none absolute right-5 top-4 rotate-[-4deg] font-hand text-3xl text-paper drop-shadow-[0_2px_6px_rgba(0,0,0,.45)] sm:right-7 sm:top-6">
                {t.hand}
              </span>
            </div>
          </div>
        </section>

        {/* WSTĘP — tekst z krótką listą faktów + pionowe zdjęcie tej samej wysokości */}
        <section id="o-nas" className="wrap scroll-mt-24 py-20 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div>
              <p className="font-hand text-3xl text-moss">{t.aboutEyebrow}</p>
              <h2 className="font-display text-4xl leading-tight sm:text-5xl">{t.aboutTitle}</h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
                {t.about.map((p) => <p key={p}>{p}</p>)}
              </div>
              <dl className="mt-8 grid gap-x-8 border-t border-line sm:grid-cols-2">
                {t.facts.map(([title, text]) => (
                  <div key={title} className="border-b border-line py-3">
                    <dt className="font-bold">{title}</dt>
                    <dd className="text-sm text-muted">{text}</dd>
                  </div>
                ))}
              </dl>
              <Link href={L("/cennik")} className="mt-7 inline-block font-bold underline underline-offset-4 hover:no-underline">{t.inPrice}</Link>
            </div>
            <div className="relative min-h-[320px] overflow-hidden rounded-[2.5rem] lg:min-h-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/img/witki-towel.webp")} alt={t.aboutAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </section>

        {/* JAK WYGLĄDA WIZYTA */}
        <section className="bg-peach py-20 lg:py-24">
          <div className="wrap">
            <p className="font-hand text-3xl text-moss">{t.visitEyebrow}</p>
            <h2 className="max-w-2xl font-display text-4xl leading-tight sm:text-5xl">{t.visitTitle}</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.visit.map(([title, text], i) => (
                <article key={title} className="flex flex-col overflow-hidden rounded-[2rem] bg-paper">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset(`/img/s/${IMG.visit[i]}.webp`)} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1 p-6">
                    <h3 className="font-display text-2xl">{title}</h3>
                    <p className="mt-2 leading-snug text-muted">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* NA JAKĄ OKAZJĘ — lista z podmianą zdjęcia */}
        <section className="wrap py-20 lg:py-24">
          <Occasions eyebrow={t.occEyebrow} title={t.occTitle} items={t.occasions.map(([title, text], i) => ({ title, text, img: IMG.occasions[i] }))} />
          <Link href={L("/kontakt")} className="mt-8 inline-block font-bold underline underline-offset-4 hover:no-underline lg:ml-[calc(50%+2rem)]">
            {t.bigGroup}
          </Link>
        </section>

        {/* REZERWACJA */}
        <section className="bg-peach py-20 lg:py-24">
          <div className="wrap grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <PostTitle art="bell" title={t.bookTitle} sub={t.bookSub} />
              <ol className="relative mt-10">
                <span className="absolute bottom-5 left-[19px] top-5 w-0.5 bg-ink/15" aria-hidden />
                {t.steps.map(([title, d], i) => (
                  <li key={title} className="relative flex gap-5 pb-6 last:pb-0">
                    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-bold text-peach">{i + 1}</span>
                    <div className="pt-1.5">
                      <div className="text-lg font-bold leading-snug">{title}</div>
                      <p className="mt-0.5 text-muted">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-9">
                <Link href={L("/rezerwacja")} className="inline-block rounded-full bg-ember px-7 py-4 font-bold text-white shadow-lg shadow-ember/25 transition hover:-translate-y-0.5 hover:bg-[#c71f1a]">
                  {t.bookCta}
                </Link>
              </div>
            </div>
            <div className="relative min-h-[320px] overflow-hidden rounded-[2rem] lg:min-h-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/img/relax.webp")} alt={t.bookAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </section>

        {/* GALERIA */}
        <section className="wrap pt-20 lg:pt-24">
          <h2 className="font-display text-4xl sm:text-5xl">{t.galleryTitle}</h2>
          <div className="mt-8 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4 lg:gap-4">
            {GALLERY.map((src, i) => (
              <Link key={src} href={L("/galeria")} className={`group overflow-hidden rounded-[1.75rem] ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(`/img/s/${src}.webp`)} alt={t.galleryAlts[i]} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href={L("/galeria")} className="inline-block rounded-full border-2 border-ink px-7 py-3 font-bold transition hover:bg-ink hover:text-peach">
              {t.galleryAll}
            </Link>
          </div>
        </section>

        {/* ZAUFANIE — opinie i społeczność */}
        <section className="wrap pt-20 lg:pt-24">
          <div className="grid items-center gap-8 rounded-[2rem] bg-ink px-8 py-10 text-cream sm:px-12 md:grid-cols-[auto_1fr_auto]">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-7xl">{CONFIG.googleRating}</span>
              <span className="text-4xl text-[#f2a33a]" aria-hidden>★</span>
            </div>
            <div>
              <p className="font-display text-2xl">{t.trustTitle}</p>
              <p className="mt-1 text-cream/75">{t.trust}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={CONFIG.googleMaps} target="_blank" rel="noreferrer" className="rounded-full bg-peach px-6 py-3 font-bold text-ink transition hover:bg-cream">
                {t.googleReviews}
              </a>
              <a href={CONFIG.instagram} target="_blank" rel="noreferrer" className="rounded-full border-2 border-cream/40 px-6 py-3 font-bold transition hover:bg-cream/10">
                Instagram
              </a>
            </div>
          </div>
        </section>

        {/* FAQ — pasek */}
        <section className="wrap pt-5">
          <Link href={L("/regulamin#faq")} className="group relative flex flex-col gap-4 overflow-hidden rounded-[2rem] bg-sand px-8 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <Dashes className="absolute right-[38%] top-4 hidden w-16 text-paper/60 sm:block" />
            <p className="font-hand text-4xl leading-tight text-paper sm:text-5xl">{t.faq}</p>
            <span className="relative shrink-0 self-start rounded-full bg-paper px-6 py-3 font-bold text-ink transition group-hover:bg-ink group-hover:text-peach sm:self-auto">
              {t.faqCta}
            </span>
          </Link>
        </section>

        {/* KONTAKT */}
        <section className="wrap grid gap-5 py-20 lg:grid-cols-[1fr_1.7fr] lg:py-24">
          <div className="flex flex-col rounded-[2rem] bg-peach p-8 sm:p-10">
            <h2 className="font-display text-4xl">{t.contact}</h2>
            <dl className="mt-6 space-y-4 text-lg">
              <div>
                <dt className="font-hand text-2xl text-moss">{t.address}</dt>
                <dd>{CONFIG.address}</dd>
              </div>
              <div>
                <dt className="font-hand text-2xl text-moss">{t.phone}</dt>
                <dd><a href={CONFIG.phoneHref} className="font-bold hover:underline">{CONFIG.phone}</a></dd>
              </div>
              <div>
                <dt className="font-hand text-2xl text-moss">{t.hours}</dt>
                <dd>{t.hoursText}</dd>
              </div>
            </dl>
            <div className="mt-auto pt-8">
              <Socials />
            </div>
          </div>
          <div className="overflow-hidden rounded-[2rem] bg-paper ring-1 ring-line">
            <iframe title={t.mapTitle} className="h-[360px] w-full border-0 lg:h-[460px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={CONFIG.mapEmbed} />
            <a href={CONFIG.googleMaps} target="_blank" rel="noreferrer" className="flex items-center justify-between px-6 py-4 font-bold transition hover:bg-peach">
              {t.mapLink} <span aria-hidden>→</span>
            </a>
          </div>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
