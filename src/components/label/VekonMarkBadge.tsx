"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { withBase } from "@/lib/base-path";

/** Films leads to its label; Life to the Vekon home, which presents the projects. */
const VEKON_HOME = "https://www.vekonlife.com/";
const FILMS_HOME = "https://www.vekonlife.com/films";

/**
 * Footer marks — the sibling labels: Films (wine) beside Life (black), each with what it is.
 */
export function VekonMarkBadge() {
  const { t } = useLanguage();

  return (
    <aside className="vekon-marks" aria-label="Vekon">
      <a href={FILMS_HOME} className="vekon-mark vekon-mark--films">
        <div className="vekon-mark__plate vekon-mark__plate--films">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="vekon-mark__glyph"
            src={withBase("/vekon-films-icon.png")}
            alt=""
            width={72}
            height={72}
            draggable={false}
            decoding="async"
          />
        </div>
        <p className="vekon-mark__caption">
          <span className="vekon-mark__caption-line">Films</span>
          <span className="vekon-mark__caption-line vekon-mark__caption-line--soft">
            {t("filmsKind")}
          </span>
        </p>
      </a>

      <a href={VEKON_HOME} className="vekon-mark vekon-mark--life">
        <div className="vekon-mark__plate vekon-mark__plate--life">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="vekon-mark__glyph"
            src={withBase("/vekon-life-icon.png")}
            alt=""
            width={72}
            height={72}
            draggable={false}
            decoding="async"
          />
        </div>
        <p className="vekon-mark__caption">
          <span className="vekon-mark__caption-line">Life</span>
          <span className="vekon-mark__caption-line vekon-mark__caption-line--soft">
            {t("lifeKind")}
          </span>
        </p>
      </a>
    </aside>
  );
}
