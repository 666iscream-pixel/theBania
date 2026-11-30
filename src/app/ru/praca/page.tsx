import { Praca } from "@/views/Praca";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta("ru", "/praca", "Работа — The Bania Вроцлав");

export default function Page() {
  return <Praca lang="ru" />;
}
