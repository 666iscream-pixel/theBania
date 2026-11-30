import { Home, homeMeta } from "@/views/Home";

export const metadata = homeMeta("ru");

export default function Page() {
  return <Home lang="ru" />;
}
