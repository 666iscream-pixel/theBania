import { CONFIG } from "./config";
import { addDays, fromKey, isHighSeason, todayKey } from "./dates";
import type { Booking } from "./bookings";

export type SeasonMode = "auto" | "high" | "low";

export type SlotReason =
  | "busy" // zajęte lub koliduje ze sprzątaniem
  | "gap-before" // przed rezerwacją zostałby kawałek, którego nikt nie kupi
  | "gap-after" // po rezerwacji zostałby kawałek, którego nikt nie kupi
  | "evening" // wieczór trzymamy dla gości wieczornych
  | "lead" // za mało czasu na przygotowanie bani
  | "past";

export type Slot = { start: number; end: number; ok: boolean; reason?: SlotReason; detail?: string };

export type SlotOptions = {
  date: string;
  duration: number;
  bookings: Booking[];
  now: Date; // godzina „teraz” (w demo można ją zasymulować)
  season: SeasonMode;
  keepEvening: boolean;
};

const { openHour: OPEN, closeHour: CLOSE, minHours: MIN, bufferHours: BUF } = CONFIG;

export function highSeasonFor(date: string, season: SeasonMode) {
  return season === "auto" ? isHighSeason(date) : season === "high";
}

// Blok zajętości = rezerwacja + sprzątanie po niej (obcięte do zamknięcia).
function blocksOf(bookings: Booking[]) {
  return bookings
    .map((b) => ({ s: b.start, e: Math.min(b.end + BUF, CLOSE), len: b.end - b.start }))
    .sort((a, b) => a.s - b.s);
}

// Czy w wolny kawałek o długości `len` zmieści się jeszcze jeden gość.
// Wolny kawałek przed kolejną rezerwacją musi pomieścić min. rezerwację + sprzątanie.
function sellable(len: number, beforeBooking: boolean) {
  return len === 0 || len >= (beforeBooking ? MIN + BUF : CONFIG.minTailHours);
}

export function daySlots(o: SlotOptions): Slot[] {
  const blocks = blocksOf(o.bookings);
  const high = highSeasonFor(o.date, o.season);
  const isToday = o.date === todayKey(o.now);
  const nowH = o.now.getHours() + o.now.getMinutes() / 60;
  const load = blocks.reduce((a, b) => a + b.len, 0) / (CLOSE - OPEN);
  const eveningFrom = CLOSE - CONFIG.keepEvening.hours;

  const slots: Slot[] = [];
  for (let h = OPEN; h + o.duration <= CLOSE; h++) {
    const end = h + o.duration;
    const blockEnd = Math.min(end + BUF, CLOSE);
    const slot: Slot = { start: h, end, ok: true };

    if (blocks.some((b) => h < b.e && blockEnd > b.s)) {
      slots.push({ ...slot, ok: false, reason: "busy" });
      continue;
    }

    if (isToday) {
      const warm = blocks.some((b) => b.s < h);
      const lead = warm ? CONFIG.leadWarmHours : CONFIG.leadColdHours;
      if (h <= nowH) {
        slots.push({ ...slot, ok: false, reason: "past" });
        continue;
      }
      if (h - nowH < lead) {
        slots.push({
          ...slot,
          ok: false,
          reason: "lead",
          detail: warm
            ? `Bania jest już rozgrzana, ale potrzebujemy ${lead} h na przygotowanie.`
            : `Bania jest zimna — potrzebujemy ${lead} h na dojazd i rozpalenie pieca.`,
        });
        continue;
      }
    }

    if (high) {
      const prevEnd = Math.max(OPEN, ...blocks.filter((b) => b.e <= h).map((b) => b.e));
      const next = blocks.filter((b) => b.s >= blockEnd).map((b) => b.s);
      const nextStart = next.length ? Math.min(...next) : CLOSE;
      const before = h - prevEnd;
      const after = nextStart - blockEnd;
      const tail = CLOSE - end;
      // Prośba właściciela (12.2026): rezerwacja dosunięta do sąsiedniej (albo do otwarcia / zamknięcia) jest zawsze OK,
      // nawet jeśli z drugiej strony zostaje martwe okno — „lepiej stracić 1–2 h niż całą rezerwację”.
      const flush = before === 0 || (nextStart < CLOSE ? after === 0 : tail === 0);
      if (!flush && !sellable(before, true)) {
        slots.push({ ...slot, ok: false, reason: "gap-before", detail: `Przed rezerwacją zostałoby ${before} h, których nikt już nie zarezerwuje.` });
        continue;
      }
      // Przed kolejną rezerwacją: liczymy wolne po sprzątaniu.
      // Na koniec dnia: albo kończymy dokładnie o zamknięciu, albo zostaje sprzątanie + min. `minTailHours`
      // (np. 3 h: 17–20 ok, bo potem 21–00; 18–21 i 20–23 odpadają — ogon wieczoru by przepadł).
      const okAfter = flush || (nextStart < CLOSE ? sellable(after, true) : tail === 0 || tail >= BUF + CONFIG.minTailHours);
      if (!okAfter) {
        const lost = nextStart < CLOSE ? after : Math.max(0, tail - BUF);
        slots.push({
          ...slot,
          ok: false,
          reason: "gap-after",
          detail: nextStart < CLOSE || lost > 0 ? `Po rezerwacji i sprzątaniu zostałoby ${lost} h, których nikt już nie zarezerwuje.` : `Ostatnia godzina dnia przepadłaby — wieczorna rezerwacja powinna kończyć się o ${CLOSE % 24}:00.`,
        });
        continue;
      }
      // Prośba właściciela: przy pustym / mało obłożonym dniu ostatnie 3 h zostają wolne (nie sprzedajemy ich jako pierwszych).
      // Zatrzymany wieczór działa jak kolejna rezerwacja o 21:00 — przed nim też nie zostawiamy martwych okien.
      if (o.keepEvening && load <= CONFIG.keepEvening.maxLoad && (end > eveningFrom || !sellable(eveningFrom - blockEnd, true))) {
        slots.push({ ...slot, ok: false, reason: "evening", detail: `Dzień jest jeszcze pusty — wieczór (ostatnie ${CONFIG.keepEvening.hours} h) otwieramy, gdy pojawią się inne rezerwacje.` });
        continue;
      }
    }
    slots.push(slot);
  }

  // Jeśli reguła „wieczoru” zabrałaby wszystkie opcje — nie stosujemy jej.
  if (!slots.some((s) => s.ok) && slots.some((s) => s.reason === "evening")) {
    return slots.map((s) => (s.reason === "evening" ? { start: s.start, end: s.end, ok: true } : s));
  }
  return slots;
}

// Ile różnych godzin startu jest wolnych w danym dniu przy dowolnej długości (2–8 h).
// Dzień, w którym wolne jest tylko okno na 4 h, nie może być oznaczony jako „brak”.
export const BOOKABLE_HOURS = [2, 3, 4, 5, 6, 8];
export function dayFreeStarts(o: Omit<SlotOptions, "duration">) {
  const starts = new Set<number>();
  for (const duration of BOOKABLE_HOURS) for (const s of daySlots({ ...o, duration })) if (s.ok) starts.add(s.start);
  return starts.size;
}

// Horyzont rezerwacji ustawia właściciel w panelu (domyślnie 6 miesięcy).
export function dayOpen(date: string, now: Date, maxDays: number = CONFIG.maxDaysAhead) {
  const diff = Math.round((fromKey(date).getTime() - fromKey(todayKey(now)).getTime()) / 86400000);
  return diff >= 0 && diff <= maxDays;
}

export type Alternatives = {
  longer: { duration: number; starts: number[] }[]; // np. wolne tylko 20–24: na 2–3 h nie sprzedamy, na 4 h — tak
  shorter: { duration: number; starts: number[] }[];
  otherDays: { date: string; starts: number[] }[];
};

export function findAlternatives(o: SlotOptions, bookingsFor: (date: string) => Booking[], maxDays?: number): Alternatives {
  // Najbliższa dłuższa opcja tego samego dnia — gość od razu widzi, co jest wolne.
  const longer: Alternatives["longer"] = [];
  for (const d of [3, 4, 5, 6, 8].filter((x) => x > o.duration)) {
    const starts = daySlots({ ...o, duration: d }).filter((s) => s.ok).map((s) => s.start);
    if (starts.length) {
      longer.push({ duration: d, starts });
      break;
    }
  }
  const shorter: Alternatives["shorter"] = [];
  for (let d = o.duration - 1; d >= MIN && shorter.length < 2; d--) {
    const starts = daySlots({ ...o, duration: d }).filter((s) => s.ok).map((s) => s.start);
    if (starts.length) shorter.push({ duration: d, starts });
  }
  const otherDays: Alternatives["otherDays"] = [];
  for (let i = 1; i <= 21 && otherDays.length < 4; i++) {
    const date = addDays(o.date, i);
    if (!dayOpen(date, o.now, maxDays)) break;
    const starts = daySlots({ ...o, date, bookings: bookingsFor(date) }).filter((s) => s.ok).map((s) => s.start);
    if (starts.length) otherDays.push({ date, starts });
  }
  return { longer, shorter, otherDays };
}

export const REASON_LABEL: Record<SlotReason, string> = {
  busy: "Zajęte",
  "gap-before": "Zostawia martwe okno przed",
  "gap-after": "Zostawia martwe okno po",
  evening: "Wieczór zarezerwowany",
  lead: "Za mało czasu na rozpalenie",
  past: "Już minęło",
};
