import { Home } from "@/views/Home";
import { homeMeta } from "@/lib/homeTexts";

export const metadata = homeMeta("pl");

export default function Page() {
  return <Home lang="pl" />;
}
