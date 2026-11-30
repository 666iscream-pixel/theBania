import { Cennik, cennikMeta } from "@/views/Cennik";

export const metadata = cennikMeta("pl");

export default function Page() {
  return <Cennik lang="pl" />;
}
