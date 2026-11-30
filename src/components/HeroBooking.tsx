"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CONFIG } from "@/lib/config";
import { addDays, daysShort, fmtDateShort, fromKey, monthName, todayKey, toKey } from "@/lib/dates";
import { horizonDays } from "@/lib/admin";
import { dayOpen, daySlots } from "@/lib/slots";
import { useDemo } from "@/lib/store";
import { lp, type Lang } from "@/lib/i18n";
import { useLang } from "@/lib/useLang";

const HOURS = [2, 3, 4, 5, 6, 8];

const T = {
  pl: { when: "Kiedy?", pick: "Wybierz dzień", howLong: "Ile godzin?", hours: "Liczba godzin", h: (h: number) => `${h} ${h < 5 ? "godziny" : "godzin"}`, go: "Sprawdź wolne godziny →", prev: "Poprzedni miesiąc", next: "Następny miesiąc", full: "Brak wolnych terminów" },
  ru: { when: "Когда?", pick: "Выберите день", howLong: "Сколько часов?", hours: "Количество часов", h: (h: number) => `${h} ${h < 5 ? "часа" : "часов"}`, go: "Свободные часы →", prev: "Предыдущий месяц", next: "Следующий месяц", full: "Нет свободного времени" },
  en: { when: "When?", pick: "Pick a day", howLong: "How long?", hours: "Number of hours", h: (h: number) => `${h} hours`, go: "Check free times →", prev: "Previous month", next: "Next month", full: "Fully booked" },
};

// Mini-formularz na pierwszym ekranie: dzień z rozwijanego kalendarza + liczba godzin → lista wolnych godzin w rezerwacji.
export function HeroBooking() {
  const router = useRouter();
  const { ready, now, admin, bookingsFor, settings } = useDemo();
  const lang = useLang();
  const t = T[lang];
  const today = ready ? todayKey(now) : "";
  const [date, setDate] = useState("");
  const [hours, setHours] = useState(3);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const picked = date || today;

  // Zamykanie kliknięciem obok i klawiszem Esc.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function go(e: React.FormEvent) {
    e.preventDefault();
    router.push(`${lp(lang, "/rezerwacja")}?${picked ? `d=${picked}&` : ""}h=${hours}`);
  }

  // Czy w danym dniu jest cokolwiek wolnego (min. 2 h) — pełne dni przekreślamy.
  const free = (d: string) =>
    daySlots({ date: d, duration: CONFIG.minHours, bookings: bookingsFor(d), now, season: settings.season, keepEvening: settings.keepEvening }).some((s) => s.ok);

  return (
    <form onSubmit={go} className="flex flex-col gap-2 rounded-[1.75rem] bg-paper p-2 shadow-xl shadow-ink/5 ring-1 ring-line sm:flex-row sm:items-stretch">
      <div ref={box} className="relative flex-1">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="flex h-full w-full flex-col rounded-2xl px-4 py-2 text-left transition hover:bg-cream"
        >
          <span className="text-xs font-bold uppercase tracking-wide text-muted">{t.when}</span>
          <span className="flex items-center justify-between gap-2 font-semibold">
            <span className="whitespace-nowrap">{picked ? `${daysShort(lang)[(fromKey(picked).getDay() + 6) % 7]}, ${fmtDateShort(picked, lang)}` : t.pick}</span>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="shrink-0 text-muted">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M3 10h18M8 3v4M16 3v4" />
            </svg>
          </span>
        </button>
        {open && ready && (
          <MiniCalendar
            lang={lang}
            today={today}
            selected={picked}
            maxDays={horizonDays(admin)}
            isFree={free}
            fullLabel={t.full}
            labels={[t.prev, t.next]}
            now={now}
            onPick={(d) => {
              setDate(d);
              setOpen(false);
            }}
          />
        )}
      </div>
      <label className="flex flex-col rounded-2xl px-4 py-2 transition hover:bg-cream sm:w-44 sm:border-l sm:border-line">
        <span className="whitespace-nowrap text-xs font-bold uppercase tracking-wide text-muted">{t.howLong}</span>
        <select value={hours} onChange={(e) => setHours(Number(e.target.value))} className="bg-transparent font-semibold outline-none" aria-label={t.hours}>
          {HOURS.map((h) => (
            <option key={h} value={h}>{t.h(h)}</option>
          ))}
        </select>
      </label>
      <button className="rounded-2xl bg-ember px-6 py-3.5 font-bold text-white shadow-lg shadow-ember/25 transition hover:bg-[#c71f1a]">
        {t.go}
      </button>
    </form>
  );
}

function MiniCalendar({
  lang, today, selected, maxDays, isFree, fullLabel, labels, now, onPick,
}: {
  lang: Lang; today: string; selected: string; maxDays: number; isFree: (d: string) => boolean; fullLabel: string; labels: [string, string]; now: Date; onPick: (d: string) => void;
}) {
  const start = fromKey(selected || today);
  const [first, setFirst] = useState(() => new Date(start.getFullYear(), start.getMonth(), 1));
  const lead = (first.getDay() + 6) % 7;
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const cells: (string | null)[] = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => toKey(new Date(first.getFullYear(), first.getMonth(), i + 1)))];
  const canPrev = toKey(first) > today;
  const canNext = toKey(new Date(first.getFullYear(), first.getMonth() + 1, 1)) <= addDays(today, maxDays);
  const shift = (n: number) => setFirst(new Date(first.getFullYear(), first.getMonth() + n, 1));

  return (
    <div className="absolute left-0 top-full z-40 mt-2 w-[19rem] rounded-2xl bg-paper p-3 shadow-2xl ring-1 ring-line">
      <div className="mb-2 flex items-center justify-between">
        <button type="button" disabled={!canPrev} onClick={() => shift(-1)} className="rounded-full px-3 py-1 text-lg disabled:opacity-25" aria-label={labels[0]}>←</button>
        <div className="text-sm font-semibold">{monthName(first.getFullYear(), first.getMonth(), lang)}</div>
        <button type="button" disabled={!canNext} onClick={() => shift(1)} className="rounded-full px-3 py-1 text-lg disabled:opacity-25" aria-label={labels[1]}>→</button>
      </div>
      <div className="grid grid-cols-7 text-center text-[11px] text-muted">
        {daysShort(lang).map((d) => <div key={d} className="py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (!d) return <div key={`e${i}`} />;
          const open = dayOpen(d, now, maxDays);
          const full = open && !isFree(d);
          const sel = d === selected;
          return (
            <button
              type="button"
              key={d}
              disabled={!open}
              title={full ? fullLabel : undefined}
              onClick={() => onPick(d)}
              className={`aspect-square rounded-lg text-sm font-semibold transition ${
                sel ? "bg-ember text-cream" : !open ? "text-muted/35" : full ? "text-muted line-through decoration-1" : "hover:bg-peach"
              }`}
            >
              {Number(d.slice(8))}
            </button>
          );
        })}
      </div>
    </div>
  );
}
