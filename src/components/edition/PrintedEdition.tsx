"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Loupe } from "./Loupe";
import "./edition.css";
import { withBase } from "@/lib/base-path";

type EditionLang = "en" | "pt" | "es" | "fr" | "it" | "de" | "ja" | "ko" | "zh-CN" | "zh-TW";

/** Bump when the sheet images change, so no browser keeps an older copy. */
const EDITION_REV = "2026-12-13";

const LANG_LABEL: Partial<Record<EditionLang, string>> = { "zh-CN": "简", "zh-TW": "繁" };

const LANG_NAME: Record<EditionLang, string> = {
  en: "English",
  pt: "Português",
  es: "Español",
  fr: "Français",
  it: "Italiano",
  de: "Deutsch",
  ja: "日本語",
  ko: "한국어",
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
};
type Mode = "spreads" | "sequence";

type Props = {
  /** Folder under /public/editions, e.g. "009". */
  id: string;
  /** Public object number shown in the bar (defaults to the folder id). */
  number?: string;
  title: string;
  /** Number of sheets/pages, or one count per language when editions differ. */
  sheets: number | Partial<Record<EditionLang, number>>;
  /** Edition languages that have page images. */
  langs: EditionLang[];
  /** PDF per language, offered as download. */
  downloads?: Partial<Record<EditionLang, string>>;
  /** "sheet" (Roman numerals, loose sheets) or "page" (a book: 1, 2, 3…). */
  unit?: "sheet" | "page";
  /** Paper size shown under each sheet; null hides it. */
  format?: string | null;
  /** Image files: low-res for reading, high-res for the loupe. */
  ext?: { lo: string; hd: string };
  /** Pixel size of the low-res images, so lazy pages keep their place. */
  size?: [number, number];
  /** Cache-busting revision for this edition's images. */
  rev?: string;
};

const COPY: Record<
  EditionLang,
  {
    edition: string;
    sheet: string;
    page: string;
    spreads: string;
    sequence: string;
    note: string;
    pdf: string;
    back: string;
  }
> = {
  en: {
    edition: "Printed edition",
    sheet: "Sheet",
    page: "Page",
    spreads: "Spreads",
    sequence: "Sequence",
    note: "Hover a sheet to magnify it and scroll to change the zoom. On a phone, touch and hold. This is the edition exactly as printed.",
    pdf: "PDF ↓",
    back: "← Papers",
  },
  pt: {
    edition: "Edição impressa",
    sheet: "Folha",
    page: "Página",
    spreads: "Lado a lado",
    sequence: "Sequência",
    note: "Passe o mouse sobre a folha para ampliar e role para mudar o aumento. No celular, toque e segure. Esta é a edição exatamente como impressa.",
    pdf: "PDF ↓",
    back: "← Papers",
  },
  es: {
    edition: "Edición impresa",
    sheet: "Hoja",
    page: "Página",
    spreads: "Lado a lado",
    sequence: "Secuencia",
    note: "Pasa el cursor sobre una hoja para ampliarla y desplázate para cambiar el aumento. En el móvil, mantén pulsado. Esta es la edición tal como se imprimió.",
    pdf: "PDF ↓",
    back: "← Papers",
  },
  fr: {
    edition: "Édition imprimée",
    sheet: "Feuille",
    page: "Page",
    spreads: "Côte à côte",
    sequence: "Séquence",
    note: "Survolez une feuille pour l’agrandir et faites défiler pour changer le grossissement. Sur téléphone, appuyez longuement. Voici l’édition telle qu’elle a été imprimée.",
    pdf: "PDF ↓",
    back: "← Papers",
  },
  it: {
    edition: "Edizione stampata",
    sheet: "Foglio",
    page: "Pagina",
    spreads: "Affiancati",
    sequence: "Sequenza",
    note: "Passa il mouse su un foglio per ingrandirlo e scorri per cambiare lo zoom. Sul telefono, tieni premuto. Questa è l’edizione esattamente come stampata.",
    pdf: "PDF ↓",
    back: "← Papers",
  },
  de: {
    edition: "Gedruckte Ausgabe",
    sheet: "Blatt",
    page: "Seite",
    spreads: "Nebeneinander",
    sequence: "Folge",
    note: "Fahre mit der Maus über ein Blatt, um es zu vergrößern, und scrolle, um den Zoom zu ändern. Auf dem Telefon gedrückt halten. Dies ist die Ausgabe genau wie gedruckt.",
    pdf: "PDF ↓",
    back: "← Papers",
  },
  ja: {
    edition: "印刷版",
    sheet: "シート",
    page: "ページ",
    spreads: "見開き",
    sequence: "順番",
    note: "シートにカーソルを合わせると拡大し、スクロールで倍率を変えられます。スマートフォンでは長押ししてください。印刷されたとおりの版です。",
    pdf: "PDF ↓",
    back: "← Papers",
  },
  ko: {
    edition: "인쇄판",
    sheet: "장",
    page: "쪽",
    spreads: "나란히",
    sequence: "순서대로",
    note: "장 위에 마우스를 올리면 확대되고, 스크롤하면 배율이 바뀝니다. 휴대폰에서는 길게 누르세요. 인쇄된 그대로의 판입니다.",
    pdf: "PDF ↓",
    back: "← Papers",
  },
  "zh-CN": {
    edition: "印刷版",
    sheet: "页",
    page: "页",
    spreads: "并排",
    sequence: "顺序",
    note: "将鼠标移到页面上即可放大，滚动可调整倍率。在手机上请长按。这是与印刷完全一致的版本。",
    pdf: "PDF ↓",
    back: "← Papers",
  },
  "zh-TW": {
    edition: "印刷版",
    sheet: "頁",
    page: "頁",
    spreads: "並排",
    sequence: "順序",
    note: "將滑鼠移到頁面上即可放大，捲動可調整倍率。在手機上請長按。這是與印刷完全一致的版本。",
    pdf: "PDF ↓",
    back: "← Papers",
  },
};

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/** Sheets as designed (page images), side by side or in sequence. */
export function PrintedEdition({
  id,
  number,
  title,
  sheets,
  langs,
  downloads,
  unit = "sheet",
  format = "A4",
  ext = { lo: "jpg", hd: "webp" },
  size,
  rev = EDITION_REV,
}: Props) {
  const { language } = useLanguage();
  const [lang, setLang] = useState<EditionLang>(
    langs.includes("en") ? "en" : (langs[0] ?? "en"),
  );
  const [mode, setMode] = useState<Mode>("spreads");
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  /* Close the language menu on an outside click or Escape. */
  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!langRef.current?.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    const wanted = (fromUrl ?? language) as EditionLang;
    if (langs.includes(wanted)) setLang(wanted);
  }, [language, langs]);

  const c = COPY[lang];
  const count = typeof sheets === "number" ? sheets : (sheets[lang] ?? sheets.en ?? 0);
  const pages = Array.from({ length: count }, (_, i) => i + 1);
  const src = (n: number) => withBase(`/editions/${id}/${lang}-${n}.${ext.lo}?v=${rev}`);
  const book = unit === "page";
  const word = book ? c.page : c.sheet;
  const num = (n: number) => (book ? String(n) : ROMAN[n - 1]);
  const pdf = downloads?.[lang] ?? downloads?.en;

  return (
    <div className="edition">
      <header className="edition__bar">
        <div className="edition__left">
          <a className="edition__btn edition__back" href={withBase("/")}>
            {c.back}
          </a>
          <p className="edition__id">
            <span className="edition__dot" aria-hidden />
            <b>Object / {number ?? id}</b> · {title} · {c.edition}
          </p>
        </div>
        <span className="edition__brand-spacer" aria-hidden />
        <div className="edition__controls">
          {langs.length > 1 ? (
            <div className="edition__lang" ref={langRef}>
              <button
                type="button"
                className="edition__btn edition__lang-btn"
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                aria-label={`Language: ${LANG_NAME[lang]}`}
                onClick={() => setLangOpen((o) => !o)}
              >
                <span lang={lang}>{LANG_LABEL[lang] ?? lang.toUpperCase()}</span>
                <span className="edition__lang-caret" aria-hidden>
                  ▾
                </span>
              </button>
              {langOpen ? (
                <ul className="edition__lang-menu" role="listbox" aria-label="Language">
                  {langs.map((l) => (
                    <li key={l}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={lang === l}
                        lang={l}
                        onClick={() => {
                          setLang(l);
                          setLangOpen(false);
                        }}
                      >
                        <b>{LANG_LABEL[l] ?? l.toUpperCase()}</b>
                        <span>{LANG_NAME[l]}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
          <div className="edition__seg edition__seg--mode" role="group" aria-label="View">
            <button
              type="button"
              aria-pressed={mode === "spreads"}
              onClick={() => setMode("spreads")}
            >
              {c.spreads}
            </button>
            <button
              type="button"
              aria-pressed={mode === "sequence"}
              onClick={() => setMode("sequence")}
            >
              {c.sequence}
            </button>
          </div>
          {pdf ? (
            <a className="edition__btn edition__btn--dark" href={pdf} download>
              {c.pdf}
            </a>
          ) : null}
        </div>
      </header>

      <main className={`edition__stage${book ? " edition__stage--book" : ""}`} data-mode={mode}>
        {pages.map((n) => (
          <figure key={n} className="edition__sheet">
            <Loupe
              className="edition__page"
              hd={withBase(`/editions/${id}/${lang}-${n}-hd.${ext.hd}?v=${rev}`)}
              lo={src(n)}
              label={`${word} ${num(n)}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src(n)}
                alt={`${title}, ${word} ${num(n)}`}
                draggable={false}
                width={size?.[0]}
                height={size?.[1]}
                loading={n <= 4 ? "eager" : "lazy"}
                decoding="async"
              />
            </Loupe>
            <figcaption className="edition__cap">
              <span>
                {word} {num(n)} / {num(count)}
              </span>
              {format ? <span>{format}</span> : null}
            </figcaption>
          </figure>
        ))}
      </main>
      <p className="edition__note">{c.note}</p>

    </div>
  );
}
