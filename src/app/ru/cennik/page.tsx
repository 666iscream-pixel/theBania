import { Cennik, cennikMeta } from "@/views/Cennik";

export const metadata = cennikMeta("ru");

export default function Page() {
  return <Cennik lang="ru" />;
}
