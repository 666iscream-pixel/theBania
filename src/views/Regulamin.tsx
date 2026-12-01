import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { Art, type ArtName } from "@/components/Art";
import { CONFIG } from "@/lib/config";
import { CmsFaq, CmsRules } from "@/components/Cms";
import { lp, pageMeta, type Lang } from "@/lib/i18n";

const D = CONFIG.deposit;

const T = {
  pl: {
    metaTitle: "Regulamin i FAQ — The Bania Wrocław",
    metaDesc: "Zasady rezerwacji i zadatku, regulamin bani i gorącej beczki oraz odpowiedzi na najczęstsze pytania.",
    eyebrow: "Zasady", title: "Regulamin i FAQ.", intro: "Wszystko, co warto wiedzieć przed wizytą — w jednym miejscu.",
    toc: "Spis treści",
    sections: ["Rezerwacja i zadatek", "Regulamin bani", "Regulamin gorącej beczki", "Częste pytania"],
    titles: ["Rezerwacja i zadatek.", "Regulamin bani.", "Regulamin gorącej beczki.", "Częste pytania."],
    booking: [
      ["Zadatek", `${D} zł przy każdej rezerwacji. Online płacisz od razu (BLIK, Przelewy24, karta). Przy rezerwacji telefonicznej dostajesz SMS z linkiem — masz 1 godzinę na wpłatę.`],
      ["Zwrot zadatku", "Zadatek jest bezzwrotny — gwarantuje, że termin czeka tylko na Was."],
      ["Zmiana terminu", "Przy przeniesieniu wizyty na inny dzień lub godzinę zadatek wpłaca się ponownie — wcześniejszy nie przechodzi na nowy termin."],
      ["Reszta płatności", "Pozostałą kwotę płacisz na miejscu, w dniu wizyty."],
      ["Czas wizyty", "Minimum 2 godziny, codziennie od 12:00. Wizyta kończy się najpóźniej o 00:00."],
      ["Liczba gości", `Cena obejmuje do 6 osób. Maksymalnie ${CONFIG.maxGuests} osób — dopłata ${CONFIG.extraGuestPerHour} zł/h za każdą kolejną, liczona na miejscu.`],
      ["Rezerwacja na dziś", "Potrzebujemy czasu na rozpalenie pieca: zwykle 2,5 godziny przed wizytą, a jeśli bania jest już rozgrzana po wcześniejszych gościach — 1,5 godziny."],
    ],
    priceLink: "Zobacz cennik →",
    noAnswer: "Nie ma tu odpowiedzi? Zadzwoń:", or: "albo", write: "napisz do nas",
  },
  ru: {
    metaTitle: "Правила и FAQ — The Bania Вроцлав",
    metaDesc: "Правила бронирования и задатка, правила бани и горячего чана, ответы на частые вопросы.",
    eyebrow: "Правила", title: "Правила и FAQ.", intro: "Всё, что стоит знать перед визитом, — в одном месте.",
    toc: "Содержание",
    sections: ["Бронирование и задаток", "Правила бани", "Правила горячего чана", "Частые вопросы"],
    titles: ["Бронирование и задаток.", "Правила бани.", "Правила горячего чана.", "Частые вопросы."],
    booking: [
      ["Задаток", `${D} zł при каждом бронировании. Онлайн оплачиваете сразу (BLIK, Przelewy24, карта). При бронировании по телефону придёт SMS со ссылкой — на оплату есть 1 час.`],
      ["Возврат задатка", "Задаток не возвращается — он гарантирует, что время ждёт только вас."],
      ["Перенос визита", "При переносе на другой день или время задаток вносится заново — прежний на новое время не переходит."],
      ["Остальная сумма", "Оставшуюся сумму вы оплачиваете на месте, в день визита."],
      ["Длительность", "Минимум 2 часа, ежедневно с 12:00. Визит заканчивается не позже 00:00."],
      ["Количество гостей", `В цену входит до 6 человек. Максимум ${CONFIG.maxGuests} — доплата ${CONFIG.extraGuestPerHour} zł/час за каждого следующего, считается на месте.`],
      ["Бронь на сегодня", "Нужно время, чтобы растопить печь: обычно 2,5 часа до визита, а если баня уже прогрета после предыдущих гостей — 1,5 часа."],
    ],
    priceLink: "Смотреть цены →",
    noAnswer: "Не нашли ответа? Позвоните:", or: "или", write: "напишите нам",
  },
  en: {
    metaTitle: "Rules & FAQ — The Bania Wrocław",
    metaDesc: "Booking and deposit rules, banya and hot tub rules, and answers to the most common questions.",
    eyebrow: "Rules", title: "Rules & FAQ.", intro: "Everything worth knowing before your visit — in one place.",
    toc: "Contents",
    sections: ["Booking & deposit", "Banya rules", "Hot tub rules", "FAQ"],
    titles: ["Booking & deposit.", "Banya rules.", "Hot tub rules.", "FAQ."],
    booking: [
      ["Deposit", `${D} zł for every booking. Online you pay straight away (BLIK, Przelewy24, card). When booking by phone you get an SMS with a link — you have 1 hour to pay.`],
      ["Refunds", "The deposit is non-refundable — it guarantees the slot is held just for you."],
      ["Changing the date", "If you move your visit to another day or time, a new deposit is paid — the previous one does not carry over."],
      ["Balance", "You pay the rest on site, on the day of your visit."],
      ["Visit length", "Minimum 2 hours, daily from 12:00. Visits end by 00:00 at the latest."],
      ["Number of guests", `The price covers up to 6 people. Maximum ${CONFIG.maxGuests} — ${CONFIG.extraGuestPerHour} zł/h for each extra person, settled on site.`],
      ["Booking for today", "We need time to heat the stove: usually 2.5 hours before your visit, or 1.5 hours if the banya is already warm from earlier guests."],
    ],
    priceLink: "See prices →",
    noAnswer: "No answer here? Call:", or: "or", write: "write to us",
  },
};

const IDS = ["rezerwacja", "bania", "balia", "faq"];
const ARTS: ArtName[] = ["bell", "stove", "tub", "teapot"];

export const regulaminMeta = (lang: Lang) => pageMeta(lang, "/regulamin", T[lang].metaTitle, T[lang].metaDesc);

export function Regulamin({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <PageShell lang={lang} art="hourglass" eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
      <div className="grid gap-10 lg:grid-cols-[230px_1fr] lg:gap-14">
        <nav aria-label={t.toc} className="lg:sticky lg:top-28 lg:self-start">
          <ul className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible">
            {IDS.map((id, i) => (
              <li key={id} className="shrink-0">
                <a href={`#${id}`} className="block rounded-full bg-peach px-4 py-2 text-sm font-semibold transition hover:bg-sand hover:text-paper lg:rounded-xl lg:bg-transparent lg:px-3 lg:hover:bg-peach lg:hover:text-ink">
                  {t.sections[i]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-16">
          <Section id={IDS[0]} art={ARTS[0]} title={t.titles[0]}>
            <dl className="divide-y divide-line rounded-[1.5rem] bg-paper ring-1 ring-line">
              {t.booking.map(([k, v]) => (
                <div key={k} className="grid gap-1 p-5 sm:grid-cols-[180px_1fr] sm:gap-6">
                  <dt className="font-bold">{k}</dt>
                  <dd className="text-muted">{v}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id={IDS[1]} art={ARTS[1]} title={t.titles[1]}>
            <CmsRules k="bania" lang={lang} />
          </Section>

          <Section id={IDS[2]} art={ARTS[2]} title={t.titles[2]}>
            <CmsRules k="balia" lang={lang} />
          </Section>

          <Section id={IDS[3]} art={ARTS[3]} title={t.titles[3]}>
            <CmsFaq lang={lang} priceLink={t.priceLink} />
            <p className="mt-6 text-muted">
              {t.noAnswer} <a href={CONFIG.phoneHref} className="font-semibold text-ink underline underline-offset-2">{CONFIG.phone}</a> {t.or}{" "}
              <Link href={lp(lang, "/kontakt")} className="font-semibold text-ink underline underline-offset-2">{t.write}</Link>.
            </p>
          </Section>
        </div>
      </div>
    </PageShell>
  );
}

function Section({ id, art, title, children }: { id: string; art: ArtName; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <div className="mb-6 flex items-center gap-4">
        <Art name={art} className="h-14 w-14 shrink-0 object-contain" />
        <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}
