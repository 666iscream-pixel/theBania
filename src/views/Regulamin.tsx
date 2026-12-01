import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { Art, type ArtName } from "@/components/Art";
import { BRING_I18N, CONFIG, INCLUDED_I18N, PARMISTRZ_PRICE } from "@/lib/config";
import { lp, pageMeta, type Lang } from "@/lib/i18n";

const D = CONFIG.deposit;
const P = PARMISTRZ_PRICE;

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
    bania: [
      "Przed wejściem do bani weź ciepły prysznic bez mydła.",
      "Aby chronić głowę przed przegrzaniem, pozostaw włosy suche i załóż czapeczkę kąpielową.",
      "Po wejściu do łaźni parowej zamykaj drzwi za sobą.",
      "Na ławce siedzimy tylko i wyłącznie na ręczniku.",
      "Nie można wnosić jedzenia oraz napojów do łaźni parowej.",
      "Zabrania się polewania kamieni czymkolwiek innym niż ciepłą wodą.",
      "Na terenie całego obiektu obowiązuje strefa ciszy. Szanujmy sąsiadów.",
      "Wszystkie zniszczenia trzeba niezwłocznie zgłosić obsłudze.",
      "W miarę możliwości pozostaw po sobie porządek.",
    ],
    balia: [
      "Przed wejściem do beczki weź ciepły prysznic bez mydła.",
      "Zabrania się wskakiwania do beczki.",
      "Prosimy nie zabierać do beczki czapek do bani i ręczników.",
      "Do korzystania z beczki obowiązuje strój kąpielowy.",
      "Zabrania się zabierania jedzenia do beczki.",
      "Napoje prosimy trzymać poza lustrem wody.",
      "Zabrania się palenia w beczce.",
      "Na terenie całego obiektu obowiązuje strefa ciszy.",
      "Prosimy o zadbanie o czystość wody.",
    ],
    faq: [
      ["Co jest wliczone w cenę?", `${INCLUDED_I18N.pl.join(", ")}.`],
      ["Co trzeba zabrać ze sobą?", `${BRING_I18N.pl.join(", ").replace("*", "")} — strój kąpielowy, jeśli zamierzają Państwo korzystać z gorącej beczki.`],
      ["Czy można przynosić swoje napoje oraz jedzenie?", "Można. Pamiętajmy jednak, że spożywanie alkoholu jest bardzo szkodliwe dla zdrowia."],
      ["Czy jest strefa do grillowania?", "Tak. Korzystanie z grilla we własnym zakresie jest bezpłatne, a na życzenie rozpalimy grill i zapewnimy węgiel (40 zł)."],
      ["Jak działa ceremonia z parmistrzem?", `Przy rezerwacji wystarczy zaznaczyć, że chcecie parowania (potrzebne są min. 2 witki dębowe). Ile osób i ile wejść — ustalicie z parmistrzem na miejscu, plany mogą się zmienić. Płatne na miejscu: ${P.first} zł za pierwsze parowanie jednej osoby, ${P.next} zł za każde kolejne wejście. Peelingi i inne zabiegi — według oferty parmistrza.`],
      ["Czy gorącą beczkę można zarezerwować osobno?", "Nie, beczka jest dodatkiem do rezerwacji bani — minimum 2 godziny."],
      ["Ile kosztuje wizyta?", `Od ${CONFIG.prices.weekday} zł za godzinę w tygodniu i ${CONFIG.prices.weekend} zł w weekendy, od 3. godziny −50%. Szczegóły w cenniku.`],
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
    bania: [
      "Перед входом в баню примите тёплый душ без мыла.",
      "Чтобы голова не перегрелась, оставьте волосы сухими и наденьте банную шапку.",
      "Заходя в парную, закрывайте за собой дверь.",
      "На полке сидим только на полотенце.",
      "В парную нельзя приносить еду и напитки.",
      "Камни можно поливать только тёплой водой.",
      "На всей территории просим соблюдать тишину. Уважайте соседей.",
      "О любых повреждениях нужно сразу сообщить персоналу.",
      "По возможности оставьте после себя порядок.",
    ],
    balia: [
      "Перед входом в чан примите тёплый душ без мыла.",
      "Запрыгивать в чан нельзя.",
      "Пожалуйста, не берите в чан банные шапки и полотенца.",
      "В чане — только в купальнике или плавках.",
      "Еду в чан брать нельзя.",
      "Напитки держите вне воды.",
      "Курить в чане запрещено.",
      "На всей территории просим соблюдать тишину.",
      "Пожалуйста, берегите чистоту воды.",
    ],
    faq: [
      ["Что входит в стоимость?", `${INCLUDED_I18N.ru.join(", ")}.`],
      ["Что взять с собой?", `${BRING_I18N.ru.join(", ").replace("*", "")} — если собираетесь в горячий чан.`],
      ["Можно приносить свою еду и напитки?", "Можно. Только помните, что алкоголь в бане очень вреден для здоровья."],
      ["Есть ли место для гриля?", "Да. Пользоваться грилем самостоятельно — бесплатно, а по желанию мы разожжём его и дадим уголь (40 zł)."],
      ["Как проходит парение с пармастером?", `При бронировании достаточно отметить, что хотите парение (нужно минимум 2 дубовых веника). Сколько человек и сколько заходов — решите с пармастером на месте, планы могут меняться. Оплата на месте: ${P.first} zł за первое парение одного человека, ${P.next} zł за каждый следующий заход. Скрабы и другие процедуры — по предложению пармастера.`],
      ["Можно ли забронировать только горячий чан?", "Нет, чан — дополнение к бронированию бани, минимум 2 часа."],
      ["Сколько стоит визит?", `От ${CONFIG.prices.weekday} zł в час в будни и ${CONFIG.prices.weekend} zł в выходные, с 3-го часа −50%. Подробности — в ценах.`],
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
    bania: [
      "Take a warm shower without soap before entering the banya.",
      "To keep your head from overheating, keep your hair dry and wear a sauna hat.",
      "Close the door behind you when entering the steam room.",
      "Always sit on a towel on the bench.",
      "No food or drinks in the steam room.",
      "Pour only warm water on the stones.",
      "Please keep the noise down everywhere on site and respect the neighbours.",
      "Please report any damage to the staff straight away.",
      "Please leave the place tidy if you can.",
    ],
    balia: [
      "Take a warm shower without soap before getting into the tub.",
      "No jumping into the tub.",
      "Please do not take sauna hats or towels into the tub.",
      "Swimwear is required in the tub.",
      "No food in the tub.",
      "Keep drinks out of the water.",
      "No smoking in the tub.",
      "Please keep the noise down everywhere on site.",
      "Please help keep the water clean.",
    ],
    faq: [
      ["What is included in the price?", `${INCLUDED_I18N.en.join(", ")}.`],
      ["What should I bring?", `${BRING_I18N.en.join(", ").replace("*", "")} — swimwear if you plan to use the hot tub.`],
      ["Can we bring our own food and drinks?", "Yes. Just remember that alcohol and the banya are a very bad mix for your health."],
      ["Is there a grill area?", "Yes. Using the grill yourselves is free, and on request we will light it and provide charcoal (40 zł)."],
      ["How does the banya master ceremony work?", `When booking, just tick that you want a steam ceremony (at least 2 oak whisks are needed). How many people and how many rounds — you agree with the banya master on site, plans can change. Paid on site: ${P.first} zł for one person's first round, ${P.next} zł for each next round. Scrubs and other treatments — per the banya master's offer.`],
      ["Can I book just the hot tub?", "No, the hot tub is an add-on to a banya booking — minimum 2 hours."],
      ["How much does a visit cost?", `From ${CONFIG.prices.weekday} zł per hour on weekdays and ${CONFIG.prices.weekend} zł at weekends, −50% from the 3rd hour. Details on the prices page.`],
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
            <Rules items={t.bania} />
          </Section>

          <Section id={IDS[2]} art={ARTS[2]} title={t.titles[2]}>
            <Rules items={t.balia} />
          </Section>

          <Section id={IDS[3]} art={ARTS[3]} title={t.titles[3]}>
            <div className="divide-y divide-line rounded-[1.5rem] bg-paper ring-1 ring-line">
              {t.faq.map(([q, a], i) => (
                <details key={q} className="group px-5 py-1">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold [&::-webkit-details-marker]:hidden">
                    {q}
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-peach text-lg transition group-open:rotate-45" aria-hidden>+</span>
                  </summary>
                  <p className="pb-5 text-muted">
                    {a}
                    {i === t.faq.length - 1 && (
                      <>
                        {" "}
                        <Link href={lp(lang, "/cennik")} className="font-semibold text-ink underline underline-offset-2">{t.priceLink}</Link>
                      </>
                    )}
                  </p>
                </details>
              ))}
            </div>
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

function Rules({ items }: { items: string[] }) {
  return (
    <ol className="space-y-3 rounded-[1.5rem] bg-paper p-5 ring-1 ring-line sm:p-7">
      {items.map((r, i) => (
        <li key={r} className="flex gap-3">
          <span className="w-6 shrink-0 pt-px text-right font-display text-lg text-sand">{i + 1}.</span>
          <span>{r}</span>
        </li>
      ))}
    </ol>
  );
}
