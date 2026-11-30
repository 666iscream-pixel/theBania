import { Regulamin, regulaminMeta } from "@/views/Regulamin";

export const metadata = regulaminMeta("en");

export default function Page() {
  return <Regulamin lang="en" />;
}
