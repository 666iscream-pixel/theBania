"use client";

import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import type { Lang } from "@/lib/i18n";

const T = {
  pl: {
    eyebrow: "Praca", title: "Dołącz do zespołu.", intro: "Szukamy ludzi, którzy kochają banię tak jak my. Zobacz aktualne oferty i napisz do nas.",
    where: "Wrocław · elastyczny grafik", job: "Parmistrz / parmistrzyni",
    jobText: "Szukamy osoby, która prowadzi ceremonie w bani: praca z witkami, parą i ziołami. Doświadczenie mile widziane — chętnie też przyuczymy.",
    duties: ["Prowadzenie ceremonii parowych", "Przygotowanie bani przed wizytą gości", "Dbanie o atmosferę i bezpieczeństwo"],
    apply: "Aplikuj", sent: "Dziękujemy! Zgłoszenie trafiło na e-mail właściciela.",
    name: "Imię i nazwisko", contact: "Telefon lub e-mail", langs: "Języki", langsPh: "np. polski, rosyjski, angielski", about: "O sobie",
    cv: "Dołącz CV", cvHint: "opcjonalnie · PDF lub Word, do 5 MB", remove: "Usuń plik",
    consent: "Wyrażam zgodę na przetwarzanie moich danych w celu rekrutacji.", send: "Wyślij zgłoszenie",
  },
  ru: {
    eyebrow: "Работа", title: "Присоединяйтесь к команде.", intro: "Ищем людей, которые любят баню так же, как мы. Посмотрите открытые вакансии и напишите нам.",
    where: "Вроцлав · гибкий график", job: "Пармастер",
    jobText: "Ищем человека, который проводит парения: работа с вениками, паром и травами. Опыт приветствуется — можем и обучить.",
    duties: ["Проведение парений", "Подготовка бани к приходу гостей", "Забота об атмосфере и безопасности"],
    apply: "Откликнуться", sent: "Спасибо! Заявка отправлена владельцу на e-mail.",
    name: "Имя и фамилия", contact: "Телефон или e-mail", langs: "Языки", langsPh: "например, польский, русский, английский", about: "О себе",
    cv: "Прикрепить резюме", cvHint: "необязательно · PDF или Word, до 5 МБ", remove: "Удалить файл",
    consent: "Согласен(на) на обработку моих данных для целей подбора персонала.", send: "Отправить заявку",
  },
  en: {
    eyebrow: "Jobs", title: "Join the team.", intro: "We are looking for people who love the banya as much as we do. See current openings and write to us.",
    where: "Wrocław · flexible schedule", job: "Banya master",
    jobText: "We are looking for someone to lead steam ceremonies: working with whisks, steam and herbs. Experience is welcome — we are also happy to train you.",
    duties: ["Leading steam ceremonies", "Preparing the banya before guests arrive", "Looking after the atmosphere and safety"],
    apply: "Apply", sent: "Thank you! Your application was sent to the owner's e-mail.",
    name: "Full name", contact: "Phone or e-mail", langs: "Languages", langsPh: "e.g. Polish, Russian, English", about: "About you",
    cv: "Attach CV", cvHint: "optional · PDF or Word, up to 5 MB", remove: "Remove file",
    consent: "I agree to my data being processed for recruitment purposes.", send: "Send application",
  },
};

export function Praca({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [sent, setSent] = useState(false);
  const [file, setFile] = useState("");
  return (
    <PageShell lang={lang} art="lady" eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <article className="rounded-[2rem] bg-paper p-8 ring-1 ring-line">
          <div className="text-sm font-semibold text-wood">{t.where}</div>
          <h2 className="mt-2 font-display text-3xl font-semibold">{t.job}</h2>
          <p className="mt-4 text-muted">{t.jobText}</p>
          <ul className="mt-6 space-y-2 text-sm">
            {t.duties.map((x) => (
              <li key={x} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />{x}</li>
            ))}
          </ul>
        </article>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="rounded-[2rem] bg-peach p-8">
          <h2 className="font-display text-3xl font-semibold">{t.apply}</h2>
          {sent ? (
            <p className="mt-6 rounded-2xl bg-paper p-5">{t.sent}</p>
          ) : (
            <div className="mt-6 space-y-4">
              <Field label={t.name} />
              <Field label={t.contact} />
              <Field label={t.langs} placeholder={t.langsPh} />
              <label className="block text-sm font-medium">
                {t.about}
                <textarea required rows={4} className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2" />
              </label>
              {/* Skrepka zamiast systemowego „Wybierz plik” */}
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-semibold ring-1 ring-line transition hover:ring-ink">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                    <path d="M21 11.5 12.5 20a5.5 5.5 0 0 1-7.8-7.8l8.5-8.5a3.7 3.7 0 0 1 5.2 5.2l-8.5 8.5a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8" />
                  </svg>
                  {file || t.cv}
                  <input type="file" accept=".pdf,.doc,.docx" className="sr-only" onChange={(e) => setFile(e.target.files?.[0]?.name || "")} />
                </label>
                {file ? (
                  <button type="button" onClick={() => setFile("")} className="text-xs text-muted underline">{t.remove}</button>
                ) : (
                  <span className="text-xs text-muted">{t.cvHint}</span>
                )}
              </div>
              <label className="flex gap-2 text-xs text-muted">
                <input type="checkbox" required className="mt-0.5" />
                {t.consent}
              </label>
              <button className="w-full rounded-full bg-ink py-3 font-semibold text-cream">{t.send}</button>
            </div>
          )}
        </form>
      </div>
    </PageShell>
  );
}

function Field({ label, placeholder }: { label: string; placeholder?: string }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input required placeholder={placeholder} className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2" />
    </label>
  );
}
