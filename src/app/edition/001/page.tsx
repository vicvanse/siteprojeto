import type { Metadata } from "next";
import { PrintedEdition } from "@/components/edition/PrintedEdition";
import { withBase } from "@/lib/base-path";

export const metadata: Metadata = {
  title: "First Thing · Printed edition",
  description:
    "What Remains of the Journey / O Que Fica da Jornada. Object 001, two sheets in one blue ink.",
};

export default function Edition001Page() {
  return (
    <PrintedEdition
      id="009"
      number="001"
      title="First Thing"
      sheets={2}
      langs={["en", "pt"]}
      downloads={{
        en: withBase("/downloads/what-remains-of-the-journey-en.pdf"),
        pt: withBase("/downloads/o-que-fica-da-jornada-pt.pdf"),
      }}
    />
  );
}
