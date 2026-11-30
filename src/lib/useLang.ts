"use client";

import { usePathname } from "next/navigation";
import { langOf } from "./i18n";

// Język bieżącej strony — z adresu (/ru/…, /en/…, reszta po polsku).
export function useLang() {
  return langOf(usePathname());
}
