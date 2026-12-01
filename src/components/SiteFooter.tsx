import Link from "next/link";
import { CONFIG } from "@/lib/config";
import { lp, UI, type Lang } from "@/lib/i18n";
import { Logo } from "./Logo";
import { Socials } from "./Socials";
import { StickyBook } from "./StickyBook";
import { SiteAddress, SitePhone } from "./Cms";

export function SiteFooter({ lang = "pl" }: { lang?: Lang }) {
  const t = UI[lang];
  const links = [
    ["/rezerwacja", t.bookOnline],
    ["/cennik", t.nav.prices],
    ["/galeria", t.nav.gallery],
    ["/regulamin", t.nav.rules],
    ["/praca", t.nav.jobs],
  ] as const;
  return (
    <footer className="mt-auto bg-ink text-cream">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo size={112} light />
          <p className="mt-4 max-w-xs text-sm text-cream/70">{t.footerAbout}</p>
        </div>
        <div className="text-sm">
          <div className="mb-3 font-display text-lg">{t.nav.contact}</div>
          <p className="text-cream/80"><SiteAddress /></p>
          <SitePhone className="mt-1 block font-semibold hover:underline" />
          <p className="mt-1 text-cream/60">{t.hours}</p>
        </div>
        <div className="text-sm">
          <div className="mb-3 font-display text-lg">{t.site}</div>
          <ul className="space-y-1.5 text-cream/80">
            {links.map(([href, label]) => (
              <li key={href}><Link href={lp(lang, href)} className="hover:text-cream hover:underline">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <div className="mb-3 font-display text-lg">{t.follow}</div>
          <Socials tone="light" />
          <a href={CONFIG.googleMaps} target="_blank" rel="noreferrer" className="mt-3 block text-cream/70 hover:text-cream hover:underline">{t.review}</a>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="wrap flex flex-wrap justify-between gap-2 pb-24 pt-5 text-xs text-cream/50 lg:pb-5">
          <span>© 2026 The Bania Wrocław</span>
          <span>{t.legal}</span>
        </div>
      </div>
      <StickyBook />
    </footer>
  );
}
