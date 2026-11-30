import { Regulamin, regulaminMeta } from "@/views/Regulamin";

export const metadata = regulaminMeta("pl");

export default function Page() {
  return <Regulamin lang="pl" />;
}
