import { Home } from "@/views/Home";
import { homeMeta } from "@/lib/homeTexts";

export const metadata = homeMeta("en");

export default function Page() {
  return <Home lang="en" />;
}
