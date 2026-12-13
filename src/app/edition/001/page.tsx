import type { Metadata } from "next";
import { PrintedEdition } from "@/components/edition/PrintedEdition";
import { FIRST_THING_DOWNLOADS, FIRST_THING_LANGS } from "@/data/artifacts";

export const metadata: Metadata = {
  title: "First Thing · Printed edition",
  description:
    "What Remains of the Journey. Object 001, three sheets in one blue ink, in ten languages.",
};

export default function Edition001Page() {
  return (
    <PrintedEdition
      id="009"
      number="001"
      title="First Thing"
      sheets={3}
      langs={FIRST_THING_LANGS}
      downloads={FIRST_THING_DOWNLOADS}
    />
  );
}
