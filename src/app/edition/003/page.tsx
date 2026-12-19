import type { Metadata } from "next";
import { PrintedEdition } from "@/components/edition/PrintedEdition";
import { UNDERWATER_DOWNLOADS, UNDERWATER_LANGS, UNDERWATER_PAGES } from "@/data/artifacts";

export const metadata: Metadata = {
  title: "Underwater · Edition",
  description:
    "What no one sees, and what can be done with it. Object 003, a book in Portuguese and English.",
};

export default function Edition003Page() {
  return (
    <PrintedEdition
      id="011"
      number="003"
      title="Underwater"
      sheets={UNDERWATER_PAGES}
      langs={UNDERWATER_LANGS}
      downloads={UNDERWATER_DOWNLOADS}
      unit="page"
      format={null}
      ext={{ lo: "webp", hd: "webp" }}
      size={[1100, 1552]}
      rev="2026-12-19a"
    />
  );
}
