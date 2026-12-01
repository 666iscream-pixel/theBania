import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { SocialCards } from "@/components/Socials";
import { CONFIG } from "@/lib/config";
import { lp, pageMeta, type Lang } from "@/lib/i18n";
import { ContactForm } from "@/app/kontakt/ContactForm";
import { PhoneLink, SiteAddress, SitePhone } from "@/components/Cms";

const ICON = {
  pin: "M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2Z",
  phone: "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8Z",
  clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 10.4 3.5 2-1 1.7L11 13.5V6h2v6.4Z",
};

const T = {
  pl: {
    metaTitle: "Kontakt — The Bania Wrocław", eyebrow: "Kontakt", title: "Zapraszamy.",
    intro: "Termin najszybciej zarezerwujesz online — wolne godziny widzisz od razu. Masz pytanie? Napisz albo zadzwoń.",
    address: "Adres", route: "Wyznacz trasę", phone: "Telefon", call: "Zadzwoń", hours: "Godziny", hoursText: "Codziennie 12:00–00:00", book: "Zarezerwuj termin",
    write: "Napisz do nas.", writeText: "Bon podarunkowy, większa grupa, wydarzenie firmowe albo po prostu pytanie — odpowiemy na e-mail najszybciej, jak to możliwe.",
    online1: "Chcesz zarezerwować termin? Najszybciej", online2: "online", find: "Znajdziesz nas też tu",
    howTo: "Jak dojechać.", mapLink: "Opinie i trasa w Google Maps →", mapTitle: "The Bania na mapie Google",
  },
  ru: {
    metaTitle: "Контакты — The Bania Вроцлав", eyebrow: "Контакты", title: "Ждём вас.",
    intro: "Быстрее всего забронировать онлайн — свободное время видно сразу. Есть вопрос? Напишите или позвоните.",
    address: "Адрес", route: "Проложить маршрут", phone: "Телефон", call: "Позвонить", hours: "Часы", hoursText: "Ежедневно 12:00–00:00", book: "Забронировать",
    write: "Напишите нам.", writeText: "Подарочный сертификат, большая компания, корпоратив или просто вопрос — ответим на e-mail как можно скорее.",
    online1: "Хотите забронировать время? Быстрее всего", online2: "онлайн", find: "Мы в соцсетях",
    howTo: "Как добраться.", mapLink: "Отзывы и маршрут в Google Maps →", mapTitle: "The Bania на карте Google",
  },
  en: {
    metaTitle: "Contact — The Bania Wrocław", eyebrow: "Contact", title: "Visit us.",
    intro: "The fastest way to book is online — you see free times instantly. Got a question? Write or call.",
    address: "Address", route: "Get directions", phone: "Phone", call: "Call", hours: "Hours", hoursText: "Daily 12:00–00:00", book: "Book now",
    write: "Write to us.", writeText: "Gift voucher, a bigger group, a company event or just a question — we will reply by e-mail as soon as we can.",
    online1: "Want to book? The fastest way is", online2: "online", find: "You can also find us here",
    howTo: "How to get here.", mapLink: "Reviews and directions on Google Maps →", mapTitle: "The Bania on Google Maps",
  },
};

export const kontaktMeta = (lang: Lang) => pageMeta(lang, "/kontakt", T[lang].metaTitle);

// Kolejność: szybki kontakt → napisz wiadomość → mapa i dojazd
export function Kontakt({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <PageShell lang={lang} art="bell" eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
      <div className="grid divide-y divide-ink/10 rounded-[1.75rem] bg-peach md:grid-cols-3 md:divide-x md:divide-y-0">
        <Item icon="pin" label={t.address} value={<SiteAddress />} action={{ href: CONFIG.googleMaps, text: t.route, external: true }} />
        <Item icon="phone" label={t.phone} value={<SitePhone />} action={{ href: "tel", text: t.call }} />
        <Item icon="clock" label={t.hours} value={t.hoursText} action={{ href: lp(lang, "/rezerwacja"), text: t.book }} />
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        <div>
          <h2 className="font-display text-4xl">{t.write}</h2>
          <p className="mt-3 text-lg text-muted">{t.writeText}</p>
          <p className="mt-4 text-muted">
            {t.online1} <Link href={lp(lang, "/rezerwacja")} className="font-semibold text-ink underline underline-offset-2">{t.online2}</Link>.
          </p>
          <div className="mt-8">
            <p className="mb-3 font-hand text-2xl text-moss">{t.find}</p>
            <SocialCards lang={lang} />
          </div>
        </div>
        <ContactForm />
      </div>

      <div className="mt-16 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display text-4xl">{t.howTo}</h2>
        <a href={CONFIG.googleMaps} target="_blank" rel="noreferrer" className="font-bold underline underline-offset-4 hover:no-underline">
          {t.mapLink}
        </a>
      </div>
      <div className="mt-5 overflow-hidden rounded-[2rem] bg-paper ring-1 ring-line">
        <iframe title={t.mapTitle} className="h-[360px] w-full border-0 lg:h-[440px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={CONFIG.mapEmbed} />
      </div>
    </PageShell>
  );
}

function Item({ icon, label, value, action }: { icon: keyof typeof ICON; label: string; value: React.ReactNode; action: { href: string; text: string; external?: boolean } }) {
  const ext = action.external ? { target: "_blank", rel: "noreferrer" } : {};
  return (
    <div className="flex items-start gap-4 p-6">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-peach">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden><path d={ICON[icon]} /></svg>
      </span>
      <div className="min-w-0">
        <p className="text-sm text-muted">{label}</p>
        <p className="font-bold">{value}</p>
        {action.href === "tel" ? (
          <PhoneLink className="mt-1 inline-block text-sm font-semibold underline underline-offset-4 hover:no-underline">{action.text} →</PhoneLink>
        ) : (
          <a href={action.href} {...ext} className="mt-1 inline-block text-sm font-semibold underline underline-offset-4 hover:no-underline">
            {action.text} →
          </a>
        )}
      </div>
    </div>
  );
}
