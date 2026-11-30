import { Praca } from "@/views/Praca";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("pl", "/praca", "Praca — The Bania Wrocław");

export default function Page() {
  return <Praca lang="pl" />;
}
