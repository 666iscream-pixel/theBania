import { Regulamin, regulaminMeta } from "@/views/Regulamin";

export const metadata = regulaminMeta("ru");

export default function Page() {
  return <Regulamin lang="ru" />;
}
