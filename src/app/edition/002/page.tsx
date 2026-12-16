import type { Metadata } from "next";
import { PrintedEdition } from "@/components/edition/PrintedEdition";
import { ONE_EIGHTY_DOWNLOADS, ONE_EIGHTY_LANGS, ONE_EIGHTY_PAGES } from "@/data/artifacts";

export const metadata: Metadata = {
  title: "180 Nights · Edition",
  description:
    "People and choice as systems. Object 002, a book in Portuguese and English.",
};

export default function Edition002Page() {
  return (
    <PrintedEdition
      id="010"
      number="002"
      title="180 Nights"
      sheets={ONE_EIGHTY_PAGES}
      langs={ONE_EIGHTY_LANGS}
      downloads={ONE_EIGHTY_DOWNLOADS}
      unit="page"
      format={null}
      ext={{ lo: "webp", hd: "webp" }}
      size={[1100, 1552]}
      rev="2026-12-16b"
    />
  );
}
