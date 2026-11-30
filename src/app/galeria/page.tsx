import { PageShell } from "@/components/PageShell";
import { PHOTOS } from "@/lib/gallery";
import { Gallery } from "./Gallery";


export const metadata = { title: "Galeria — The Bania Wrocław" };

export default function Galeria() {
  return (
    <PageShell art="window" eyebrow="Galeria" title="Zajrzyj do środka." intro="Łaźnia parowa, gorąca beczka, strefa relaksu i ogród — tak wygląda u nas na co dzień.">
      <Gallery photos={PHOTOS} />
    </PageShell>
  );
}
