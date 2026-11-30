import { Cennik, cennikMeta } from "@/views/Cennik";

export const metadata = cennikMeta("en");

export default function Page() {
  return <Cennik lang="en" />;
}
