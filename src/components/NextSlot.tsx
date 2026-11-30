"use client";

import Link from "next/link";
import { horizonDays } from "@/lib/admin";
import { addDays, fmtDate, fmtHour, todayKey } from "@/lib/dates";
import { dayOpen, daySlots } from "@/lib/slots";
import { useDemo } from "@/lib/store";
import { lp } from "@/lib/i18n";
import { useLang } from "@/lib/useLang";

const T = {
  pl: { today: "dziś", tomorrow: "jutro", next: "Najbliższy wolny termin:" },
  ru: { today: "сегодня", tomorrow: "завтра", next: "Ближайшее свободное время:" },
  en: { today: "today", tomorrow: "tomorrow", next: "Next free slot:" },
};

const DURATION = 3;

// Najbliższy wolny termin (3 h) — konkretna godzina motywuje bardziej niż ogólne „zarezerwuj”.
export function NextSlot() {
  const { ready, now, bookingsFor, settings, admin } = useDemo();
  const lang = useLang();
  const t = T[lang];

  const next = ready ? findNext() : null;

  function findNext() {
    const today = todayKey(now);
    for (let i = 0; i < 30; i++) {
      const date = addDays(today, i);
      if (!dayOpen(date, now, horizonDays(admin))) break;
      const slot = daySlots({ date, duration: DURATION, bookings: bookingsFor(date), now, season: settings.season, keepEvening: settings.keepEvening }).find((s) => s.ok);
      if (slot) return { date, slot, i };
    }
    return null;
  }

  if (!next) return <p className="h-6" aria-hidden />;
  const day = next.i === 0 ? t.today : next.i === 1 ? t.tomorrow : fmtDate(next.date, lang);

  return (
    <Link href={`${lp(lang, "/rezerwacja")}?d=${next.date}&h=${DURATION}`} className="group inline-flex items-center gap-2 text-sm">
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-moss/50" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-moss" />
      </span>
      <span className="text-muted">
        {t.next} <b className="text-ink group-hover:underline">{day}, {fmtHour(next.slot.start)}–{fmtHour(next.slot.end)}</b>
      </span>
    </Link>
  );
}
