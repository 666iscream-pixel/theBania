"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LANGS, lp, stripLang, UI } from "@/lib/i18n";
import { useLang } from "@/lib/useLang";
import { Logo } from "./Logo";

const NAV = [
  { href: "/#o-nas", key: "about" },
  { href: "/cennik", key: "prices" },
  { href: "/rezerwacja", key: "booking" },
  { href: "/galeria", key: "gallery" },
  { href: "/regulamin", key: "rules" },
  { href: "/praca", key: "jobs" },
  { href: "/kontakt", key: "contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const lang = useLang();
  const t = UI[lang];
  const [open, setOpen] = useState(false);
  const base = stripLang(pathname);

  // <html lang> jest wspólny dla całej strony — ustawiamy go według wersji językowej.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const isActive = (href: string) => !href.startsWith("/#") && base.startsWith(href);
  const langLinks = (cls: (active: boolean) => string) =>
    LANGS.map((l) => (
      <Link key={l} href={lp(l, base)} hrefLang={l} aria-current={l === lang ? "true" : undefined} className={cls(l === lang)}>
        {l.toUpperCase()}
      </Link>
    ));

  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-peach/95 backdrop-blur">
      <div className="wrap flex items-center justify-between gap-4 py-1.5">
        <Link href={lp(lang, "/")} className="flex shrink-0 items-center" aria-label={t.home}>
          <span className="sm:hidden"><Logo size={64} /></span>
          <span className="hidden sm:block"><Logo size={92} /></span>
        </Link>
        <nav className="hidden items-center gap-6 text-[15px] font-medium xl:gap-7 lg:flex" aria-label="Menu">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={lp(lang, n.href)}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`relative py-1 transition after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded after:bg-ink after:transition ${
                isActive(n.href) ? "font-bold after:scale-x-100" : "opacity-80 after:scale-x-0 hover:opacity-100 hover:after:scale-x-100"
              }`}
            >
              {t.nav[n.key]}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1 text-xs font-semibold sm:flex" aria-label={t.lang}>
            {langLinks((a) => `rounded px-1.5 py-1 transition ${a ? "underline underline-offset-4" : "opacity-60 hover:opacity-100"}`)}
          </div>
          <Link href={lp(lang, "/rezerwacja")} className="hidden rounded-full bg-ember px-5 py-3 text-sm font-bold text-white shadow-md shadow-ember/25 transition hover:-translate-y-0.5 hover:bg-[#c71f1a] lg:inline-block">
            {t.cta}
          </Link>
          <button className="-mr-1 p-1 lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? t.menuClose : t.menuOpen} aria-expanded={open}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="wrap pb-3 lg:hidden" aria-label="Menu">
          <div className="flex flex-col gap-1 rounded-2xl bg-paper p-3 shadow-lg">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={lp(lang, n.href)}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 hover:bg-peach ${isActive(n.href) ? "bg-peach font-bold" : ""}`}
              >
                {t.nav[n.key]}
              </Link>
            ))}
            <div className="flex gap-4 px-3 pt-2 text-sm font-semibold">{langLinks((a) => (a ? "underline" : "opacity-60"))}</div>
          </div>
        </nav>
      )}
    </header>
  );
}
