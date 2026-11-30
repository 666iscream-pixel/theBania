import { Rezerwacja, rezerwacjaMeta } from "@/views/Pages";

export const metadata = rezerwacjaMeta("pl");

export default function Page() {
  return <Rezerwacja lang="pl" />;
}
