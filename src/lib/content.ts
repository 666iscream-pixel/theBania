import { BRING_I18N, CONFIG, INCLUDED_I18N, PARMISTRZ_PRICE } from "./config";
import type { Lang } from "./i18n";

// Teksty, które właściciel zmienia w panelu („Treści strony”). Tu są wersje domyślne;
// zmiany z panelu nadpisują je dla danego języka.
const P = PARMISTRZ_PRICE;

export const CONTENT = {
  pl: {
    about: [
      "To miejsce, w którym naprawdę zwalniasz. Piec opalany drewnem, miękka para i zapach witek — a obok tylko ludzie, z którymi chcesz spędzić ten czas.",
      "Wynajmujecie cały obiekt: łaźnię parową, gorącą beczkę z hydromasażem, strefę relaksu i ogród z hamakiem. Nikt obcy nie wejdzie i nikt nie będzie Was poganiał.",
      "Herbata, kawa, miód i owoce czekają na stole, czapeczki, rękawiczki i kapcie też. Wystarczy, że przyjdziecie z ręcznikiem — resztą zajmiemy się my.",
    ],
    jobText: "Szukamy osoby, która prowadzi ceremonie w bani: praca z witkami, parą i ziołami. Doświadczenie mile widziane — chętnie też przyuczymy.",
    duties: ["Prowadzenie ceremonii parowych", "Przygotowanie bani przed wizytą gości", "Dbanie o atmosferę i bezpieczeństwo"],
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
  },
  ru: {
    about: [
      "Это место, где по-настоящему замедляешься. Печь на дровах, мягкий пар и запах веников — а рядом только те, с кем хочется провести это время.",
      "Вы арендуете всё целиком: парную, горячий чан с гидромассажем, зону отдыха и сад с гамаком. Никто чужой не зайдёт и никто не будет вас торопить.",
      "Чай, кофе, мёд и фрукты ждут на столе, шапки, рукавицы и тапочки тоже. Достаточно прийти с полотенцем — остальное за нами.",
    ],
    jobText: "Ищем человека, который будет проводить парения: веники, пар, травы. Опыт приветствуется, но можем и научить.",
    duties: ["Проведение парений", "Подготовка бани к приходу гостей", "Забота об атмосфере и безопасности"],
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
  },
  en: {
    about: [
      "A place where you truly slow down. A wood-fired stove, soft steam and the scent of whisks — with only the people you want to spend this time with.",
      "You get the whole place: the steam room, the hot tub with hydromassage, the lounge and the garden with a hammock. No strangers, and no one rushing you.",
      "Tea, coffee, honey and fruit are waiting on the table, along with sauna hats, gloves and slippers. Just bring a towel — we’ll take care of the rest.",
    ],
    jobText: "We are looking for someone to lead steam ceremonies: working with whisks, steam and herbs. Experience is welcome — we are also happy to train you.",
    duties: ["Leading steam ceremonies", "Preparing the banya before guests arrive", "Looking after the atmosphere and safety"],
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
  },
};

export type CmsKey = "about" | "job" | "duties" | "bania" | "balia" | "faq";

// Pola w panelu: strona, nazwa i podpowiedź, jak pisać.
export const CMS_FIELDS: { key: CmsKey; page: "about" | "careers" | "rules"; label: string; hint: string }[] = [
  { key: "about", page: "about", label: "„Witamy w The Bania” na stronie głównej", hint: "Akapity oddzielaj pustą linią." },
  { key: "job", page: "careers", label: "Opis oferty pracy", hint: "" },
  { key: "duties", page: "careers", label: "Obowiązki", hint: "Każdy punkt w osobnej linii." },
  { key: "bania", page: "rules", label: "Regulamin bani", hint: "Każda zasada w osobnej linii — numeracja doda się sama." },
  { key: "balia", page: "rules", label: "Regulamin gorącej beczki", hint: "Każda zasada w osobnej linii." },
  { key: "faq", page: "rules", label: "Częste pytania (FAQ)", hint: "Pytanie w pierwszej linii, odpowiedź pod nim. Kolejne pytania oddzielaj pustą linią." },
];

// Tekst domyślny w formie, w jakiej edytuje się go w panelu.
export function cmsDefault(key: CmsKey, lang: Lang): string {
  const c = CONTENT[lang];
  if (key === "about") return c.about.join("\n\n");
  if (key === "job") return c.jobText;
  if (key === "duties") return c.duties.join("\n");
  if (key === "faq") return c.faq.map(([q, a]) => `${q}\n${a}`).join("\n\n");
  return c[key].join("\n");
}

export const paragraphs = (t: string) => t.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
export const lines = (t: string) => t.split("\n").map((x) => x.trim()).filter(Boolean);
export const faqItems = (t: string) =>
  paragraphs(t).map((block) => {
    const [q, ...a] = block.split("\n");
    return [q.trim(), a.join(" ").trim()] as [string, string];
  });
