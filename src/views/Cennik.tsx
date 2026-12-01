import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { Art, type ArtName } from "@/components/Art";
import { BRING_I18N, CONFIG, INCLUDED_I18N, PARMISTRZ_PRICE } from "@/lib/config";
import { lp, pageMeta, type Lang } from "@/lib/i18n";

const { prices: P } = CONFIG;
const half = (n: number) => n * (1 - P.discount);

type Line = { name: string; note?: string; price: string };
type Group = { id: string; art: ArtName; title: string; sub: string; lines: Line[]; foot?: string };

const T: Record<Lang, {
  metaTitle: string; metaDesc: string; eyebrow: string; title: string; intro: string; groups: Group[];
  included: string; bring: string; swim: string; example: string; exampleSub: string; h12: string; h34: string; total: string; tubExtra: string;
  deposit: string; depositText: string; book: string; rules: string;
}> = {
  pl: {
    metaTitle: "Cennik — The Bania Wrocław",
    metaDesc: "Ceny bani opalanej drewnem we Wrocławiu: od 200 zł/h za cały obiekt do 6 osób, gorąca beczka 150 zł/h, witki 50 zł. Od 3. godziny −50%.",
    eyebrow: "Oferta", title: "Cennik.", intro: "Płacisz za cały obiekt, a nie za osobę. Bez ukrytych opłat.",
    groups: [
      { id: "bania", art: "stove", title: "Bania.", sub: "Cały obiekt na wyłączność, do 6 osób", lines: [
        { name: "Poniedziałek — czwartek", price: `${P.weekday} zł / godz.` },
        { name: "Piątek — niedziela i święta", price: `${P.weekend} zł / godz.` },
        { name: "Każda godzina od trzeciej", note: `${half(P.weekday)} zł w tygodniu, ${half(P.weekend)} zł w weekend`, price: "−50%" },
      ], foot: "Minimum 2 godziny, codziennie 12:00–00:00." },
      { id: "beczka", art: "tub", title: "Gorąca beczka.", sub: "Woda 40°C, 20 dysz do hydromasażu", lines: [
        { name: "Godzina", price: `${P.tubPerHour} zł / godz.` },
        { name: "Każda godzina od trzeciej", note: `${half(P.tubPerHour)} zł`, price: "−50%" },
      ], foot: "Tylko jako dodatek do bani, minimum 2 godziny." },
      { id: "dodatki", art: "venik", title: "Dodatki.", sub: "Do wyboru przy rezerwacji", lines: [
        { name: "Witki brzozowe", price: "50 zł / szt." },
        { name: "Witki dębowe", price: "50 zł / szt." },
        { name: "Witki eukaliptusowe", price: "50 zł / szt." },
        { name: "Grill", note: "rozpalanie we własnym zakresie", price: "0 zł" },
        { name: "Rozpalenie grilla + węgiel", note: "wszystkie narzędzia są na miejscu", price: "40 zł" },
        { name: "Ceremonia z parmistrzem", note: `1 osoba · każde kolejne wejście ${PARMISTRZ_PRICE.next} zł · płatne na miejscu`, price: `${PARMISTRZ_PRICE.first} zł` },
      ] },
      { id: "goscie", art: "lady", title: "Większa grupa.", sub: `Do ${CONFIG.maxGuests} osób`, lines: [
        { name: "Każda osoba powyżej 6", note: "liczymy na miejscu według faktycznej liczby gości", price: `${CONFIG.extraGuestPerHour} zł / godz.` },
      ] },
    ],
    included: "W cenie.", bring: "Zabierz ze sobą.", swim: "Strój kąpielowy — jeśli korzystacie z gorącej beczki.",
    example: "Przykład.", exampleSub: "4 godziny w sobotę, 6 osób", h12: "1. i 2. godzina", h34: "3. i 4. godzina (−50%)", total: "Razem",
    tubExtra: `+ gorąca beczka na 2 godziny: ${2 * P.tubPerHour} zł`,
    deposit: `Zadatek ${CONFIG.deposit} zł.`, depositText: "Wpłacasz przy rezerwacji, resztę na miejscu. Zadatek jest bezzwrotny.",
    book: "Zarezerwuj termin", rules: "Zasady rezerwacji",
  },
  ru: {
    metaTitle: "Цены — The Bania Вроцлав",
    metaDesc: "Цены на баню на дровах во Вроцлаве: от 200 zł/час за всю баню до 6 человек, горячий чан 150 zł/час, веники 50 zł. С 3-го часа −50%.",
    eyebrow: "Сколько стоит", title: "Цены.", intro: "Вы платите за всю баню, а не за человека. Без скрытых платежей.",
    groups: [
      { id: "bania", art: "stove", title: "Баня.", sub: "Вся территория только для вас, до 6 человек", lines: [
        { name: "Понедельник — четверг", price: `${P.weekday} zł / час` },
        { name: "Пятница — воскресенье и праздники", price: `${P.weekend} zł / час` },
        { name: "Каждый час, начиная с третьего", note: `${half(P.weekday)} zł в будни, ${half(P.weekend)} zł в выходные`, price: "−50%" },
      ], foot: "Минимум 2 часа, ежедневно 12:00–00:00." },
      { id: "beczka", art: "tub", title: "Горячий чан.", sub: "Вода 40°C, 20 форсунок гидромассажа", lines: [
        { name: "Час", price: `${P.tubPerHour} zł / час` },
        { name: "Каждый час, начиная с третьего", note: `${half(P.tubPerHour)} zł`, price: "−50%" },
      ], foot: "Только в дополнение к бане, минимум 2 часа." },
      { id: "dodatki", art: "venik", title: "Дополнительно.", sub: "Выбираются при бронировании", lines: [
        { name: "Берёзовый веник", price: "50 zł / шт." },
        { name: "Дубовый веник", price: "50 zł / шт." },
        { name: "Эвкалиптовый веник", price: "50 zł / шт." },
        { name: "Гриль", note: "разжигаете сами", price: "0 zł" },
        { name: "Разожжём гриль + уголь", note: "все принадлежности на месте", price: "40 zł" },
        { name: "Парение с пармастером", note: `1 человек · каждый следующий заход ${PARMISTRZ_PRICE.next} zł · оплата на месте`, price: `${PARMISTRZ_PRICE.first} zł` },
      ] },
      { id: "goscie", art: "lady", title: "Большая компания.", sub: `До ${CONFIG.maxGuests} человек`, lines: [
        { name: "Каждый гость сверх 6", note: "считаем на месте по фактическому числу гостей", price: `${CONFIG.extraGuestPerHour} zł / час` },
      ] },
    ],
    included: "Входит в цену.", bring: "Взять с собой.", swim: "Купальник или плавки — если пойдёте в горячий чан.",
    example: "Пример.", exampleSub: "4 часа в субботу, 6 человек", h12: "1-й и 2-й час", h34: "3-й и 4-й час (−50%)", total: "Итого",
    tubExtra: `+ горячий чан на 2 часа: ${2 * P.tubPerHour} zł`,
    deposit: `Задаток ${CONFIG.deposit} zł.`, depositText: "Вносится при бронировании, остальное — на месте. Задаток не возвращается.",
    book: "Забронировать", rules: "Правила бронирования",
  },
  en: {
    metaTitle: "Prices — The Bania Wrocław",
    metaDesc: "Prices of a wood-fired banya in Wrocław: from 200 zł/h for the whole place for up to 6 people, hot tub 150 zł/h, whisks 50 zł. −50% from the 3rd hour.",
    eyebrow: "What it costs", title: "Prices.", intro: "You pay for the whole place, not per person. No hidden fees.",
    groups: [
      { id: "bania", art: "stove", title: "Banya.", sub: "The whole place exclusively for you, up to 6 people", lines: [
        { name: "Monday — Thursday", price: `${P.weekday} zł / hour` },
        { name: "Friday — Sunday & holidays", price: `${P.weekend} zł / hour` },
        { name: "Each hour from the 3rd onwards", note: `${half(P.weekday)} zł on weekdays, ${half(P.weekend)} zł at weekends`, price: "−50%" },
      ], foot: "Minimum 2 hours, daily 12:00–00:00." },
      { id: "beczka", art: "tub", title: "Hot tub.", sub: "40°C water, 20 hydromassage jets", lines: [
        { name: "Hour", price: `${P.tubPerHour} zł / hour` },
        { name: "Each hour from the 3rd onwards", note: `${half(P.tubPerHour)} zł`, price: "−50%" },
      ], foot: "Only as an add-on to the banya, minimum 2 hours." },
      { id: "dodatki", art: "venik", title: "Extras.", sub: "Chosen when booking", lines: [
        { name: "Birch whisk", price: "50 zł / pc." },
        { name: "Oak whisk", price: "50 zł / pc." },
        { name: "Eucalyptus whisk", price: "50 zł / pc." },
        { name: "Grill", note: "you light it yourselves", price: "0 zł" },
        { name: "Grill lighting + charcoal", note: "all tools on site", price: "40 zł" },
        { name: "Steam ceremony with a banya master", note: `1 person · each next round ${PARMISTRZ_PRICE.next} zł · paid on site`, price: `${PARMISTRZ_PRICE.first} zł` },
      ] },
      { id: "goscie", art: "lady", title: "Bigger group.", sub: `Up to ${CONFIG.maxGuests} people`, lines: [
        { name: "Each guest above 6", note: "charged on site for the actual number of guests", price: `${CONFIG.extraGuestPerHour} zł / hour` },
      ] },
    ],
    included: "Included.", bring: "Bring with you.", swim: "Swimwear — if you use the hot tub.",
    example: "Example.", exampleSub: "4 hours on a Saturday, 6 people", h12: "1st and 2nd hour", h34: "3rd and 4th hour (−50%)", total: "Total",
    tubExtra: `+ hot tub for 2 hours: ${2 * P.tubPerHour} zł`,
    deposit: `Deposit ${CONFIG.deposit} zł.`, depositText: "Paid when booking, the rest on site. The deposit is non-refundable.",
    book: "Book now", rules: "Booking rules",
  },
};

export const cennikMeta = (lang: Lang) => pageMeta(lang, "/cennik", T[lang].metaTitle, T[lang].metaDesc);

export function Cennik({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <PageShell lang={lang} art="ladle" eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
      <div className="grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14">
        <div className="min-w-0 space-y-12">
          {t.groups.map((g) => (
            <section key={g.id} id={g.id} className="scroll-mt-28">
              <div className="mb-4 flex items-center gap-4">
                <Art name={g.art} className="h-14 w-14 shrink-0 object-contain" />
                <div>
                  <h2 className="font-display text-3xl">{g.title}</h2>
                  <p className="text-muted">{g.sub}</p>
                </div>
              </div>
              <ul className="divide-y divide-line rounded-[1.5rem] bg-paper ring-1 ring-line">
                {g.lines.map((l) => (
                  <li key={l.name} className="flex items-baseline justify-between gap-4 px-5 py-4">
                    <div>
                      <div className="font-semibold">{l.name}</div>
                      {l.note && <div className="text-sm text-muted">{l.note}</div>}
                    </div>
                    <div className="shrink-0 text-right font-display text-xl">{l.price}</div>
                  </li>
                ))}
              </ul>
              {g.foot && <p className="mt-3 text-sm text-muted">{g.foot}</p>}
            </section>
          ))}

          <section className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] bg-paper p-6 ring-1 ring-line">
              <h2 className="font-display text-2xl">{t.included}</h2>
              <ul className="mt-3 space-y-1.5">
                {INCLUDED_I18N[lang].map((x) => (
                  <li key={x} className="flex gap-2"><span className="text-moss">✓</span>{x}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[1.5rem] bg-paper p-6 ring-1 ring-line">
              <h2 className="font-display text-2xl">{t.bring}</h2>
              <ul className="mt-3 space-y-1.5">
                {BRING_I18N[lang].map((x) => (
                  <li key={x} className="flex gap-2"><span className="text-moss">•</span>{x.replace("*", "")}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted">{t.swim}</p>
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[1.5rem] bg-peach p-6">
            <h2 className="font-display text-xl">{t.example}</h2>
            <p className="mt-1 text-sm text-muted">{t.exampleSub}</p>
            <dl className="mt-4 space-y-1.5 text-sm">
              <Calc l={t.h12} r={`2 × ${P.weekend} zł`} />
              <Calc l={t.h34} r={`2 × ${half(P.weekend)} zł`} />
              <div className="flex justify-between border-t border-ink/15 pt-2 text-base font-bold">
                <dt>{t.total}</dt>
                <dd>{2 * P.weekend + 2 * half(P.weekend)} zł</dd>
              </div>
            </dl>
            <p className="mt-3 text-sm text-muted">{t.tubExtra}</p>
          </div>
          <div className="rounded-[1.5rem] bg-ink p-6 text-cream">
            <h2 className="font-display text-xl">{t.deposit}</h2>
            <p className="mt-2 text-sm text-cream/75">{t.depositText}</p>
            <Link href={lp(lang, "/rezerwacja")} className="mt-5 block rounded-full bg-peach py-3 text-center font-bold text-ink transition hover:bg-cream">
              {t.book}
            </Link>
            <Link href={lp(lang, "/regulamin#rezerwacja")} className="mt-3 block text-center text-sm text-cream/70 underline underline-offset-2 hover:text-cream">
              {t.rules}
            </Link>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}

function Calc({ l, r }: { l: string; r: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt>{l}</dt>
      <dd className="font-semibold">{r}</dd>
    </div>
  );
}
