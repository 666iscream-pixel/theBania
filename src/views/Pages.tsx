// Galeria i rezerwacja — krótkie strony z tłumaczeniem nagłówków.
import { PageShell } from "@/components/PageShell";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DemoPanel } from "@/components/DemoPanel";
import { Gallery } from "@/app/galeria/Gallery";
import { BookingFlow } from "@/app/rezerwacja/BookingFlow";
import { PHOTOS } from "@/lib/gallery";
import { pageMeta, type Lang } from "@/lib/i18n";

const G = {
  pl: { meta: "Galeria — The Bania Wrocław", eyebrow: "Galeria", title: "Zajrzyj do środka.", intro: "Łaźnia parowa, gorąca beczka, strefa relaksu i ogród — tak wygląda u nas na co dzień." },
  ru: { meta: "Галерея — The Bania Вроцлав", eyebrow: "Галерея", title: "Загляните внутрь.", intro: "Парная, горячий чан, зона отдыха и сад — так у нас всё выглядит каждый день." },
  en: { meta: "Gallery — The Bania Wrocław", eyebrow: "Gallery", title: "Take a look inside.", intro: "The steam room, hot tub, relax area and garden — this is what it looks like every day." },
};

const R = {
  pl: "Rezerwacja online — The Bania Wrocław",
  ru: "Онлайн-бронирование — The Bania Вроцлав",
  en: "Book online — The Bania Wrocław",
};

export const galeriaMeta = (lang: Lang) => pageMeta(lang, "/galeria", G[lang].meta);
export const rezerwacjaMeta = (lang: Lang) => pageMeta(lang, "/rezerwacja", R[lang]);

export function Galeria({ lang }: { lang: Lang }) {
  const t = G[lang];
  return (
    <PageShell lang={lang} art="window" eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
      <Gallery photos={PHOTOS} />
    </PageShell>
  );
}

export function Rezerwacja({ lang }: { lang: Lang }) {
  return (
    <>
      <SiteHeader />
      <main className="wrap pb-24 pt-10">
        <BookingFlow />
      </main>
      <SiteFooter lang={lang} />
      <DemoPanel />
    </>
  );
}
