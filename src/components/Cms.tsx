"use client";

import Link from "next/link";
import { cmsDefault, faqItems, lines, paragraphs, type CmsKey } from "@/lib/content";
import { lp, type Lang } from "@/lib/i18n";
import { useDemo } from "@/lib/store";
import { mergeHome } from "@/lib/homeTexts";

// Tekst z panelu („Treści strony”), a jeśli nikt go nie zmieniał — wersja domyślna.
export function useCmsText(key: CmsKey, lang: Lang) {
  const { ready, admin } = useDemo();
  const own = ready ? admin.cms[`${key}.${lang}`] : undefined;
  return own?.trim() ? own : cmsDefault(key, lang);
}

// Wszystkie teksty strony głównej z uwzględnieniem zmian z panelu.
export function useHomeTexts(lang: Lang) {
  const { ready, admin } = useDemo();
  return mergeHome(lang, ready ? admin.cms : {});
}

export function CmsParagraphs({ k, lang }: { k: CmsKey; lang: Lang }) {
  return paragraphs(useCmsText(k, lang)).map((p) => <p key={p}>{p}</p>);
}

export function CmsLines({ k, lang }: { k: CmsKey; lang: Lang }) {
  return lines(useCmsText(k, lang));
}

// Numerowana lista zasad (regulamin bani i beczki).
export function CmsRules({ k, lang }: { k: "bania" | "balia"; lang: Lang }) {
  return (
    <ol className="space-y-3 rounded-[1.5rem] bg-paper p-5 ring-1 ring-line sm:p-7">
      {lines(useCmsText(k, lang)).map((r, i) => (
        <li key={`${i}-${r}`} className="flex gap-3">
          <span className="w-6 shrink-0 pt-px text-right font-display text-lg text-sand">{i + 1}.</span>
          <span>{r}</span>
        </li>
      ))}
    </ol>
  );
}

export function CmsFaq({ lang, priceLink }: { lang: Lang; priceLink: string }) {
  const items = faqItems(useCmsText("faq", lang));
  return (
    <div className="divide-y divide-line rounded-[1.5rem] bg-paper ring-1 ring-line">
      {items.map(([q, a], i) => (
        <details key={`${i}-${q}`} className="group px-5 py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold [&::-webkit-details-marker]:hidden">
            {q}
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-peach text-lg transition group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <p className="pb-5 text-muted">
            {a}
            {i === items.length - 1 && (
              <>
                {" "}
                <Link href={lp(lang, "/cennik")} className="font-semibold text-ink underline underline-offset-2">{priceLink}</Link>
              </>
            )}
          </p>
        </details>
      ))}
    </div>
  );
}
