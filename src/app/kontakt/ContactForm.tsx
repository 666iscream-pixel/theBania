"use client";

import Link from "next/link";
import { useState } from "react";
import { Art } from "@/components/Art";
import { lp } from "@/lib/i18n";
import { useLang } from "@/lib/useLang";

const T = {
  pl: {
    thanks: "Dziękujemy!", got: "Wiadomość dotarła. Odpowiemy na podany e-mail najszybciej, jak to możliwe.", again: "Napisz kolejną wiadomość",
    name: "Imię", email: "E-mail", phone: "Telefon (opcjonalnie)", topic: "Temat",
    topics: ["Pytanie ogólne", "Bon podarunkowy", "Większa grupa / wydarzenie", "Rezerwacja"],
    message: "Wiadomość", consent: "Wyrażam zgodę na przetwarzanie danych w celu odpowiedzi na wiadomość.", privacy: "Polityka prywatności", send: "Wyślij wiadomość",
  },
  ru: {
    thanks: "Спасибо!", got: "Сообщение получено. Ответим на указанный e-mail как можно скорее.", again: "Написать ещё",
    name: "Имя", email: "E-mail", phone: "Телефон (необязательно)", topic: "Тема",
    topics: ["Общий вопрос", "Подарочный сертификат", "Большая группа / мероприятие", "Бронирование"],
    message: "Сообщение", consent: "Согласен(на) на обработку данных для ответа на сообщение.", privacy: "Политика конфиденциальности", send: "Отправить",
  },
  en: {
    thanks: "Thank you!", got: "Your message has arrived. We will reply to your e-mail as soon as we can.", again: "Send another message",
    name: "Name", email: "E-mail", phone: "Phone (optional)", topic: "Topic",
    topics: ["General question", "Gift voucher", "Larger group / event", "Booking"],
    message: "Message", consent: "I agree to my data being processed to answer this message.", privacy: "Privacy policy", send: "Send message",
  },
};

// W pełnej wersji wiadomość trafia na e-mail właściciela (Resend), z kopią w panelu.
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const lang = useLang();
  const t = T[lang];

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[2rem] bg-paper p-10 text-center ring-1 ring-line">
        <Art name="teapot" className="h-32" />
        <h2 className="mt-4 font-display text-3xl">{t.thanks}</h2>
        <p className="mt-2 max-w-sm text-muted">{t.got}</p>
        <button onClick={() => setSent(false)} className="mt-6 font-bold underline underline-offset-4">{t.again}</button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-[2rem] bg-paper p-8 ring-1 ring-line sm:p-10"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.name} name="name" autoComplete="name" />
        <Field label={t.email} name="email" type="email" autoComplete="email" />
        <Field label={t.phone} name="phone" type="tel" autoComplete="tel" required={false} />
        <label className="block text-sm font-semibold">
          {t.topic}
          <select name="topic" className="mt-1.5 w-full rounded-xl border border-line bg-cream px-3 py-3">
            {t.topics.map((x) => <option key={x}>{x}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold sm:col-span-2">
          {t.message}
          <textarea name="message" required rows={5} className="mt-1.5 w-full rounded-xl border border-line bg-cream px-3 py-3" />
        </label>
      </div>
      <label className="mt-4 flex gap-3 text-sm text-muted">
        <input type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0" />
        <span>{t.consent} <Link href={lp(lang, "/regulamin")} className="underline">{t.privacy}</Link>.</span>
      </label>
      <button className="mt-6 w-full rounded-full bg-ink py-3.5 font-bold text-peach transition hover:bg-wood-dark sm:w-auto sm:px-10">{t.send}</button>
    </form>
  );
}

function Field({ label, required = true, ...rest }: { label: string; required?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <input {...rest} required={required} className="mt-1.5 w-full rounded-xl border border-line bg-cream px-3 py-3" />
    </label>
  );
}
