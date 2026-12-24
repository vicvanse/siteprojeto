import type { MessageKey } from "@/lib/i18n";
import { withBase } from "@/lib/base-path";

export type ArtifactType =
  | "booklet"
  | "poster"
  | "deck"
  | "wallpaper"
  | "experiment"
  | "object";

/** Publication / collectible kind — drives Collection filters & CTAs. */
export type ArtifactKind = "booklet" | "essay" | "field-guide" | "extra";

export type ArtifactStatus = "available" | "free" | "incubating" | "archived";

export type ArtifactLang =
  | "en"
  | "pt"
  | "es"
  | "fr"
  | "de"
  | "it"
  | "ja"
  | "ko"
  | "zh-CN"
  | "zh-TW";

/** How an OBJECT exists in Papers / Vekon — only set when not the default. */
export type ArtifactManifestation = "pdf" | "banner";

export type Artifact = {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle?: string;
  type: ArtifactType;
  kind: ArtifactKind;
  status: ArtifactStatus;
  price?: number;
  currency?: "BRL" | "USD";
  format?: string;
  pages?: number;
  /** Page count per edition language, when editions differ. */
  pagesByLang?: Partial<Record<ArtifactLang, number>>;
  releaseDate?: string;
  description?: string;
  version?: string;
  /** Edition languages available for this object. */
  languages?: ArtifactLang[];
  /**
   * Explicit manifestations when not the default
   * (publication → pdf, extra → banner).
   */
  manifestations?: ArtifactManifestation[];
  /**
   * Canonical Papers → Vekon link (publication only).
   * Inverse: relatedPublication(banner).
   */
  relatedBannerId?: string;
  /** Banner used as cover art (temporary stand-in). */
  cover?: string;
  /** Cover per edition language, when editions differ (falls back to English, then `cover`). */
  coverByLang?: Partial<Record<ArtifactLang, string>>;
  /** Avatar overlaid on cover (temporary stand-in). */
  avatar?: string;
  /** PDF per edition language (falls back to English). */
  downloads?: Partial<Record<ArtifactLang, string>>;
  /** Printed edition viewer (sheets as designed), e.g. "/edition/009". */
  edition?: string;
  /** Theme tags shown on the featured card (i18n keys). */
  themes?: MessageKey[];
  /** Works cited, shown under the themes (i18n keys). */
  references?: MessageKey[];
  /** Cover is a painting/photo, not pixel art: draw it smooth. */
  smoothCover?: boolean;
  /** Light cover (open sky): no dark veil over it. */
  lightCover?: boolean;
  /** Paper-white cover with its own lettering (a book's cover): no veil and no kind label over it. */
  paperCover?: boolean;
  /** Tighter crop of the cover for small tiles (releases, collection). */
  thumb?: string;
  /** Looping silent video over the featured cover (still with reduced motion). */
  coverVideo?: string;
};

/** Object 001 (internal 009): three sheets, one edition per site language. */
export const FIRST_THING_LANGS: ArtifactLang[] = [
  "en",
  "pt",
  "es",
  "fr",
  "it",
  "de",
  "ja",
  "ko",
  "zh-CN",
  "zh-TW",
];

export const FIRST_THING_DOWNLOADS: Partial<Record<ArtifactLang, string>> = {
  en: withBase("/downloads/first-thing-001-en.pdf"),
  pt: withBase("/downloads/first-thing-001-pt.pdf"),
  es: withBase("/downloads/first-thing-001-es.pdf"),
  fr: withBase("/downloads/first-thing-001-fr.pdf"),
  it: withBase("/downloads/first-thing-001-it.pdf"),
  de: withBase("/downloads/first-thing-001-de.pdf"),
  ja: withBase("/downloads/first-thing-001-ja.pdf"),
  ko: withBase("/downloads/first-thing-001-ko.pdf"),
  "zh-CN": withBase("/downloads/first-thing-001-zh-CN.pdf"),
  "zh-TW": withBase("/downloads/first-thing-001-zh-TW.pdf"),
};

/** Object 002 (internal 010): a 105-page book, in Portuguese and English. */
export const ONE_EIGHTY_LANGS: ArtifactLang[] = ["pt", "en"];

export const ONE_EIGHTY_PAGES: Partial<Record<ArtifactLang, number>> = { pt: 109, en: 111 };

/** The book's own cover, recomposed as a square: one per edition language. */
export const ONE_EIGHTY_COVERS: Partial<Record<ArtifactLang, string>> = {
  pt: withBase("/covers/010-noites-capa-pt.png"),
  en: withBase("/covers/010-noites-capa-en.png"),
};

export const ONE_EIGHTY_DOWNLOADS: Partial<Record<ArtifactLang, string>> = {
  pt: withBase("/downloads/cento-e-oitenta-noites-002-pt.pdf?v=38"),
  en: withBase("/downloads/one-hundred-and-eighty-nights-002-en.pdf?v=14"),
};

/** Object 003 (internal 011): an 84-page book (83 in English), in Portuguese and English. */
export const UNDERWATER_LANGS: ArtifactLang[] = ["pt", "en"];

export const UNDERWATER_PAGES: Partial<Record<ArtifactLang, number>> = { pt: 84, en: 83 };

export const UNDERWATER_COVERS: Partial<Record<ArtifactLang, string>> = {
  pt: withBase("/covers/011-debaixo-dagua-capa-pt.png?v=2"),
  en: withBase("/covers/011-underwater-capa-en.png?v=2"),
};

export const UNDERWATER_DOWNLOADS: Partial<Record<ArtifactLang, string>> = {
  pt: withBase("/downloads/debaixo-dagua-003-pt.pdf?v=16"),
  en: withBase("/downloads/underwater-003-en.pdf?v=17"),
};

export const featuredArtifact: Artifact = {
  id: "001",
  slug: "youre-not-depressed",
  number: "001",
  title: "YOU'RE NOT DEPRESSED",
  subtitle: "YOU'RE JUST JOBLESS",
  type: "booklet",
  kind: "essay",
  status: "available",
  price: 7,
  currency: "BRL",
  format: "PDF",
  pages: 8,
  releaseDate: "26.10.26",
  version: "1.0",
  languages: ["en", "pt"],
  description:
    "Chapter one of a week that never clocks in. Eight pages on the gap between a mood and a calendar — mornings that feel like endings, inboxes that feel like weather, and the quiet math of being between jobs without calling it a crisis.",
  cover: withBase("/covers/001-clover2.gif"),
  avatar: withBase("/avatars/001-cat.gif"),
};

export const incubatingEgg: Artifact = {
  id: "002",
  slug: "unknown-object",
  number: "002",
  title: "UNKNOWN OBJECT",
  type: "experiment",
  kind: "booklet",
  status: "incubating",
  releaseDate: undefined,
};

/** Additional magazines — Vekon banners as covers for now. */
export const releaseArtifacts: Artifact[] = [
  {
    id: "003",
    slug: "late-shift-overpass",
    number: "003",
    title: "LATE SHIFT",
    subtitle: "OVERPASS NOTES",
    type: "booklet",
    kind: "essay",
    status: "available",
    price: 9,
    currency: "BRL",
    format: "PDF",
    pages: 12,
    releaseDate: "12.09.26",
    version: "1.0",
    languages: ["en", "pt", "es"],
    description:
      "Twelve pages from the concrete ledge after midnight. Trains below, neon above, and a notebook that only opens when the city thinks nobody is watching. Half reportage, half apology to whoever still waits for the last bus.",
    cover: withBase("/covers/003-default2.gif"),
    avatar: withBase("/avatars/003-astro.gif"),
  },
  {
    id: "004",
    slug: "violet-pasture",
    number: "004",
    title: "VIOLET HOUR",
    subtitle: "TWO SHEEP",
    type: "booklet",
    kind: "booklet",
    status: "available",
    price: 6,
    currency: "BRL",
    format: "PDF",
    pages: 6,
    releaseDate: "03.08.26",
    version: "1.0",
    languages: ["en", "pt"],
    description:
      "A short field chapter under a lavender sky. Two sheep, one fence, and the hour when the grass turns the color of bruises that heal. Six pages of quiet looking — almost a prayer, almost a joke.",
    cover: withBase("/covers/004-landscape-roxo.gif"),
    avatar: withBase("/avatars/004-baker.gif"),
  },
  {
    id: "005",
    slug: "pier-notes",
    number: "005",
    title: "PIER NOTES",
    subtitle: "LONG CAST",
    type: "booklet",
    kind: "essay",
    status: "available",
    price: 11,
    currency: "BRL",
    format: "PDF",
    pages: 16,
    releaseDate: "21.07.26",
    version: "1.0",
    languages: ["en"],
    description:
      "Sixteen pages of salt, rods, and the patience of not catching anything. Line in the water, phone in the pocket, stories from people who measure time in casts instead of clocks. A pier essay that refuses a clean ending.",
    cover: withBase("/covers/005-pier.gif"),
    avatar: withBase("/avatars/005-croc.gif"),
  },
  {
    id: "006",
    slug: "terrace-catalog",
    number: "006",
    title: "TERRACE",
    subtitle: "FROM BELOW",
    type: "booklet",
    kind: "essay",
    status: "available",
    price: 8,
    currency: "BRL",
    format: "PDF",
    pages: 10,
    releaseDate: "02.06.26",
    version: "1.0",
    languages: ["en", "pt"],
    description:
      "Skyline inventory written from under the overhang. Balconies, AC units, laundry flags — a catalog of lives stacked one floor at a time. Ten pages of looking up until your neck learns a new posture.",
    cover: withBase("/covers/006-terrace.gif"),
    avatar: withBase("/avatars/006-blazer.gif"),
  },
  {
    id: "007",
    slug: "towers-catalog",
    number: "007",
    title: "TOWERS",
    subtitle: "A FIELD CATALOG",
    type: "booklet",
    kind: "field-guide",
    status: "available",
    price: 8,
    currency: "BRL",
    format: "PDF",
    pages: 10,
    releaseDate: "18.05.26",
    version: "1.2",
    languages: ["en", "pt", "es", "fr"],
    description:
      "Soft towers, hard edges — a field guide to silhouettes that pretend to be architecture. Ten pages of naming what sticks out of the land when the light is wrong and the horizon won't stay still.",
    cover: withBase("/covers/007-towers4.gif"),
    avatar: withBase("/avatars/003-astro.gif"),
  },
  {
    id: "008",
    slug: "courtyard-gate",
    number: "008",
    title: "COURTYARD",
    subtitle: "THROUGH THE GATE",
    type: "booklet",
    kind: "booklet",
    status: "available",
    price: 7,
    currency: "BRL",
    format: "PDF",
    pages: 8,
    releaseDate: "04.05.26",
    version: "1.0",
    languages: ["en", "pt"],
    description:
      "Bars, a bicycle, and the light that still finds a way through. Eight pages from the wrong side of a gate — neighbors as silhouettes, afternoons as evidence, and the small politics of a shared courtyard.",
    cover: withBase("/covers/008-courtyard.gif"),
    avatar: withBase("/avatars/004-baker.gif"),
  },
  {
    /* Internal id stays "009" (files, accounts); the public number is 001. */
    id: "009",
    slug: "manifesto-what-remains",
    number: "001",
    title: "FIRST THING",
    subtitle: "WHAT REMAINS OF THE JOURNEY",
    type: "booklet",
    kind: "essay",
    status: "free",
    format: "PDF",
    pages: 3,
    releaseDate: "07.11.26",
    version: "1.1",
    languages: FIRST_THING_LANGS,
    manifestations: ["pdf", "banner"],
    relatedBannerId: "b004",
    description:
      "A life lasts about eighty years, but we only start remembering it around seven. This manifesto does that arithmetic and asks what to do with the time that is left.",
    cover: withBase("/covers/009-pasture.gif"),
    avatar: withBase("/avatars/009-heron-seal.png"),
    downloads: FIRST_THING_DOWNLOADS,
    edition: withBase("/edition/001"),
    themes: ["theme.time", "theme.memory", "theme.choice", "theme.self"],
    references: ["ref.augustine", "ref.seneca"],
  },
  {
    /* Public number 002. Editions in Portuguese and English. */
    id: "010",
    slug: "cento-e-oitenta-noites",
    number: "002",
    title: "180 NOITES",
    subtitle: "PESSOAS E ESCOLHAS COMO SISTEMAS",
    type: "booklet",
    kind: "essay",
    status: "free",
    format: "PDF",
    pages: 109,
    pagesByLang: ONE_EIGHTY_PAGES,
    releaseDate: "16.12.26",
    version: "1.0",
    languages: ONE_EIGHTY_LANGS,
    description:
      "Quase todo mundo já prometeu a si mesmo escrever toda noite, ir à academia, estudar francês. O que acontece numa noite, e na seguinte, e na outra, para que uma pessoa quase sempre leve adiante o que se propôs, e outra quase nunca? Este livro olha para cada pessoa como um sistema, sem tirar dela a escolha.",
    /* The book's cover as a square; Portuguese by default, English for every other language. */
    cover: withBase("/covers/010-noites-capa-pt.png"),
    coverByLang: ONE_EIGHTY_COVERS,
    smoothCover: true,
    paperCover: true,
    avatar: withBase("/avatars/009-heron-seal.png"),
    /* Portuguese and English; every other language gets the English one. */
    downloads: ONE_EIGHTY_DOWNLOADS,
    edition: withBase("/edition/002"),
    themes: ["theme.habit", "theme.choice", "theme.freeWill", "theme.systems"],
    references: ["ref.granovetter", "ref.polya", "ref.homer", "ref.sapolsky"],
  },
  {
    /* Public number 003. Editions in Portuguese and English; every other language gets the English one. */
    id: "011",
    slug: "debaixo-dagua",
    number: "003",
    title: "DEBAIXO D'ÁGUA",
    subtitle: "O QUE NINGUÉM VÊ, E O QUE SE PODE FAZER COM ISSO",
    type: "booklet",
    kind: "essay",
    status: "free",
    format: "PDF",
    pages: 84,
    releaseDate: "18.12.26",
    version: "1.5",
    languages: UNDERWATER_LANGS,
    pagesByLang: UNDERWATER_PAGES,
    description:
      "Há vidas difíceis por razões que não vão embora: uma doença, uma dívida, alguém da família que adoece junto. A pergunta aqui não é como ser feliz, mas o que fazer com uma vida que vai continuar difícil.",
    /* The book's cover as a square; Portuguese by default, English for every other language. */
    cover: withBase("/covers/011-debaixo-dagua-capa-pt.png?v=2"),
    coverByLang: UNDERWATER_COVERS,
    smoothCover: true,
    paperCover: true,
    /* No avatar: the cover's own seal sits bottom right, where the avatar would go. */
    downloads: UNDERWATER_DOWNLOADS,
    edition: withBase("/edition/003"),
    themes: ["theme.acceptance", "theme.suffering", "theme.compassion", "theme.attention"],
    references: ["ref.huxley", "ref.linehan", "ref.hayes", "ref.shantideva", "ref.ghazali"],
  },
  {
    /* Public number 004. Coming soon: cover, title and description only. */
    id: "012",
    slug: "comportamento-como-sistema",
    number: "004",
    title: "COMPORTAMENTO COMO SISTEMA",
    type: "booklet",
    kind: "essay",
    status: "incubating",
    format: "PDF",
    languages: ["pt"],
    description:
      "Uma partida de xadrez é um sistema fechado: as peças, as casas e as regras estão escritas, e cada lance muda a posição. Fora do tabuleiro, nada disso vem dado. Este livro parte do xadrez para perguntar como descrever o sistema em que um comportamento acontece, e o que muda quando se sabe em que posição se está.",
    cover: withBase("/covers/012-comportamento-capa-pt.png"),
    smoothCover: true,
    paperCover: true,
    /* No avatar: the cover's own seal sits bottom right, where the avatar would go. */
  },
];

/** Banner / asset extras — not publications; counted separately. */
export const extraArtifacts: Artifact[] = [
  {
    id: "b004",
    slug: "banner-pasture-dusk",
    number: "004",
    title: "PASTURE / DUSK",
    type: "wallpaper",
    kind: "extra",
    status: "available",
    format: "PNG",
    releaseDate: "22.04.26",
    version: "1.0",
    languages: ["en"],
    description: "Wide pasture still — dusk light, fence line, three silhouettes.",
    cover: withBase("/covers/009-pasture.gif"),
  },
  {
    id: "b006",
    slug: "banner-terrace-edge",
    number: "006",
    title: "TERRACE EDGE",
    type: "wallpaper",
    kind: "extra",
    status: "available",
    format: "PNG",
    releaseDate: "02.06.26",
    version: "1.0",
    languages: ["en"],
    description: "Under-overhang crop — balconies stacked against evening sky.",
    cover: withBase("/covers/006-terrace.gif"),
  },
  {
    id: "b011",
    slug: "banner-night-walk",
    number: "011",
    title: "NIGHT WALK",
    type: "wallpaper",
    kind: "extra",
    status: "available",
    format: "PNG",
    releaseDate: "12.09.26",
    version: "1.0",
    languages: ["en"],
    description: "Overpass night still — neon spill, empty lane, long walk home.",
    cover: withBase("/covers/003-default2.gif"),
  },
];

/**
 * Objects that are live on the site. The others stay defined here (and in git)
 * so they can come back by adding their id.
 */
const PUBLISHED_IDS = new Set(["009", "010", "011", "012"]);
const PUBLISHED_EXTRAS = new Set(["b004"]);

/** Publications shown in Gallery / Releases. */
export const catalogArtifacts: Artifact[] = [featuredArtifact, ...releaseArtifacts].filter((a) =>
  PUBLISHED_IDS.has(a.id),
);

/** Extras that belong to published objects. */
export const publishedExtras: Artifact[] = extraArtifacts.filter((a) => PUBLISHED_EXTRAS.has(a.id));

/** Everything that can sit in a Collection (objects + extras). */
export const collectibleArtifacts: Artifact[] = [
  ...catalogArtifacts,
  ...publishedExtras,
];

/** Announced, not out yet: no download, no edition, no buttons. */
export function isComingSoon(artifact: Artifact) {
  return artifact.status === "incubating";
}

export function isPublication(artifact: Artifact) {
  return artifact.kind !== "extra";
}

export function isExtra(artifact: Artifact) {
  return artifact.kind === "extra";
}

/** Default: publication → pdf; banner/extra → banner. Override via `manifestations`. */
export function effectiveManifestations(
  artifact: Artifact,
): ArtifactManifestation[] {
  if (artifact.manifestations?.length) return artifact.manifestations;
  return isExtra(artifact) ? ["banner"] : ["pdf"];
}

export function hasManifestation(
  artifact: Artifact,
  kind: ArtifactManifestation,
) {
  return effectiveManifestations(artifact).includes(kind);
}

/** Publication → linked Vekon banner (canonical relatedBannerId). */
export function relatedBanner(
  artifact: Artifact,
  extras: Artifact[] = extraArtifacts,
): Artifact | undefined {
  if (!artifact.relatedBannerId) return undefined;
  return extras.find((e) => e.id === artifact.relatedBannerId);
}

/** Banner → publication that points at it (inverse of relatedBannerId). */
export function relatedPublication(
  banner: Artifact,
  publications: Artifact[] = catalogArtifacts,
): Artifact | undefined {
  return publications.find((p) => p.relatedBannerId === banner.id);
}

/** Highest object number that can be read — default featured on open. Coming-soon objects are skipped. */
export function latestArtifact(
  artifacts: Artifact[] = catalogArtifacts,
): Artifact {
  const ready = artifacts.filter((a) => a.status !== "incubating");
  return [...(ready.length ? ready : artifacts)].sort((a, b) =>
    b.number.localeCompare(a.number, undefined, { numeric: true }),
  )[0]!;
}

export function formatPrice(artifact: Artifact) {
  if (artifact.status === "free") return "FREE";
  if (artifact.status === "incubating") return "SOON";
  if (artifact.price == null) return "—";
  if ((artifact.currency ?? "BRL") === "BRL") return `R$ ${artifact.price}`;
  return `US$ ${artifact.price.toFixed(2)}`;
}

export function kindLabel(kind: ArtifactKind): string {
  switch (kind) {
    case "essay":
      return "ESSAY";
    case "field-guide":
      return "FIELD GUIDE";
    case "extra":
      return "BANNER";
    default:
      return "BOOKLET";
  }
}

export function openActionLabel(kind: ArtifactKind): string {
  switch (kind) {
    case "essay":
      return "READ";
    case "field-guide":
      return "OPEN GUIDE";
    case "extra":
      return "DOWNLOAD ↓";
    default:
      return "VIEW";
  }
}

export function downloadActionLabel(kind: ArtifactKind): string {
  switch (kind) {
    case "essay":
      return "EDITION ↓";
    case "field-guide":
      return "PDF ↓";
    case "extra":
      return "DOWNLOAD ↓";
    default:
      return "PDF ↓";
  }
}

/** Cover for a site language: that edition's, else the English one, else the default. */
export function artifactCover(artifact: Artifact, language: string): string | undefined {
  return (
    artifact.coverByLang?.[language as ArtifactLang] ?? artifact.coverByLang?.en ?? artifact.cover
  );
}
