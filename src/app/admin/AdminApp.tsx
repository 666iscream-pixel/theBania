"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ADDONS, CONFIG, PARMISTRZ_PRICE } from "@/lib/config";
import { activePromo, fillTemplate, isBlacklisted, NOTIFY_EVENTS, TEMPLATE_VARS, unknownVars, type AdminSettings, type NotifyEvent } from "@/lib/admin";
import { addDays, DAYS_SHORT, fmtDate, fmtDateShort, fmtHour, fromKey, isWeekendRate, monthName, todayKey, toKey } from "@/lib/dates";
import { extrasList, extrasLong, extrasShort, newBookingId, type Booking } from "@/lib/bookings";
import { PHOTOS, photoUrl } from "@/lib/gallery";
import { delMedia, isStored, putMedia, videoPoster } from "@/lib/media";
import { asset } from "@/lib/asset";
import { dueOnSite, zl } from "@/lib/pricing";
import { daySlots } from "@/lib/slots";
import { useDemo } from "@/lib/store";
import { Logo } from "@/components/Logo";
import { HOME_FIELDS, homeDefault } from "@/lib/homeTexts";
import { PRACA_FIELDS, readFaq, richDefault, richId, SITE_KEYS, type FaqItem } from "@/lib/rich";
import { PRACA_T } from "@/views/Praca";
import { RichEditor } from "@/components/RichEditor";
import { LANGS, lp, type Lang } from "@/lib/i18n";

type Role = "super" | "manager";
type View = "calendar" | "export" | "prices" | "services" | "promos" | "blacklist" | "notify" | "templates" | "gallery" | "content" | "settings" | "users";
type CalMode = "day" | "week" | "month";

const MENU: { id: View; label: string; super?: boolean }[] = [
  { id: "calendar", label: "Kalendarz" },
  { id: "export", label: "Raport i Excel" },
  { id: "prices", label: "Ceny i święta", super: true },
  { id: "services", label: "Usługi i dodatki", super: true },
  { id: "promos", label: "Bony podarunkowe", super: true },
  { id: "blacklist", label: "Czarna lista", super: true },
  { id: "notify", label: "Powiadomienia SMS", super: true },
  { id: "templates", label: "Szablony SMS i e-mail", super: true },
  { id: "gallery", label: "Galeria", super: true },
  { id: "content", label: "Treści strony", super: true },
  { id: "settings", label: "Rezerwacje i płatności", super: true },
  { id: "users", label: "Użytkownicy i role", super: true },
];

// Statusy: tymczasowa (czeka na zadatek) → potwierdzona po wpłacie. Źródło (☎ / 🌐) pokazujemy ikoną.
type Status = "confirmed" | "pending" | "blocked";
const STATUS: Record<Status, { label: string; cls: string }> = {
  pending: { label: "Tymczasowa — czeka na zadatek", cls: "bg-amber-400 text-ink" },
  confirmed: { label: "Potwierdzona — zadatek opłacony", cls: "bg-moss text-cream" },
  blocked: { label: "Blokada techniczna", cls: "bg-neutral-400 text-ink" },
};

function statusOf(b: Booking): Status {
  if (b.status === "blocked") return "blocked";
  return b.status === "pending" ? "pending" : "confirmed";
}

const HOUR_PX = 44;

// Konflikt: rezerwacje nakładają się albo jedna wchodzi na sprzątanie po drugiej.
// Online to się nie zdarzy (strona nie pokaże zajętej godziny) — tylko przy ręcznym wpisie lub przeniesieniu.
type Span = { start: number; end: number };
function clash(a: Span, b: Span) {
  return a.start < b.end + CONFIG.bufferHours && b.start < a.end + CONFIG.bufferHours;
}

// Rezerwacje w konflikcie stają obok siebie (kolumny), żeby żadna nie zasłaniała drugiej.
function layoutDay(list: Booking[]) {
  const bad = new Set<string>();
  list.forEach((a, i) => list.slice(i + 1).forEach((b) => {
    if (clash(a, b)) { bad.add(a.id); bad.add(b.id); }
  }));
  const ends: number[] = [];
  const lane = new Map<string, number>();
  for (const b of list.filter((x) => bad.has(x.id)).sort((x, y) => x.start - y.start)) {
    let i = ends.findIndex((e) => e + CONFIG.bufferHours <= b.start);
    if (i < 0) i = ends.push(0) - 1;
    ends[i] = b.end;
    lane.set(b.id, i);
  }
  return { bad, lane, lanes: Math.max(1, ends.length) };
}

export function AdminApp() {
  const { ready, admin } = useDemo();
  const [role, setRole] = useState<Role | null>(null);
  if (!ready) return <div className="py-32 text-center text-muted">Ładowanie…</div>;
  if (!role) return <Login onOk={setRole} managerPin={admin.managerPin} ownerPin={admin.pin} />;
  return <AdminInner initialRole={role} onLogout={() => setRole(null)} />;
}

// Wejście do panelu: PIN menedżera otwiera kalendarz, PIN właściciela (jeśli inny) — od razu pełny dostęp.
function Login({ managerPin, ownerPin, onOk }: { managerPin: string; ownerPin: string; onOk: (r: Role) => void }) {
  const [v, setV] = useState("");
  const [err, setErr] = useState(false);
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f6efe7] p-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (v === managerPin) onOk("manager");
          else if (v === ownerPin) onOk("super");
          else setErr(true);
        }}
        className="w-full max-w-xs rounded-[1.75rem] bg-paper p-7 text-center shadow-xl ring-1 ring-line"
      >
        <div className="flex justify-center"><Logo size={72} /></div>
        <h1 className="mt-3 font-display text-2xl">Panel The Bania</h1>
        <p className="mt-1 text-sm text-muted">Wpisz PIN, aby wejść</p>
        <input
          autoFocus
          type="password"
          inputMode="numeric"
          value={v}
          onChange={(e) => { setV(e.target.value); setErr(false); }}
          className="mt-4 w-full rounded-xl border border-line bg-cream px-3 py-3 text-center font-mono text-2xl tracking-[0.5em]"
        />
        {err && <p className="mt-2 text-sm text-ember">Nieprawidłowy PIN</p>}
        <button className="mt-4 w-full rounded-full bg-ink py-3 font-bold text-peach">Wejdź</button>
      </form>
    </div>
  );
}

function AdminInner({ initialRole, onLogout }: { initialRole: Role; onLogout: () => void }) {
  const { now, admin } = useDemo();
  const [role, setRole] = useState<Role>(initialRole);
  const [pinAsk, setPinAsk] = useState(false);
  const [view, setView] = useState<View>("calendar");
  const [mode, setMode] = useState<CalMode>("week");
  const [cursor, setCursor] = useState(() => todayKey(now));
  const [selected, setSelected] = useState<Booking | null>(null);
  const [adding, setAdding] = useState<{ date: string; start: number } | null>(null);

  const menu = MENU.filter((m) => role === "super" || !m.super);
  const current = menu.some((m) => m.id === view) ? view : "calendar";

  function switchRole(r: Role) {
    if (r === "super" && role !== "super") setPinAsk(true);
    else setRole(r);
  }

  return (
    <div className="flex min-h-screen bg-[#f6efe7] text-ink">
      <aside className="sticky top-0 hidden h-screen print:hidden w-64 shrink-0 flex-col overflow-y-auto border-r border-line bg-paper p-5 md:flex">
        <div className="flex items-center gap-3">
          <Logo size={48} />
          <div>
            <div className="font-semibold">Panel</div>
            <div className="text-xs text-muted">The Bania</div>
          </div>
        </div>
        <div className="mt-5">
          <div className="mb-1.5 text-xs uppercase tracking-wider text-muted">Zalogowany jako</div>
          <RoleSwitch role={role} onChange={switchRole} />
        </div>
        <nav className="mt-6 space-y-1 border-t border-line pt-5 text-sm">
          {menu.map((m) => (
            <button
              key={m.id}
              onClick={() => setView(m.id)}
              className={`block w-full rounded-lg px-3 py-2 text-left ${current === m.id ? "bg-ink text-cream" : "hover:bg-peach/60"}`}
            >
              {m.label}
            </button>
          ))}
          {role === "manager" && <p className="px-3 pt-3 text-xs text-muted">🔒 Ustawienia, ceny i kody dostępne po wpisaniu PIN-u właściciela.</p>}
        </nav>
        <div className="mt-auto space-y-2 pt-8">
          <button onClick={onLogout} className="block text-xs font-semibold text-muted hover:text-ink">Wyloguj</button>
          <Link href="/" className="block text-xs text-muted underline">← Strona główna</Link>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-8">
        <div className="mb-4 flex items-center gap-2 md:hidden print:hidden">
          <select value={current} onChange={(e) => setView(e.target.value as View)} className="flex-1 rounded-lg border border-line bg-paper px-3 py-2">
            {menu.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
          </select>
          <RoleSwitch role={role} onChange={switchRole} />
        </div>

        {current === "calendar" && (
          <CalendarView mode={mode} setMode={setMode} cursor={cursor} setCursor={setCursor} onSelect={setSelected} onAdd={(date, start) => setAdding({ date, start })} />
        )}
        {current === "export" && <ExportView from={cursor} />}
        {current === "prices" && <PricesView />}
        {current === "services" && <ServicesView />}
        {current === "promos" && <PromosView />}
        {current === "blacklist" && <BlacklistView />}
        {current === "notify" && <NotifyView />}
        {current === "templates" && <TemplatesView />}
        {current === "gallery" && <GalleryView />}
        {current === "content" && <ContentView />}
        {current === "settings" && <SettingsView />}
        {current === "users" && <UsersView />}
      </main>

      {selected && <BookingDrawer booking={selected} canBan={role === "super"} onClose={() => setSelected(null)} />}
      {adding && <AddModal initial={adding} onClose={() => setAdding(null)} />}
      {pinAsk && (
        <PinModal
          pin={admin.pin}
          onClose={() => setPinAsk(false)}
          onOk={() => {
            setRole("super");
            setPinAsk(false);
          }}
        />
      )}
    </div>
  );
}

function RoleSwitch({ role, onChange }: { role: Role; onChange: (r: Role) => void }) {
  return (
    <div className="grid grid-cols-2 gap-1 rounded-xl bg-cream p-1 text-xs font-semibold">
      <button onClick={() => onChange("manager")} className={`rounded-lg px-2 py-2 ${role === "manager" ? "bg-ink text-cream" : ""}`}>Menedżer</button>
      <button onClick={() => onChange("super")} className={`rounded-lg px-2 py-2 ${role === "super" ? "bg-ink text-cream" : ""}`}>Właściciel</button>
    </div>
  );
}

/* ───────────────────────── KALENDARZ ───────────────────────── */

function CalendarView({
  mode,
  setMode,
  cursor,
  setCursor,
  onSelect,
  onAdd,
}: {
  mode: CalMode;
  setMode: (m: CalMode) => void;
  cursor: string;
  setCursor: (d: string) => void;
  onSelect: (b: Booking) => void;
  onAdd: (date: string, start: number) => void;
}) {
  const { bookingsFor, now } = useDemo();
  const today = todayKey(now);
  const weekStart = addDays(cursor, -((fromKey(cursor).getDay() + 6) % 7));

  function shift(dir: 1 | -1) {
    if (mode === "day") setCursor(addDays(cursor, dir));
    else if (mode === "week") setCursor(addDays(cursor, 7 * dir));
    else {
      const d = fromKey(cursor);
      setCursor(toKey(new Date(d.getFullYear(), d.getMonth() + dir, 1)));
    }
  }

  const days = mode === "day" ? [cursor] : Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const title =
    mode === "day" ? fmtDate(cursor) : mode === "week" ? `${fmtDateShort(days[0])} – ${fmtDateShort(days[6])}` : monthName(fromKey(cursor).getFullYear(), fromKey(cursor).getMonth());
  const pending = days.flatMap((d) => bookingsFor(d)).filter((b) => b.status === "pending").length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-4xl">Kalendarz</h1>
          <p className="text-sm text-muted first-letter:uppercase">
            {title}
            {mode !== "month" && pending > 0 && <span className="ml-2 rounded-full bg-amber-400 px-2 py-0.5 text-xs font-semibold text-ink">{pending} czeka na zadatek</span>}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-paper p-1 text-sm font-semibold ring-1 ring-line">
            {(["day", "week", "month"] as const).map((m) => (
              <button key={m} onClick={() => setMode(m)} className={`rounded-lg px-3 py-1.5 ${mode === m ? "bg-ink text-cream" : ""}`}>
                {m === "day" ? "Dzień" : m === "week" ? "Tydzień" : "Miesiąc"}
              </button>
            ))}
          </div>
          <button onClick={() => shift(-1)} className="rounded-lg bg-paper px-3 py-2 ring-1 ring-line" aria-label="Wstecz">←</button>
          <button onClick={() => setCursor(today)} className="rounded-lg bg-paper px-3 py-2 text-sm ring-1 ring-line">Dziś</button>
          <button onClick={() => shift(1)} className="rounded-lg bg-paper px-3 py-2 ring-1 ring-line" aria-label="Dalej">→</button>
          <button onClick={() => onAdd(mode === "day" ? cursor : today, 18)} className="rounded-lg bg-ember px-4 py-2 text-sm font-semibold text-white">+ Rezerwacja ręczna</button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
        {Object.values(STATUS).map((s) => (
          <span key={s.label} className="flex items-center gap-1.5"><span className={`h-3 w-3 rounded ${s.cls}`} />{s.label}</span>
        ))}
        <span className="flex items-center gap-1.5"><span className="hatch h-3 w-3 rounded ring-1 ring-line" />Sprzątanie</span>
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded ring-2 ring-ember" />Konflikt — rezerwacje nakładają się</span>
        <span className="text-muted">✍ ręczna · 🌐 online</span>
      </div>

      {mode === "month" ? (
        <MonthGrid cursor={cursor} today={today} onPickDay={(d) => { setCursor(d); setMode("day"); }} />
      ) : (
        <TimeGrid days={days} today={today} onSelect={onSelect} onAdd={onAdd} />
      )}
      {mode !== "month" && <p className="mt-2 text-xs text-muted">Kliknij puste pole, aby dodać rezerwację lub blokadę.</p>}
    </div>
  );
}

function TimeGrid({ days, today, onSelect, onAdd }: { days: string[]; today: string; onSelect: (b: Booking) => void; onAdd: (date: string, start: number) => void }) {
  const { bookingsFor, admin } = useDemo();
  const hours = Array.from({ length: CONFIG.closeHour - CONFIG.openHour }, (_, i) => CONFIG.openHour + i);
  const single = days.length === 1;

  return (
    <div className="mt-4 overflow-x-auto rounded-2xl bg-paper ring-1 ring-line">
      <div className={`grid ${single ? "" : "min-w-[860px]"}`} style={{ gridTemplateColumns: `56px repeat(${days.length}, 1fr)` }}>
        <div />
        {days.map((d) => (
          <div key={d} className={`border-b border-l border-line px-2 py-2 text-center text-sm ${d === today ? "bg-peach/70" : ""}`}>
            <div className="font-semibold">{DAYS_SHORT[(fromKey(d).getDay() + 6) % 7]} {Number(d.slice(8))}</div>
            <div className="text-[10px] text-muted">{isWeekendRate(d, admin.holidays) ? `${admin.weekend} zł/h` : `${admin.weekday} zł/h`}</div>
          </div>
        ))}
        <div>
          {hours.map((h) => (
            <div key={h} className="pr-2 text-right text-[10px] text-muted" style={{ height: HOUR_PX }}>{h}:00</div>
          ))}
        </div>
        {days.map((d) => (
          <div key={d} className="relative border-l border-line" style={{ height: HOUR_PX * hours.length }}>
            {hours.map((h) => (
              <button key={h} onClick={() => onAdd(d, h)} className="block w-full border-t border-line/70 hover:bg-peach/40" style={{ height: HOUR_PX }} aria-label={`Dodaj ${d} ${h}:00`} />
            ))}
            {(() => {
              const list = bookingsFor(d);
              const lay = layoutDay(list);
              return list.map((b) => {
              const st = statusOf(b);
              const bad = lay.bad.has(b.id);
              const pos = bad
                ? { left: `calc(${(100 / lay.lanes) * (lay.lane.get(b.id) || 0)}% + 2px)`, width: `calc(${100 / lay.lanes}% - 4px)` }
                : { left: 4, right: 4 };
              return (
                <div key={b.id}>
                  <button
                    onClick={() => onSelect(b)}
                    title={b.status === "blocked" ? b.name : `${fmtHour(b.start)}–${fmtHour(b.end)} · ${b.guests} os.
${extrasShort(b) || "bez dodatków"}
${b.name}`}
                    className={`absolute flex flex-col items-start justify-start overflow-hidden rounded-lg p-1.5 text-left text-[11px] leading-tight shadow-sm ${STATUS[st].cls} ${
                      bad
                        ? "h-[var(--h)] w-[var(--w)] ring-[3px] ring-ember hover:z-30 hover:h-auto hover:min-h-[var(--h)] hover:w-48 hover:shadow-2xl focus-visible:z-30 focus-visible:h-auto focus-visible:w-48"
                        : ""
                    }`}
                    // W konflikcie wysokość i szerokość idą przez zmienne CSS — po najechaniu blok się rozwija i widać wszystkie dodatki.
                    style={
                      bad
                        ? ({
                            left: pos.left,
                            // Późne rezerwacje (koniec dnia) rozwijają się w górę, żeby nie wyjść poza kalendarz.
                            ...(b.end >= CONFIG.closeHour - 1
                              ? { bottom: (CONFIG.closeHour - b.end) * HOUR_PX + 1 }
                              : { top: (b.start - CONFIG.openHour) * HOUR_PX + 1 }),
                            "--h": `${(b.end - b.start) * HOUR_PX - 2}px`,
                            "--w": pos.width,
                          } as unknown as React.CSSProperties)
                        : { ...pos, top: (b.start - CONFIG.openHour) * HOUR_PX + 1, height: (b.end - b.start) * HOUR_PX - 2 }
                    }
                  >
                    {bad ? (
                      // Wąski blok w konflikcie: najważniejsze w skrócie, całość po najechaniu i w karcie rezerwacji.
                      <>
                        <div className="whitespace-nowrap rounded bg-ember px-1 font-bold text-white">⚠ {b.start}–{b.end % 24 || 24}</div>
                        {b.status === "blocked" ? (
                          <div className="mt-0.5 text-[10px] leading-snug">{b.name}</div>
                        ) : (
                          <>
                            <div className="mt-0.5 text-[10px] leading-snug">
                              {b.guests} os. {b.source === "phone" ? "✍" : "🌐"}
                              {extrasList(b).length > 0 && ` · ${extrasList(b).join(", ")}`}
                            </div>
                            <div className="mt-0.5 w-full truncate text-[10px] opacity-75">{b.name}</div>
                          </>
                        )}
                      </>
                    ) : (
                    <>
                    <div className="font-semibold">
                      {fmtHour(b.start)}–{fmtHour(b.end)}
                      {b.status !== "blocked" && <span className="font-normal"> · {b.guests} os. {b.source === "phone" ? "✍" : "🌐"}</span>}
                    </div>
                    {b.status === "blocked" ? (
                      <div className="truncate">{b.name}</div>
                    ) : (
                      <>
                        {extrasList(b).length > 0 && (
                          <ul className="my-0.5 font-medium">
                            {extrasList(b).map((x) => <li key={x}>• {x}</li>)}
                          </ul>
                        )}
                        {single && <div>Na miejscu: {zl(dueOnSite(b, admin).amount)}{b.addons?.parmistrz ? " + parowanie" : ""}</div>}
                        <div className="truncate opacity-75">{b.name}</div>
                      </>
                    )}
                    </>
                    )}
                  </button>
                  {b.end < CONFIG.closeHour && (
                    <div className="hatch pointer-events-none absolute rounded" style={{ ...pos, top: (b.end - CONFIG.openHour) * HOUR_PX, height: HOUR_PX * CONFIG.bufferHours }} />
                  )}
                </div>
              );
              });
            })()}
          </div>
        ))}
      </div>
    </div>
  );
}

function MonthGrid({ cursor, today, onPickDay }: { cursor: string; today: string; onPickDay: (d: string) => void }) {
  const { bookingsFor, admin } = useDemo();
  const c = fromKey(cursor);
  const first = new Date(c.getFullYear(), c.getMonth(), 1);
  const lead = (first.getDay() + 6) % 7;
  const n = new Date(c.getFullYear(), c.getMonth() + 1, 0).getDate();
  const cells: (string | null)[] = [...Array(lead).fill(null), ...Array.from({ length: n }, (_, i) => toKey(new Date(c.getFullYear(), c.getMonth(), i + 1)))];

  return (
    <div className="mt-4 rounded-2xl bg-paper p-2 ring-1 ring-line">
      <div className="grid grid-cols-7 text-center text-xs font-semibold text-muted">
        {DAYS_SHORT.map((d) => <div key={d} className="py-2">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (!d) return <div key={`e${i}`} />;
          const bs = bookingsFor(d);
          return (
            <button
              key={d}
              onClick={() => onPickDay(d)}
              className={`min-h-24 rounded-lg p-1.5 text-left align-top ring-1 transition hover:ring-ink ${d === today ? "bg-peach/70 ring-ember" : "bg-cream ring-line"}`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold">{Number(d.slice(8))}</span>
                {isWeekendRate(d, admin.holidays) && <span className="text-[10px] text-muted">{admin.weekend} zł</span>}
              </div>
              <div className="mt-1 space-y-0.5">
                {bs.slice(0, 3).map((b) => (
                  <div key={b.id} className={`truncate rounded px-1 text-[10px] ${STATUS[statusOf(b)].cls}`}>
                    {fmtHour(b.start)} {b.name.split(" ")[0]}
                  </div>
                ))}
                {bs.length > 3 && <div className="text-[10px] text-muted">+{bs.length - 3}</div>}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function BookingDrawer({ booking, canBan, onClose }: { booking: Booking; canBan: boolean; onClose: () => void }) {
  const { updateBooking, removeBooking, bookingsFor, now, settings, admin, setAdmin } = useDemo();
  const [b, setB] = useState(booking);
  const [msg, setMsg] = useState("");
  const [moving, setMoving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [ed, setEd] = useState({ name: booking.name, phone: booking.phone, guests: booking.guests, hours: booking.end - booking.start, tub: booking.tubHours, addons: { ...(booking.addons || {}) } });
  const [mv, setMv] = useState({ date: booking.date, start: booking.start });
  const banned = b.phone ? isBlacklisted(admin, b.phone, "") : false;
  const st = statusOf(b);

  function patch(p: Partial<Booking>, note: string) {
    updateBooking(b.id, p, b);
    setB({ ...b, ...p });
    setMsg(note);
  }

  const dur = b.end - b.start;
  const conflicts = bookingsFor(b.date).filter((x) => x.id !== b.id && clash(x, b));
  const moveCheck = useMemo(() => {
    const others = bookingsFor(mv.date).filter((x) => x.id !== b.id);
    return daySlots({ date: mv.date, duration: dur, bookings: others, now, season: settings.season, keepEvening: false }).find((s) => s.start === mv.start);
  }, [mv, b.id, dur, bookingsFor, now, settings.season]);
  const moveBusy = !moveCheck || moveCheck.reason === "busy";

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-ink/30" onClick={onClose}>
      <div className="h-full w-full max-w-md overflow-y-auto bg-paper p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <div>
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS[st].cls}`}>{STATUS[st].label}</span>
            {banned && <span className="ml-2 rounded-full bg-ember px-2.5 py-1 text-xs font-semibold text-white">Czarna lista</span>}
            <h2 className="mt-3 font-display text-3xl">{b.name}</h2>
            <p className="text-muted first-letter:uppercase">{fmtDate(b.date)}, {fmtHour(b.start)}–{fmtHour(b.end)}</p>
          </div>
          <button onClick={onClose} className="text-2xl text-muted" aria-label="Zamknij">✕</button>
        </div>
        <dl className="mt-6 space-y-2 text-sm">
          <Item k="Telefon" v={b.phone || "—"} />
          <Item k="Źródło" v={b.source === "phone" ? "Ręczna" : "Strona www"} />
          <Item k="Goście" v={String(b.guests)} />
          <div className="flex justify-between gap-4 border-b border-line pb-2">
            <dt className="text-muted">Dodatki</dt>
            <dd className="text-right font-medium">{extrasList(b).length ? extrasList(b).map((x) => <div key={x}>• {x}</div>) : "—"}</dd>
          </div>
          {st !== "blocked" && (
            <>
              <Item k="Zadatek" v={b.status === "paid" ? "opłacony" : "nieopłacony"} />
              <Item k="Do zapłaty na miejscu" v={`${zl(dueOnSite(b, admin).amount)}${b.addons?.parmistrz ? " + parowanie" : ""}`} />
            </>
          )}
        </dl>
        {conflicts.length > 0 && (
          <div className="mt-5 rounded-xl bg-ember/10 p-3 text-sm text-ember ring-1 ring-ember/40">
            <b>⚠ Konflikt</b> — nakłada się na: {conflicts.map((x) => `${fmtHour(x.start)}–${fmtHour(x.end)} ${x.name}`).join(", ")}. Przenieś albo skróć jedną z rezerwacji.
          </div>
        )}
        {msg && <div className="mt-5 rounded-xl bg-moss/15 p-3 text-sm text-moss">{msg}</div>}

        {editing ? (
          <div className="mt-6 space-y-3 rounded-2xl bg-cream p-4 text-sm ring-1 ring-line">
            <div className="font-semibold">Edycja rezerwacji</div>
            <label className="block">Godzin (od {fmtHour(b.start)})
              <select value={ed.hours} onChange={(e) => setEd({ ...ed, hours: Number(e.target.value), tub: Math.min(ed.tub, Number(e.target.value)) })} className="mt-1 w-full rounded-lg border border-line bg-paper px-2 py-2">
                {Array.from({ length: CONFIG.closeHour - b.start }, (_, i) => i + 1).filter((h) => h >= CONFIG.minHours || h === dur).map((h) => (
                  <option key={h} value={h}>{h} h · {fmtHour(b.start)}–{fmtHour(b.start + h)}</option>
                ))}
              </select>
            </label>
            {bookingsFor(b.date).some((x) => x.id !== b.id && clash(x, { start: b.start, end: b.start + ed.hours })) && (
              <p className="rounded-lg bg-ember/10 p-2 text-ember">Po zmianie rezerwacja nałoży się na inną — możesz zapisać, w kalendarzu obie będą zaznaczone na czerwono.</p>
            )}
            {st !== "blocked" && (
              <>
                <label className="block">Imię i nazwisko
                  <input value={ed.name} onChange={(e) => setEd({ ...ed, name: e.target.value })} className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2" />
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="block">Telefon
                    <input value={ed.phone} onChange={(e) => setEd({ ...ed, phone: e.target.value })} className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2" />
                  </label>
                  <label className="block">Goście
                    <select value={ed.guests} onChange={(e) => setEd({ ...ed, guests: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-line bg-paper px-2 py-2">
                      {Array.from({ length: CONFIG.maxGuests }, (_, i) => i + 1).map((n) => <option key={n}>{n}</option>)}
                    </select>
                  </label>
                </div>
                <AddonFields hours={ed.hours} tub={ed.tub} addons={ed.addons} onChange={(tub, addons) => setEd({ ...ed, tub, addons })} />
              </>
            )}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  const addons = Object.fromEntries(Object.entries(ed.addons).filter(([, q]) => q > 0));
                  patch(
                    { name: ed.name.trim() || b.name, phone: ed.phone.trim(), guests: ed.guests, end: b.start + ed.hours, tubHours: ed.tub, addons, extras: extrasLong({ addons }) },
                    "Zmiany zapisane.",
                  );
                  setEditing(false);
                }}
                className="flex-1 rounded-xl bg-ink py-2.5 font-semibold text-cream"
              >
                Zapisz
              </button>
              <button onClick={() => setEditing(false)} className="rounded-xl px-4 py-2.5 ring-1 ring-line">Anuluj</button>
            </div>
            <p className="text-xs text-muted">Dzień i godzinę rozpoczęcia zmienisz przyciskiem „Przenieś termin”.</p>
          </div>
        ) : moving ? (
          <div className="mt-6 space-y-3 rounded-2xl bg-cream p-4 text-sm ring-1 ring-line">
            <div className="font-semibold">Przenieś na</div>
            <div className="grid grid-cols-2 gap-2">
              <input type="date" value={mv.date} onChange={(e) => setMv({ ...mv, date: e.target.value })} className="rounded-lg border border-line bg-paper px-2 py-2" />
              <select value={mv.start} onChange={(e) => setMv({ ...mv, start: Number(e.target.value) })} className="rounded-lg border border-line bg-paper px-2 py-2">
                {Array.from({ length: CONFIG.closeHour - CONFIG.openHour - dur + 1 }, (_, i) => CONFIG.openHour + i).map((h) => (
                  <option key={h} value={h}>{fmtHour(h)}–{fmtHour(h + dur)}</option>
                ))}
              </select>
            </div>
            {moveBusy ? <p className="text-ember">Ten termin koliduje z inną rezerwacją — możesz zapisać, w kalendarzu obie będą zaznaczone na czerwono.</p> : <p className="text-moss">Termin wolny.</p>}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  patch({ date: mv.date, start: mv.start, end: mv.start + dur }, `Przeniesiono na ${fmtDateShort(mv.date)}, ${fmtHour(mv.start)}. Gość dostanie SMS o zmianie.`);
                  setMoving(false);
                }}
                className="flex-1 rounded-xl bg-ink py-2.5 font-semibold text-cream disabled:opacity-30"
              >
                Zapisz
              </button>
              <button onClick={() => setMoving(false)} className="rounded-xl px-4 py-2.5 ring-1 ring-line">Wróć</button>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid gap-2 text-sm font-semibold">
            {b.status === "pending" && (
              <>
                <button onClick={() => setMsg(`SMS z linkiem do zadatku wysłany ponownie na ${b.phone}.`)} className="rounded-xl bg-ink py-3 text-cream">Wyślij ponownie link do zadatku</button>
                <button onClick={() => patch({ status: "paid" }, "Zadatek opłacony — rezerwacja jest teraz potwierdzona (zielona).")} className="rounded-xl bg-moss py-3 text-cream">Zadatek opłacony → potwierdź</button>
              </>
            )}
            {st !== "blocked" && <button onClick={() => setEditing(true)} className="rounded-xl bg-cream py-3 ring-1 ring-line">Edytuj dane i dodatki</button>}
            <button onClick={() => setMoving(true)} className="rounded-xl bg-cream py-3 ring-1 ring-line">Przenieś termin</button>
            {confirmCancel ? (
              <div className="rounded-xl bg-ember/10 p-3 ring-1 ring-ember/40">
                <p className="text-ember">Na pewno anulować rezerwację? Tego nie da się cofnąć.</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button onClick={() => { removeBooking(b.id); onClose(); }} className="rounded-lg bg-ember py-2.5 text-white">Tak, anuluj</button>
                  <button onClick={() => setConfirmCancel(false)} className="rounded-lg bg-paper py-2.5 ring-1 ring-line">Nie</button>
                </div>
              </div>
            ) : (
              <button onClick={() => setConfirmCancel(true)} className="rounded-xl py-3 text-ember ring-1 ring-ember/40">Anuluj rezerwację</button>
            )}
            {b.phone && canBan && !banned && (
              <button
                onClick={() => {
                  setAdmin({ blacklist: [...admin.blacklist, { value: b.phone, note: `${b.name}, ${fmtDateShort(b.date)}` }] });
                  setMsg("Gość dodany do czarnej listy — nie zarezerwuje już online.");
                }}
                className="rounded-xl py-3 text-muted ring-1 ring-line hover:text-ember"
              >
                Zablokuj gościa (czarna lista)
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function AddModal({ initial, onClose }: { initial: { date: string; start: number }; onClose: () => void }) {
  const { addBooking, bookingsFor, now, settings, admin } = useDemo();
  const [f, setF] = useState({
    date: initial.date,
    start: initial.start,
    hours: 3,
    name: "",
    phone: "",
    guests: 4,
    sms: true,
    kind: "booking" as "booking" | "block",
    status: "pending" as "pending" | "paid",
    tub: 0,
    addons: {} as Record<string, number>,
  });
  const [done, setDone] = useState("");

  const check = useMemo(() => {
    const slots = daySlots({ date: f.date, duration: f.hours, bookings: bookingsFor(f.date), now, season: settings.season, keepEvening: settings.keepEvening });
    return slots.find((s) => s.start === f.start);
  }, [f.date, f.hours, f.start, bookingsFor, now, settings.season, settings.keepEvening]);
  const busy = !check || check.reason === "busy";
  const banned = f.kind === "booking" && f.phone ? isBlacklisted(admin, f.phone, "") : false;

  function save(e: React.FormEvent) {
    e.preventDefault();
    const block = f.kind === "block";
    const addons = block ? {} : Object.fromEntries(Object.entries(f.addons).filter(([, q]) => q > 0));
    addBooking({
      id: newBookingId("tel", f.date, f.start),
      date: f.date,
      start: f.start,
      end: f.start + f.hours,
      status: block ? "blocked" : f.status,
      source: "phone",
      name: block ? "Blokada techniczna" : f.name,
      phone: f.phone,
      guests: f.guests,
      tubHours: block ? 0 : f.tub,
      addons,
      extras: extrasLong({ addons }),
      total: 0,
    });
    setDone(
      block
        ? "Termin zablokowany — nie będzie widoczny na stronie."
        : f.status === "paid"
          ? "Rezerwacja potwierdzona (zielona) — zadatek przyjęty."
          : f.sms
            ? `Rezerwacja tymczasowa (żółta). SMS z linkiem do zadatku ${admin.deposit} zł wysłany na ${f.phone}. Po wpłacie zmieni się na zieloną.`
            : "Rezerwacja tymczasowa (żółta). Gdy wpłynie zadatek, otwórz ją w kalendarzu i kliknij „Zadatek opłacony”.",
    );
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/40 p-4" onClick={onClose}>
      <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-paper p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-3xl">Nowy wpis</h2>
          <button type="button" onClick={onClose} className="text-2xl text-muted" aria-label="Zamknij">✕</button>
        </div>
        {done ? (
          <>
            <p className="mt-4 rounded-2xl bg-moss/15 p-4 text-sm text-moss">{done}</p>
            <button type="button" onClick={onClose} className="mt-4 w-full rounded-xl bg-ink py-3 font-semibold text-cream">Gotowe</button>
          </>
        ) : (
          <div className="mt-4 space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-cream p-1 font-semibold">
              <button type="button" onClick={() => setF({ ...f, kind: "booking" })} className={`rounded-lg py-2 ${f.kind === "booking" ? "bg-ink text-cream" : ""}`}>Rezerwacja</button>
              <button type="button" onClick={() => setF({ ...f, kind: "block" })} className={`rounded-lg py-2 ${f.kind === "block" ? "bg-ink text-cream" : ""}`}>Blokada techniczna</button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <label className="col-span-3 block sm:col-span-1">Dzień
                <input type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} className="mt-1 w-full rounded-lg border border-line bg-cream px-2 py-2" />
              </label>
              <label className="block">Od
                <select value={f.start} onChange={(e) => setF({ ...f, start: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-line bg-cream px-2 py-2">
                  {Array.from({ length: 11 }, (_, i) => 12 + i).map((h) => <option key={h} value={h}>{h}:00</option>)}
                </select>
              </label>
              <label className="block">Godzin
                <select value={f.hours} onChange={(e) => setF({ ...f, hours: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-line bg-cream px-2 py-2">
                  {[2, 3, 4, 5, 6, 8, 10, 12].filter((h) => f.start + h <= 24).map((h) => <option key={h} value={h}>{h}</option>)}
                </select>
              </label>
            </div>
            {busy ? (
              <p className="rounded-lg bg-ember/10 p-2 text-ember">Ten termin koliduje z inną rezerwacją lub sprzątaniem — możesz zapisać, w kalendarzu obie będą zaznaczone na czerwono.</p>
            ) : !check?.ok ? (
              <p className="rounded-lg bg-amber-100 p-2 text-amber-900">Uwaga: {check?.detail} Menedżer może mimo to dodać rezerwację.</p>
            ) : (
              <p className="rounded-lg bg-moss/10 p-2 text-moss">Termin wolny i zgodny z regułami.</p>
            )}
            {f.kind === "booking" && (
              <>
                <label className="block">Imię i nazwisko
                  <input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className="mt-1 w-full rounded-lg border border-line bg-cream px-3 py-2" />
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="block">Telefon
                    <input required value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} className="mt-1 w-full rounded-lg border border-line bg-cream px-3 py-2" />
                  </label>
                  <label className="block">Goście
                    <select value={f.guests} onChange={(e) => setF({ ...f, guests: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-line bg-cream px-2 py-2">
                      {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => <option key={n}>{n}</option>)}
                    </select>
                  </label>
                </div>
                {banned && <p className="rounded-lg bg-ember/10 p-2 font-semibold text-ember">Ten numer jest na czarnej liście.</p>}
                <AddonFields hours={f.hours} tub={f.tub} addons={f.addons} onChange={(tub, addons) => setF({ ...f, tub, addons })} />
                <div className="grid grid-cols-2 gap-1 rounded-xl bg-cream p-1 text-xs font-semibold">
                  <button type="button" onClick={() => setF({ ...f, status: "pending" })} className={`rounded-lg px-2 py-2 ${f.status === "pending" ? "bg-amber-400 text-ink" : ""}`}>Tymczasowa — czeka na zadatek</button>
                  <button type="button" onClick={() => setF({ ...f, status: "paid" })} className={`rounded-lg px-2 py-2 ${f.status === "paid" ? "bg-moss text-cream" : ""}`}>Potwierdzona — zadatek opłacony</button>
                </div>
                {f.status === "pending" && (
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={f.sms} onChange={(e) => setF({ ...f, sms: e.target.checked })} />
                    Wyślij gościowi SMS z linkiem do zadatku {admin.deposit} zł
                  </label>
                )}
              </>
            )}
            <button className="w-full rounded-xl bg-ember py-3 font-semibold text-white">Zapisz</button>
          </div>
        )}
      </form>
    </div>
  );
}

// Beczka i dodatki — w nowej rezerwacji ręcznej i w edycji istniejącej.
function AddonFields({ hours, tub, addons, onChange }: { hours: number; tub: number; addons: Record<string, number>; onChange: (tub: number, addons: Record<string, number>) => void }) {
  return (
    <div>
      <div className="font-medium">Dodatki</div>
      <div className="mt-1 grid grid-cols-2 gap-2">
        <label className="block text-xs text-muted">Gorąca beczka
          <select value={tub} onChange={(e) => onChange(Number(e.target.value), addons)} className="mt-1 w-full rounded-lg border border-line bg-paper px-2 py-1.5 text-sm text-ink">
            {[0, ...Array.from({ length: Math.max(0, hours - 1) }, (_, i) => i + 2)].map((h) => <option key={h} value={h}>{h ? `${h} h` : "bez beczki"}</option>)}
          </select>
        </label>
        {ADDONS.map((a) =>
          a.max === 1 ? (
            <label key={a.id} className="flex items-center gap-2 self-end py-1.5 text-sm">
              <input type="checkbox" checked={!!addons[a.id]} onChange={(e) => onChange(tub, { ...addons, [a.id]: e.target.checked ? 1 : 0 })} />
              {a.name}
            </label>
          ) : (
            <label key={a.id} className="block text-xs text-muted">{a.name}
              <input type="number" min={0} max={10} value={addons[a.id] || 0} onChange={(e) => onChange(tub, { ...addons, [a.id]: Math.max(0, Number(e.target.value)) })} className="mt-1 w-full rounded-lg border border-line bg-paper px-2 py-1.5 text-sm text-ink" />
            </label>
          ),
        )}
      </div>
    </div>
  );
}

/* ───────────────────────── USTAWIENIA ───────────────────────── */

function Page({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-4xl">{title}</h1>
      {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

function NumField({ label, value, onChange, suffix }: { label: string; value: number | null; onChange: (v: number | null) => void; suffix?: string }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <div className="mt-1 flex items-center rounded-xl border border-line bg-paper pr-3">
        <input
          type="number"
          min={0}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
          className="w-full rounded-xl bg-transparent px-3 py-2.5"
        />
        {suffix && <span className="shrink-0 text-muted">{suffix}</span>}
      </div>
    </label>
  );
}

function TextField({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2.5" />
    </label>
  );
}

function Saved() {
  return <p className="mt-4 text-xs text-moss">✓ Zmiany zapisują się automatycznie i od razu działają na stronie.</p>;
}

function PricesView() {
  const { admin, setAdmin } = useDemo();
  const [newDay, setNewDay] = useState("");
  return (
    <Page title="Ceny i święta" sub="Taryfy bazowe za cały obiekt do 6 osób. Od 3. godziny −50%.">
      <div className="grid gap-4 sm:grid-cols-3">
        <NumField label="Bania Pn–Czw" value={admin.weekday} suffix="zł/h" onChange={(v) => setAdmin({ weekday: v ?? 0 })} />
        <NumField label="Bania Pt–Nd i święta" value={admin.weekend} suffix="zł/h" onChange={(v) => setAdmin({ weekend: v ?? 0 })} />
        <NumField label="Gorąca beczka" value={admin.tubPerHour} suffix="zł/h" onChange={(v) => setAdmin({ tubPerHour: v ?? 0 })} />
      </div>
      <Saved />

      <h2 className="mt-10 font-display text-2xl">Święta i dni specjalne</h2>
      <p className="mt-1 text-sm text-muted">W te dni automatycznie obowiązuje taryfa weekendowa, niezależnie od dnia tygodnia.</p>
      <div className="mt-4 flex gap-2">
        <input type="date" value={newDay} onChange={(e) => setNewDay(e.target.value)} className="rounded-xl border border-line bg-paper px-3 py-2" />
        <button
          disabled={!newDay || admin.holidays.includes(newDay)}
          onClick={() => {
            setAdmin({ holidays: [...admin.holidays, newDay].sort() });
            setNewDay("");
          }}
          className="rounded-xl bg-ink px-4 font-semibold text-cream disabled:opacity-30"
        >
          + Dodaj dzień
        </button>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {admin.holidays.map((d) => (
          <span key={d} className="flex items-center gap-2 rounded-full bg-paper py-1 pl-3 pr-1 text-sm ring-1 ring-line">
            {fmtDateShort(d)} {d.slice(0, 4)}
            <button onClick={() => setAdmin({ holidays: admin.holidays.filter((x) => x !== d) })} className="h-6 w-6 rounded-full text-muted hover:bg-peach" aria-label={`Usuń ${d}`}>×</button>
          </span>
        ))}
      </div>
    </Page>
  );
}

function ServicesView() {
  const { admin, setAdmin } = useDemo();
  const on = (id: string) => !admin.addonsOff.includes(id);
  const toggle = (id: string) => setAdmin({ addonsOff: on(id) ? [...admin.addonsOff, id] : admin.addonsOff.filter((x) => x !== id) });
  return (
    <Page title="Usługi i dodatki" sub="Wyłączona usługa jest na stronie oznaczona jako „chwilowo niedostępna” i nie da się jej wybrać. Wcześniejsze rezerwacje się nie zmieniają.">
      <div className="divide-y divide-line rounded-2xl bg-paper ring-1 ring-line">
        <div className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div className={on("tub") ? "" : "opacity-60"}>
            <div className="font-semibold">Gorąca beczka</div>
            <div className="text-xs text-muted">Minimum 2 h · cena w „Ceny i święta”</div>
          </div>
          <Toggle on={on("tub")} onChange={() => toggle("tub")} />
        </div>
        {ADDONS.map((a) => (
          <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div className={`min-w-48 flex-1 ${on(a.id) ? "" : "opacity-60"}`}>
              <div className="font-semibold">{a.name}</div>
              <div className="text-xs text-muted">
                {a.id === "parmistrz"
                  ? `Wymaga min. 2 witek dębowych · płatne na miejscu: ${PARMISTRZ_PRICE.first} zł / os., kolejne wejście ${PARMISTRZ_PRICE.next} zł`
                  : a.max === 1 ? "Maks. 1 na rezerwację" : `Za ${a.unit}`}
              </div>
            </div>
            {a.id !== "parmistrz" && (
              <div className="w-32">
                <NumField
                  label=""
                  value={a.id in admin.addonPrices ? admin.addonPrices[a.id] : a.price}
                  suffix="zł"
                  onChange={(v) => setAdmin({ addonPrices: { ...admin.addonPrices, [a.id]: v } })}
                />
              </div>
            )}
            <Toggle on={on(a.id)} onChange={() => toggle(a.id)} />
          </div>
        ))}
      </div>
      {!on("witki-dab") && on("parmistrz") && <p className="mt-3 text-sm text-ember">Witki dębowe są wyłączone — ceremonii z parmistrzem też nie da się teraz wybrać.</p>}
      <Saved />
    </Page>
  );
}

// Przełącznik jak w telefonie: zielony = gość może wybrać, szary = wstrzymane.
function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <button role="switch" aria-checked={on} onClick={onChange} className="flex w-48 items-center gap-3 text-left">
      <span className={`relative h-7 w-12 shrink-0 rounded-full transition ${on ? "bg-moss" : "bg-neutral-300"}`}>
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-6" : "left-1"}`} />
      </span>
      <span className="leading-tight">
        <span className={`block text-sm font-semibold ${on ? "text-moss" : "text-ember"}`}>{on ? "Włączona" : "Wyłączona"}</span>
        <span className="block text-[11px] text-muted">{on ? "goście mogą wybrać" : "niedostępna na stronie"}</span>
      </span>
    </button>
  );
}

function PromosView() {
  const { admin, setAdmin } = useDemo();
  const [percent, setPercent] = useState(100);
  const [fresh, setFresh] = useState("");
  const [copied, setCopied] = useState(false);
  const active = admin.promos.filter((p) => activePromo(admin, p.code));

  // Kod losujemy sami (bez literówek i powtórek). Nowy idzie na górę listy, w ramce do skopiowania.
  function generate() {
    let code = "";
    do code = `BON-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    while (admin.promos.some((p) => p.code === code));
    setAdmin({ promos: [{ code, percent, label: percent === 100 ? "Bon podarunkowy — cała rezerwacja gratis" : `Bon podarunkowy — −${percent}% na całą rezerwację` }, ...admin.promos] });
    setFresh(code);
    setCopied(false);
  }

  return (
    <Page title="Bony podarunkowe" sub="Każdy bon działa jeden raz. Po udanej rezerwacji znika z listy aktywnych.">
      <div className="flex flex-wrap items-end gap-2 rounded-2xl bg-paper p-4 ring-1 ring-line">
        <label className="block text-sm font-medium">
          Zniżka
          <select value={percent} onChange={(e) => setPercent(Number(e.target.value))} className="mt-1 block rounded-xl border border-line bg-paper px-3 py-2.5">
            {[5, 10, 15, 20, 25, 30, 50, 100].map((p) => <option key={p} value={p}>{p === 100 ? "100% — cała rezerwacja gratis" : `${p}%`}</option>)}
          </select>
        </label>
        <button onClick={generate} className="rounded-xl bg-ink px-4 py-2.5 font-semibold text-cream">Wygeneruj bon podarunkowy</button>
        <p className="w-full text-xs text-muted">Wybierz zniżkę i wygeneruj kod — np. na prezent, konkurs albo przeprosiny. Gość wpisuje go przy rezerwacji online. Potrzebujesz kilku? Wygeneruj kilka.</p>
      </div>
      {fresh && (
        <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl bg-moss/15 p-4 text-sm text-moss">
          <span>Nowy kod:</span>
          <span className="font-mono text-lg font-bold text-ink">{fresh}</span>
          <button
            onClick={() => { navigator.clipboard?.writeText(fresh); setCopied(true); }}
            className="rounded-lg bg-paper px-3 py-1.5 font-semibold text-ink ring-1 ring-line"
          >
            {copied ? "✓ Skopiowano" : "Kopiuj"}
          </button>
          <span className="text-muted">Przekaż go gościowi — wpisze go w rezerwacji online.</span>
        </div>
      )}

      <h2 className="mt-8 font-display text-2xl">Aktywne ({active.length})</h2>
      <div className="mt-3 divide-y divide-line rounded-2xl bg-paper ring-1 ring-line">
        {active.length === 0 && <p className="p-4 text-sm text-muted">Brak aktywnych kodów.</p>}
        {active.map((p) => (
          <div key={p.code} className="flex items-center justify-between p-4">
            <div>
              <div className={`font-mono font-semibold ${p.code === fresh ? "text-moss" : ""}`}>{p.code}</div>
              <div className="text-sm text-muted">{p.label}</div>
            </div>
            <button onClick={() => setAdmin({ promos: admin.promos.filter((x) => x.code !== p.code) })} className="text-sm text-muted hover:text-ember">Usuń</button>
          </div>
        ))}
      </div>

      {admin.usedPromos.length > 0 && (
        <>
          <h2 className="mt-8 font-display text-2xl">Wykorzystane</h2>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            {admin.usedPromos.map((u) => <li key={u.code + u.date}><span className="font-mono">{u.code}</span> — {fmtDateShort(u.date)}</li>)}
          </ul>
        </>
      )}
    </Page>
  );
}

function BlacklistView() {
  const { admin, setAdmin } = useDemo();
  const [value, setValue] = useState("");
  const [note, setNote] = useState("");
  return (
    <Page title="Czarna lista" sub="Gość z tej listy nie dokończy rezerwacji online — zobaczy tylko krótki komunikat, że się nie udało, bez podania powodu. Sprawdzamy numer telefonu, a jeśli gość go poda — także e-mail.">
      <div className="grid gap-2 rounded-2xl bg-paper p-4 ring-1 ring-line sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <TextField label="Telefon lub e-mail" value={value} onChange={setValue} placeholder="+48 600 000 000" />
        <TextField label="Notatka (widzi tylko obsługa)" value={note} onChange={setNote} placeholder="np. zniszczenia 12.10" />
        <button
          disabled={!value.trim()}
          onClick={() => {
            setAdmin({ blacklist: [...admin.blacklist, { value: value.trim(), note: note.trim() }] });
            setValue("");
            setNote("");
          }}
          className="rounded-xl bg-ink px-4 py-2.5 font-semibold text-cream disabled:opacity-30"
        >
          Zablokuj
        </button>
      </div>
      <div className="mt-4 divide-y divide-line rounded-2xl bg-paper ring-1 ring-line">
        {admin.blacklist.length === 0 && <p className="p-4 text-sm text-muted">Lista jest pusta.</p>}
        {admin.blacklist.map((b) => (
          <div key={b.value} className="flex items-center justify-between gap-4 p-4">
            <div>
              <div className="font-semibold">{b.value}</div>
              {b.note && <div className="text-sm text-muted">{b.note}</div>}
            </div>
            <button onClick={() => setAdmin({ blacklist: admin.blacklist.filter((x) => x.value !== b.value) })} className="text-sm font-semibold text-moss hover:underline">Odblokuj</button>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted">Gościa można też zablokować jednym kliknięciem z karty rezerwacji w kalendarzu.</p>
    </Page>
  );
}

function TemplatesView() {
  const { admin, setAdmin } = useDemo();
  const rows: { key: keyof AdminSettings["templates"]; label: string }[] = [
    { key: "confirm", label: "Potwierdzenie rezerwacji (SMS + e-mail)" },
    { key: "depositLink", label: "Link do zadatku — rezerwacja ręczna" },
    { key: "reminder", label: "Przypomnienie 24 h przed wizytą" },
  ];
  return (
    <Page title="Szablony SMS i e-mail" sub="Słowa w {nawiasach} system wstawia sam z danych rezerwacji. Resztę tekstu możesz dowolnie zmieniać. W pełnej wersji — w 3 językach (PL / RU / EN).">
      <div className="mb-6 grid gap-x-6 gap-y-1 rounded-2xl bg-paper p-4 text-xs ring-1 ring-line sm:grid-cols-2">
        {Object.entries(TEMPLATE_VARS).map(([k, v]) => (
          <div key={k}><span className="font-mono font-semibold">{`{${k}}`}</span> <span className="text-muted">— {v}</span></div>
        ))}
      </div>
      <div className="space-y-5">
        {rows.map((r) => {
          const t = admin.templates[r.key];
          const bad = unknownVars(t);
          const n = smsCount(t);
          return (
            <label key={r.key} className="block text-sm font-medium">
              {r.label}
              <textarea
                rows={3}
                value={t}
                onChange={(e) => setAdmin({ templates: { ...admin.templates, [r.key]: e.target.value } })}
                className={`mt-1 w-full rounded-xl border bg-paper px-3 py-2.5 ${bad.length ? "border-ember" : "border-line"}`}
              />
              {bad.length > 0 && (
                <span className="mt-1 block text-xs font-semibold text-ember">
                  Nie rozpoznano: {bad.map((k) => `{${k}}`).join(", ")} — sprawdź pisownię. Gość zobaczyłby ten tekst dosłownie.
                </span>
              )}
              <span className="mt-1 block text-xs font-normal text-muted">
                Ok. {n.chars} znaków · {n.parts} {n.parts === 1 ? "SMS" : "SMS-y"}{n.unicode ? " (polskie znaki: 70 znaków na SMS)" : ""}
              </span>
            </label>
          );
        })}
      </div>
          </Page>
  );
}

// Długość SMS po wstawieniu przykładowych danych. Polskie znaki → kodowanie Unicode: 70 znaków zamiast 160.
function smsCount(t: string) {
  const text = fillTemplate(t, {
    imie: "Anna", data: "12 gru", godziny: "17:00–20:00", zadatek: "200", na_miejscu: "450 zł + parowanie",
    dodatki: "beczka 2 h, Witki dębowe × 2", mapa: CONFIG.googleMaps, link: "https://thebania.pl/z/AB12CD",
  });
  const unicode = /[^\x00-\x7F]/.test(text);
  const one = unicode ? 70 : 160;
  const many = unicode ? 67 : 153;
  return { chars: text.length, unicode, parts: text.length <= one ? 1 : Math.ceil(text.length / many) };
}

function NotifyView() {
  const { admin, setAdmin } = useDemo();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const list = admin.recipients;
  const update = (id: string, events: NotifyEvent[]) => setAdmin({ recipients: list.map((r) => (r.id === id ? { ...r, events } : r)) });
  return (
    <Page title="Powiadomienia SMS" sub="Komu system wysyła SMS o rezerwacjach. Każdy odbiorca to osobny SMS (ok. 0,16 zł za wiadomość).">
      <div className="space-y-3">
        {list.length === 0 && <p className="rounded-2xl bg-paper p-4 text-sm text-muted ring-1 ring-line">Nikt nie dostaje powiadomień.</p>}
        {list.map((r) => (
          <div key={r.id} className="rounded-2xl bg-paper p-4 ring-1 ring-line">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-semibold">{r.name}</div>
                <div className="text-sm text-muted">{r.phone}</div>
              </div>
              <button onClick={() => setAdmin({ recipients: list.filter((x) => x.id !== r.id) })} className="text-sm text-muted hover:text-ember">Usuń</button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {NOTIFY_EVENTS.map((e) => {
                const on = r.events.includes(e.id);
                return (
                  <button
                    key={e.id}
                    onClick={() => update(r.id, on ? r.events.filter((x) => x !== e.id) : [...r.events, e.id])}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${on ? "bg-ink text-cream" : "bg-cream text-muted ring-1 ring-line"}`}
                  >
                    {on ? "✓ " : ""}{e.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-2 rounded-2xl bg-paper p-4 ring-1 ring-line sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <TextField label="Kto" value={name} onChange={setName} placeholder="np. Administrator" />
        <TextField label="Telefon" value={phone} onChange={setPhone} placeholder="+48 600 000 000" />
        <button
          disabled={!name.trim() || phone.replace(/\D/g, "").length < 9}
          onClick={() => {
            setAdmin({ recipients: [...list, { id: `r${Date.now()}`, name: name.trim(), phone: phone.trim(), events: ["www", "phone", "cancel", "move"] }] });
            setName("");
            setPhone("");
          }}
          className="rounded-xl bg-ink px-4 py-2.5 font-semibold text-cream disabled:opacity-30"
        >
          + Dodaj
        </button>
      </div>

      <h2 className="mt-10 font-display text-2xl">Formularze na stronie</h2>
      <p className="mt-1 text-sm text-muted">Na ten adres przychodzą wiadomości z „Kontakt” i zgłoszenia z „Praca” (z CV w załączniku).</p>
      <div className="mt-3 max-w-sm">
        <TextField label="E-mail" value={admin.formsEmail} onChange={(v) => setAdmin({ formsEmail: v })} placeholder="kontakt@thebania.pl" />
      </div>
      <Saved />
    </Page>
  );
}

// Zmniejszamy zdjęcie w przeglądarce, żeby demo zmieściło je w pamięci (w pełnej wersji robi to serwer).
async function shrink(file: File) {
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.src = url;
  await img.decode();
  const k = Math.min(1, 1400 / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * k);
  c.height = Math.round(img.height * k);
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  URL.revokeObjectURL(url);
  return c.toDataURL("image/webp", 0.8);
}

function GalleryView() {
  const { admin, setAdmin } = useDemo();
  const list = admin.gallery;
  const [drag, setDrag] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const [busy, setBusy] = useState("");

  // Przeniesienie elementu z miejsca `from` na miejsce `to` (przeciąganie i przyciski „na początek / na koniec”).
  const moveTo = (from: number, to: number) => {
    if (from === to) return;
    const next = [...list];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    setAdmin({ gallery: next });
  };
  const remove = (i: number) => {
    const p = list[i];
    if (isStored(p.src)) delMedia(p.src.slice(4)).catch(() => {});
    setAdmin({ gallery: list.filter((_, j) => j !== i) });
  };

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setBusy("Wgrywanie…");
    try {
      const added = await Promise.all(
        [...files].map(async (f) => {
          if (!f.type.startsWith("video/")) return { src: await shrink(f), alt: "The Bania Wrocław" };
          const id = `v${Date.now()}${Math.random().toString(36).slice(2, 6)}`;
          await putMedia(id, f);
          return { src: `idb:${id}`, alt: "The Bania Wrocław", video: true, poster: await videoPoster(f) };
        }),
      );
      setAdmin({ gallery: [...added, ...list] });
      setBusy("");
    } catch {
      setBusy("Nie udało się wgrać pliku. Sprawdź format (zdjęcie JPG/PNG/WebP, wideo MP4/MOV).");
    }
  }

  return (
    <Page title="Galeria" sub="Zdjęcia i filmy na stronie „Galeria”. Nowe trafiają na początek. Kolejność zmienisz, przeciągając kafelek, albo przyciskami ⇤ (na początek) i ⇥ (na koniec).">
      <div className="flex flex-wrap items-center gap-3">
        <label className="cursor-pointer rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-cream">
          + Dodaj zdjęcia lub wideo
          <input type="file" accept="image/*,video/*" multiple className="hidden" onChange={(e) => { upload(e.target.files); e.target.value = ""; }} />
        </label>
        <Link href="/galeria" target="_blank" className="text-sm font-semibold underline">Zobacz galerię →</Link>
        <button onClick={() => setAdmin({ gallery: PHOTOS })} className="ml-auto text-xs text-muted hover:text-ink">Przywróć zdjęcia domyślne</button>
      </div>
      {busy && <p className="mt-3 text-sm text-muted">{busy}</p>}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {list.map((p, i) => (
          <div
            key={`${i}-${p.src.slice(-24)}`}
            draggable
            onDragStart={() => setDrag(i)}
            onDragOver={(e) => { e.preventDefault(); setOver(i); }}
            onDragLeave={() => setOver(null)}
            onDrop={() => { if (drag !== null) moveTo(drag, i); setDrag(null); setOver(null); }}
            onDragEnd={() => { setDrag(null); setOver(null); }}
            className={`cursor-grab rounded-2xl bg-paper p-2 ring-1 transition active:cursor-grabbing ${over === i && drag !== i ? "ring-2 ring-ember" : "ring-line"} ${drag === i ? "opacity-40" : ""}`}
          >
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.video ? p.poster : photoUrl(p.src, asset, true)} alt="" draggable={false} className="aspect-square w-full rounded-xl object-cover" />
              {p.video && <span className="absolute left-2 top-2 rounded-full bg-ink/70 px-2 py-0.5 text-xs font-semibold text-cream">▶ wideo</span>}
              <span className="absolute right-2 top-2 rounded-full bg-paper/90 px-2 py-0.5 text-xs font-semibold">{i + 1}</span>
            </div>
            <div className="mt-2 flex items-center gap-1 text-xs">
              <button disabled={i === 0} onClick={() => moveTo(i, 0)} className="h-8 w-9 rounded-lg ring-1 ring-line disabled:opacity-25" title="Przenieś na początek" aria-label="Przenieś na początek">⇤</button>
              <button disabled={i === list.length - 1} onClick={() => moveTo(i, list.length - 1)} className="h-8 w-9 rounded-lg ring-1 ring-line disabled:opacity-25" title="Przenieś na koniec" aria-label="Przenieś na koniec">⇥</button>
              <button onClick={() => remove(i)} className="ml-auto px-1 text-muted hover:text-ember">Usuń</button>
            </div>
          </div>
        ))}
      </div>
    </Page>
  );
}

// Edytor tekstów strony głównej: pola pogrupowane jak sekcje na stronie.
function HomeEditor({ lang, cms, set }: { lang: Lang; cms: Record<string, string>; set: (id: string, v: string | null) => void }) {
  const input = "mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2 text-sm";
  return (
    <div className="mt-5 space-y-8">
      {HOME_FIELDS.map((g) => (
        <section key={g.group} className="rounded-2xl bg-paper/60 p-4 ring-1 ring-line">
          <h2 className="font-display text-xl">{g.group}</h2>
          <div className="mt-3 space-y-4">
            {g.items.map((f) => {
              const id = `home.${f.key}.${lang}`;
              const value = cms[id] ?? homeDefault(lang, f.key);
              const reset = id in cms && (
                <button type="button" onClick={() => set(id, null)} className="text-xs font-normal text-muted underline hover:text-ink">Przywróć oryginał</button>
              );
              if (f.kind === "pairs") {
                let items: [string, string][] = [];
                try {
                  items = JSON.parse(value);
                } catch {}
                const update = (n: number, side: 0 | 1, v: string) =>
                  set(id, JSON.stringify(items.map((it, m) => (m === n ? (side === 0 ? [v, it[1]] : [it[0], v]) : it))));
                return (
                  <div key={id} className="text-sm font-medium">
                    <div className="flex items-center justify-between gap-3">{f.label}{reset}</div>
                    <div className="mt-1 space-y-2">
                      {items.map(([a, b], n) => (
                        <div key={n} className="grid gap-2 sm:grid-cols-[1fr_2fr]">
                          <input aria-label={f.pair?.[0]} value={a} onChange={(e) => update(n, 0, e.target.value)} className={input} />
                          <input aria-label={f.pair?.[1]} value={b} onChange={(e) => update(n, 1, e.target.value)} className={input} />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }
              return (
                <label key={id} className="block text-sm font-medium">
                  <span className="flex items-center justify-between gap-3">{f.label}{reset}</span>
                  {f.kind === "line" ? (
                    <input value={value} onChange={(e) => set(id, e.target.value)} className={input} />
                  ) : (
                    <textarea rows={f.kind === "paras" ? 8 : 3} value={value} onChange={(e) => set(id, e.target.value)} className={`${input} leading-relaxed`} />
                  )}
                </label>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

// Treści strony: zmiany są szkicem, dopóki nie klikniesz „Zapisz”. „Anuluj” przywraca to, co jest na stronie.
function ContentView() {
  const { admin, setAdmin } = useDemo();
  const [page, setPage] = useState<"home" | "careers" | "rules">("home");
  const [lang, setLang] = useState<Lang>("pl");
  const [draft, setDraft] = useState<Record<string, string>>(admin.cms);
  const [saved, setSaved] = useState(false);
  const dirty = JSON.stringify(draft) !== JSON.stringify(admin.cms);
  const pages = { home: "Strona główna", careers: "Praca", rules: "Regulamin i FAQ" } as const;
  const links = { home: "/", careers: "/praca", rules: "/regulamin" } as const;
  const set = (id: string, v: string | null) => {
    setSaved(false);
    setDraft((d) => {
      const next = { ...d };
      if (v === null) delete next[id];
      else next[id] = v;
      return next;
    });
  };
  const reset = (id: string) => id in draft && (
    <button type="button" onClick={() => set(id, null)} className="text-xs font-normal text-muted underline hover:text-ink">Przywróć oryginał</button>
  );

  return (
    <div className="max-w-3xl">
      <div className="sticky top-0 z-20 -mx-4 flex flex-wrap items-center justify-between gap-3 bg-[#f6efe7]/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <div>
          <h1 className="font-display text-4xl">Treści strony</h1>
          <p className="text-sm text-muted">
            {dirty ? <span className="font-semibold text-ember">Niezapisane zmiany — na stronie jeszcze ich nie ma.</span> : saved ? <span className="text-moss">✓ Zapisano — zmiany są na stronie.</span> : "Zmiany pojawią się na stronie po kliknięciu „Zapisz”."}
          </p>
        </div>
        <div className="flex gap-2">
          <button disabled={!dirty} onClick={() => setDraft(admin.cms)} className="rounded-xl px-4 py-2.5 font-semibold ring-1 ring-line disabled:opacity-30">Anuluj</button>
          <button disabled={!dirty} onClick={() => { setAdmin({ cms: draft }); setSaved(true); }} className="rounded-xl bg-ink px-5 py-2.5 font-semibold text-cream disabled:opacity-30">Zapisz</button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div className="flex gap-1 rounded-xl bg-paper p-1 text-sm font-semibold ring-1 ring-line">
          {(Object.keys(pages) as (keyof typeof pages)[]).map((k) => (
            <button key={k} onClick={() => setPage(k)} className={`rounded-lg px-3 py-2 ${page === k ? "bg-ink text-cream" : ""}`}>{pages[k]}</button>
          ))}
        </div>
        <div className="flex gap-1 rounded-xl bg-paper p-1 text-sm font-semibold ring-1 ring-line">
          {LANGS.map((l) => (
            <button key={l} onClick={() => setLang(l)} className={`rounded-lg px-3 py-2 ${lang === l ? "bg-ink text-cream" : ""}`}>{l.toUpperCase()}</button>
          ))}
        </div>
        <Link href={lp(lang, links[page])} target="_blank" className="ml-auto text-sm font-semibold underline">Zobacz na stronie →</Link>
      </div>

      {page === "home" && (
        <>
          <section className="mt-5 rounded-2xl bg-paper/60 p-4 ring-1 ring-line">
            <h2 className="font-display text-xl">Dane kontaktowe</h2>
            <p className="text-xs text-muted">Jedne dla całej strony i wszystkich języków: strona główna, stopka, kontakt.</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {([[SITE_KEYS.phone, "Telefon", CONFIG.phone], [SITE_KEYS.address, "Adres", CONFIG.address]] as const).map(([id, label, def]) => (
                <label key={id} className="block text-sm font-medium">
                  <span className="flex items-center justify-between gap-3">{label}{reset(id)}</span>
                  <input value={draft[id] ?? def} onChange={(e) => set(id, e.target.value)} className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2 text-sm" />
                </label>
              ))}
            </div>
          </section>
          <HomeEditor lang={lang} cms={draft} set={set} />
        </>
      )}

      {page === "careers" && (
        <div className="mt-5 space-y-4 text-sm font-medium">
          {PRACA_FIELDS.map((f) => {
            const id = `praca.${f.key}.${lang}`;
            return (
              <label key={id} className="block">
                <span className="flex items-center justify-between gap-3">{f.label}{reset(id)}</span>
                <input value={draft[id] ?? PRACA_T[lang][f.key]} onChange={(e) => set(id, e.target.value)} className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2 text-sm" />
              </label>
            );
          })}
          <div>
          <div className="flex items-center justify-between gap-3">Oferta pracy (opis i obowiązki){reset(richId("job", lang))}</div>
          <RichEditor key={`job-${lang}`} value={draft[richId("job", lang)] ?? richDefault("job", lang)} onChange={(v) => set(richId("job", lang), v)} minHeight={220} />
          </div>
        </div>
      )}

      {page === "rules" && (
        <div className="mt-5 space-y-6 text-sm font-medium">
          {(["bania", "balia"] as const).map((k) => (
            <div key={k}>
              <div className="flex items-center justify-between gap-3">{k === "bania" ? "Regulamin bani" : "Regulamin gorącej beczki"}{reset(richId(k, lang))}</div>
              <RichEditor key={`${k}-${lang}`} value={draft[richId(k, lang)] ?? richDefault(k, lang)} onChange={(v) => set(richId(k, lang), v)} minHeight={200} />
            </div>
          ))}
          <FaqEditor key={`faq-${lang}`} items={readFaq(draft, lang)} reset={reset(richId("faq", lang))} onChange={(items) => set(richId("faq", lang), JSON.stringify(items))} />
        </div>
      )}
    </div>
  );
}

// Pytania FAQ: pytanie w polu tekstowym, odpowiedź w edytorze wizualnym; dodawanie, usuwanie i kolejność.
function FaqEditor({ items, onChange, reset }: { items: FaqItem[]; onChange: (items: FaqItem[]) => void; reset: React.ReactNode }) {
  const update = (i: number, p: Partial<FaqItem>) => onChange(items.map((it, j) => (j === i ? { ...it, ...p } : it)));
  const move = (i: number, d: number) => {
    const next = [...items];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };
  return (
    <div>
      <div className="flex items-center justify-between gap-3">Częste pytania (FAQ){reset}</div>
      <div className="mt-2 space-y-3">
        {items.map((f, i) => (
          <div key={i} className="rounded-2xl bg-paper/60 p-3 ring-1 ring-line">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-muted">{i + 1}.</span>
              <input value={f.q} placeholder="Pytanie" onChange={(e) => update(i, { q: e.target.value })} className="flex-1 rounded-lg border border-line bg-paper px-3 py-2 font-semibold" />
              <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className="h-9 w-9 rounded-lg ring-1 ring-line disabled:opacity-25" aria-label="Wyżej">↑</button>
              <button type="button" disabled={i === items.length - 1} onClick={() => move(i, 1)} className="h-9 w-9 rounded-lg ring-1 ring-line disabled:opacity-25" aria-label="Niżej">↓</button>
              <button type="button" onClick={() => onChange(items.filter((_, j) => j !== i))} className="px-2 text-xs text-muted hover:text-ember">Usuń</button>
            </div>
            <RichEditor value={f.a} onChange={(v) => update(i, { a: v })} minHeight={80} />
          </div>
        ))}
      </div>
      <button type="button" onClick={() => onChange([...items, { q: "", a: "<p></p>" }])} className="mt-3 rounded-xl px-4 py-2.5 font-semibold ring-1 ring-line">+ Dodaj pytanie</button>
    </div>
  );
}

function SettingsView() {
  const { admin, setAdmin } = useDemo();
  const bank = admin.bank;
  return (
    <Page title="Rezerwacje i płatności">
      <div className="grid max-w-xl gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Rezerwacje online do przodu
          <select value={admin.horizonMonths} onChange={(e) => setAdmin({ horizonMonths: Number(e.target.value) })} className="mt-1 block w-full rounded-xl border border-line bg-paper px-3 py-2.5">
            {[1, 2, 3, 4, 5, 6, 9, 12].map((m) => <option key={m} value={m}>{m} {m === 1 ? "miesiąc" : m < 5 ? "miesiące" : "miesięcy"}</option>)}
          </select>
        </label>
        <NumField label="Kwota zadatku" value={admin.deposit} suffix="zł" onChange={(v) => setAdmin({ deposit: v ?? 0 })} />
      </div>
      <p className="mt-2 text-xs text-muted">Dalsze terminy są w kalendarzu na stronie wyszarzone. Pojedyncze dni zamkniesz blokadą techniczną w kalendarzu.</p>
      <Saved />

      <h2 className="mt-10 font-display text-2xl">Dane do wypłat i faktur</h2>
      <p className="mt-1 text-sm text-muted">Na to konto bramka płatnicza (Stripe / Przelewy24) przelewa zadatki.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <TextField label="Właściciel konta" value={bank.owner} onChange={(v) => setAdmin({ bank: { ...bank, owner: v } })} placeholder="The Bania …" />
        <TextField label="NIP" value={bank.nip} onChange={(v) => setAdmin({ bank: { ...bank, nip: v } })} placeholder="000-000-00-00" />
        <TextField label="Numer konta (IBAN)" value={bank.iban} onChange={(v) => setAdmin({ bank: { ...bank, iban: v } })} placeholder="PL00 0000 0000 0000 0000 0000 0000" />
        <TextField label="Bank" value={bank.bank} onChange={(v) => setAdmin({ bank: { ...bank, bank: v } })} placeholder="np. mBank" />
      </div>

    </Page>
  );
}

function UsersView() {
  const { admin, setAdmin } = useDemo();
  return (
    <Page title="Użytkownicy i role">
      <div className="divide-y divide-line rounded-2xl bg-paper ring-1 ring-line">
        <div className="p-4">
          <div className="font-semibold">Właściciel (superadministrator)</div>
          <p className="text-sm text-muted">Pełny dostęp: kalendarz, ceny, kody, czarna lista, szablony, treści, płatności, użytkownicy.</p>
        </div>
        <div className="p-4">
          <div className="font-semibold">Menedżer</div>
          <p className="text-sm text-muted">Kalendarz i raport: podgląd, rezerwacje ręczne, edycja, przeniesienie, anulowanie, blokady techniczne. Wchodzi PIN-em menedżera.</p>
        </div>
      </div>
      <h2 className="mt-10 font-display text-2xl">PIN-y</h2>
      <p className="mt-1 text-sm text-muted">PIN menedżera otwiera panel (kalendarz i raport). PIN właściciela odblokowuje ustawienia, ceny i bony. Od 4 do 6 cyfr.</p>
      <div className="mt-3 grid max-w-md gap-4 sm:grid-cols-2">
        <TextField label="PIN menedżera" value={admin.managerPin} onChange={(v) => setAdmin({ managerPin: v.replace(/\D/g, "").slice(0, 6) })} />
        <TextField label="PIN właściciela" value={admin.pin} onChange={(v) => setAdmin({ pin: v.replace(/\D/g, "").slice(0, 6) })} />
      </div>
      {(admin.managerPin.length < 4 || admin.pin.length < 4) && <p className="mt-2 text-sm text-ember">PIN musi mieć co najmniej 4 cyfry.</p>}
    </Page>
  );
}

function ExportView({ from }: { from: string }) {
  const { bookingsFor, admin } = useDemo();
  const [day, setDay] = useState(from);
  const [days, setDays] = useState(1);
  const list = Array.from({ length: days }, (_, i) => addDays(day, i)).flatMap((d) =>
    bookingsFor(d).filter((b) => b.status !== "blocked").sort((a, b) => a.start - b.start),
  );
  const due = (b: Booking) => {
    const d = dueOnSite(b, admin);
    return `${zl(d.amount)}${d.parmistrz ? " + parowanie" : ""}`;
  };

  function download() {
    const rows = [["Data", "Przyjazd", "Do", "Goście", "Dodatki", "Do zapłaty na miejscu", "Zadatek", "Gość", "Telefon", "Źródło"]];
    for (const b of list) {
      rows.push([b.date, fmtHour(b.start), fmtHour(b.end), String(b.guests), extrasShort(b), due(b), b.status === "paid" ? "opłacony" : "nieopłacony", b.name, b.phone, b.source === "phone" ? "ręczna" : "online"]);
    }
    const csv = "\uFEFF" + rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(";")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = `bania-raport-${day}.csv`;
    a.click();
  }

  return (
    <div className="max-w-5xl">
      <div className="print:hidden">
        <h1 className="font-display text-4xl">Raport i Excel</h1>
        <p className="mt-1 text-sm text-muted">Raport dla zmiany: kiedy przychodzą goście, ile płacą na miejscu i co przygotować. Wydrukuj albo pobierz do Excela.</p>
        <div className="mt-5 flex flex-wrap items-end gap-2">
          <label className="block text-sm font-medium">Od
            <input type="date" value={day} onChange={(e) => setDay(e.target.value)} className="mt-1 block rounded-xl border border-line bg-paper px-3 py-2" />
          </label>
          <label className="block text-sm font-medium">Okres
            <select value={days} onChange={(e) => setDays(Number(e.target.value))} className="mt-1 block rounded-xl border border-line bg-paper px-3 py-2">
              <option value={1}>1 dzień</option>
              <option value={7}>7 dni</option>
              <option value={31}>31 dni</option>
            </select>
          </label>
          <button onClick={() => window.print()} className="rounded-xl bg-ink px-4 py-2.5 font-semibold text-cream">Drukuj</button>
          <button onClick={download} className="rounded-xl px-4 py-2.5 font-semibold ring-1 ring-line">Pobierz do Excela</button>
        </div>
      </div>

      <h2 className="mt-8 font-display text-2xl first-letter:uppercase">
        {days === 1 ? fmtDate(day) : `${fmtDateShort(day)} – ${fmtDateShort(addDays(day, days - 1))}`}
      </h2>
      {list.length === 0 ? (
        <p className="mt-3 text-sm text-muted">Brak rezerwacji w tym okresie.</p>
      ) : (
        <div className="mt-3 overflow-x-auto rounded-2xl bg-paper ring-1 ring-line print:ring-0">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-xs text-muted">
              <tr>
                {days > 1 && <th className="p-3">Data</th>}
                <th className="p-3">Godziny</th>
                <th className="p-3">Goście</th>
                <th className="p-3">Dodatki — przygotować</th>
                <th className="p-3">Na miejscu</th>
                <th className="p-3">Gość</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {list.map((b) => (
                <tr key={b.id} className="align-top">
                  {days > 1 && <td className="whitespace-nowrap p-3">{fmtDateShort(b.date)}</td>}
                  <td className="whitespace-nowrap p-3 font-semibold">{fmtHour(b.start)}–{fmtHour(b.end)}</td>
                  <td className="p-3">{b.guests}</td>
                  <td className="p-3">
                    {extrasList(b).length ? <ul>{extrasList(b).map((x) => <li key={x}>• {x}</li>)}</ul> : "—"}
                  </td>
                  <td className="whitespace-nowrap p-3 font-semibold">
                    {due(b)}
                    {b.status !== "paid" && <div className="text-xs font-normal text-ember">zadatek nieopłacony</div>}
                  </td>
                  <td className="p-3">{b.name}<div className="text-xs text-muted">{b.phone}</div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function PinModal({ pin, onOk, onClose }: { pin: string; onOk: () => void; onClose: () => void }) {
  const [v, setV] = useState("");
  const [err, setErr] = useState(false);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4" onClick={onClose}>
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          if (v === pin) onOk();
          else setErr(true);
        }}
        className="w-full max-w-xs rounded-[1.75rem] bg-paper p-6 text-center shadow-2xl"
      >
        <div className="text-3xl">🔒</div>
        <h2 className="mt-2 font-display text-2xl">PIN właściciela</h2>
        <input
          autoFocus
          inputMode="numeric"
          value={v}
          onChange={(e) => { setV(e.target.value); setErr(false); }}
          className="mt-4 w-full rounded-xl border border-line bg-cream px-3 py-3 text-center font-mono text-2xl tracking-[0.5em]"
        />
        {err && <p className="mt-2 text-sm text-ember">Nieprawidłowy PIN</p>}
        <button className="mt-4 w-full rounded-full bg-ink py-3 font-bold text-peach">Wejdź</button>
      </form>
    </div>
  );
}

function Item({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-line pb-2">
      <dt className="text-muted">{k}</dt>
      <dd className="text-right font-medium">{v}</dd>
    </div>
  );
}
