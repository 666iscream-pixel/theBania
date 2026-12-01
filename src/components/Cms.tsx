"use client";

import DOMPurify from "dompurify";
import { CONFIG } from "@/lib/config";
import type { Lang } from "@/lib/i18n";
import { useDemo } from "@/lib/store";
import { mergeHome } from "@/lib/homeTexts";
import { faqDefault, readFaq, richDefault, richId, SITE_KEYS, type RichKey } from "@/lib/rich";

const ALLOWED = { ALLOWED_TAGS: ["p", "br", "strong", "b", "em", "i", "u", "s", "a", "ul", "ol", "li", "h3", "blockquote"], ALLOWED_ATTR: ["href", "target", "rel"] };

// HTML z panelu — czyszczony z wszystkiego poza formatowaniem tekstu. Teksty domyślne są nasze, więc bez czyszczenia
// (dzięki temu serwer i przeglądarka renderują to samo).
export function RichText({ html, own, className = "" }: { html: string; own: boolean; className?: string }) {
  const safe = own && typeof window !== "undefined" ? DOMPurify.sanitize(html, ALLOWED) : html;
  return <div className={`rich ${className}`} dangerouslySetInnerHTML={{ __html: safe }} />;
}

export function useRich(key: RichKey, lang: Lang) {
  const { ready, admin } = useDemo();
  const own = ready ? admin.cms[richId(key, lang)] : undefined;
  return own ? { html: own, own: true } : { html: richDefault(key, lang), own: false };
}

export function CmsRich({ k, lang, className }: { k: RichKey; lang: Lang; className?: string }) {
  const r = useRich(k, lang);
  return <RichText html={r.html} own={r.own} className={className} />;
}

// Regulamin bani i beczki — ramka jak wcześniej, w środku sformatowany tekst (zwykle lista numerowana).
export function CmsRules({ k, lang }: { k: "bania" | "balia"; lang: Lang }) {
  return (
    <div className="rounded-[1.5rem] bg-paper p-5 ring-1 ring-line sm:p-7">
      <CmsRich k={k} lang={lang} className="rich-rules" />
    </div>
  );
}

export function CmsFaq({ lang }: { lang: Lang }) {
  const { ready, admin } = useDemo();
  const own = ready && !!admin.cms[richId("faq", lang)];
  const items = own ? readFaq(admin.cms, lang) : faqDefault(lang);
  return (
    <div className="divide-y divide-line rounded-[1.5rem] bg-paper ring-1 ring-line">
      {items.map((f, i) => (
        <details key={`${i}-${f.q}`} className="group px-5 py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-peach text-lg transition group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <RichText html={f.a} own={own} className="pb-5 text-muted" />
        </details>
      ))}
    </div>
  );
}

// Wszystkie teksty strony głównej z uwzględnieniem zmian z panelu.
export function useHomeTexts(lang: Lang) {
  const { ready, admin } = useDemo();
  return mergeHome(lang, ready ? admin.cms : {});
}

// Telefon i adres — jedna wartość dla całej strony.
export function useContact() {
  const { ready, admin } = useDemo();
  const phone = (ready && admin.cms[SITE_KEYS.phone]?.trim()) || CONFIG.phone;
  const address = (ready && admin.cms[SITE_KEYS.address]?.trim()) || CONFIG.address;
  return { phone, phoneHref: `tel:${phone.replace(/[^\d+]/g, "")}`, address };
}

export function SitePhone({ className }: { className?: string }) {
  const c = useContact();
  return <a href={c.phoneHref} className={className}>{c.phone}</a>;
}

export function SiteAddress() {
  return <>{useContact().address}</>;
}

export function PhoneLink({ className, children }: { className?: string; children: React.ReactNode }) {
  return <a href={useContact().phoneHref} className={className}>{children}</a>;
}
