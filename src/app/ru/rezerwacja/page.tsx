import { Rezerwacja, rezerwacjaMeta } from "@/views/Pages";

export const metadata = rezerwacjaMeta("ru");

export default function Page() {
  return <Rezerwacja lang="ru" />;
}
