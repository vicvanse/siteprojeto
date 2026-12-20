"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import type { Artifact, ArtifactLang } from "@/data/artifacts";
import {
  formatPrice,
  hasManifestation,
  isComingSoon,
  relatedBanner,
} from "@/data/artifacts";
import { useAccess } from "@/components/AccessProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { useViewMode } from "@/components/ViewModeProvider";
import { PENDING_GET_KEY } from "./pending-get";
import { artifactDescriptionKey, artifactSubtitleKey, localizedTitle } from "@/lib/i18n";
import { ArtifactFrame } from "./ArtifactFrame";
import { ArtworkCover } from "./ArtworkCover";
import { PanelHud } from "./Hud";
import { announceAcquired } from "./AcquireEffect";
import { ViewportTools } from "./ViewportTools";

type Props = {
  artifact: Artifact;
  /** Collection desktop: unavailable object — black panel, B&W art, Gallery CTAs. */
  variant?: "default" | "missing";
};

export function FeaturedObject({ artifact, variant = "default" }: Props) {
  const { t, language } = useLanguage();
  const { authenticated, openOverlay, claim, owns } = useAccess();
  const { setMode } = useViewMode();

  /* Not signed in: go to Collection and ask for login; remember the object
     so it is focused there after the magic link brings the user back. */
  const handleGet = () => {
    if (authenticated) return; // checkout comes here once payments exist
    try {
      localStorage.setItem(PENDING_GET_KEY, artifact.id);
    } catch {}
    setMode("collection");
    window.scrollTo({ top: 0 });
    openOverlay("form");
  };
  const titleRef = useRef<HTMLDivElement>(null);
  const [titleH, setTitleH] = useState(0);
  const missing = variant === "missing";
  const descKey = artifactDescriptionKey(artifact.id);
  const description = descKey ? t(descKey) : artifact.description;
  /* Same objects as before (those with a Vekon manifestation), Papers row only. */
  const showManifestations =
    hasManifestation(artifact, "banner") && Boolean(relatedBanner(artifact));
  const subKey = artifactSubtitleKey(artifact.id);
  const subtitle = subKey ? t(subKey) : artifact.subtitle;
  const freeDownload =
    artifact.status === "free" && artifact.downloads
      ? (artifact.downloads[language as ArtifactLang] ?? artifact.downloads.en)
      : undefined;
  const pageCount =
    artifact.pagesByLang?.[language as ArtifactLang] ?? artifact.pagesByLang?.en ?? artifact.pages ?? 0;
  const soon = isComingSoon(artifact);
  const plaques = soon
    ? [`PDF`, t("soon")]
    : [
        `PDF`,
        `${String(pageCount).padStart(2, "0")} ${t("pages")}`,
        artifact.releaseDate ?? "—",
      ];

  useLayoutEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    const sync = () => setTitleH(Math.round(el.getBoundingClientRect().height));
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, [artifact.id, artifact.title, artifact.subtitle]);

  return (
    <section
      id="viewport"
      className={`viewport${missing ? " viewport--missing" : ""}`}
      aria-labelledby="featured-title"
    >
      <div className="viewport__panel">
        <PanelHud artifact={artifact} />
        <p className="viewport__id">
          <span className="object-id-pill">
            Papers / {artifact.number}
          </span>
        </p>

        <div className="viewport__stage">
          <div className="viewport__mount">
            <div className="viewport__frame">
              <ArtifactFrame
                objectId={artifact.number}
                coords="X 0.42 · Y 0.31"
                plaques={plaques}
              >
                <ArtworkCover artifact={artifact} size="featured" />
              </ArtifactFrame>

            </div>
          </div>

          <div
            className="object-stack"
            style={
              titleH > 0
                ? ({ ["--title-h"]: `${titleH}px` } as CSSProperties)
                : undefined
            }
          >
            <span className="object-stack__foil" aria-hidden />

            <div className="object-stack__title" ref={titleRef}>
              <h1 id="featured-title" className="object-stack__heading">
                {localizedTitle(t, artifact)}
              </h1>
              {subtitle ? (
                <p className="object-stack__sub">{subtitle}</p>
              ) : null}
            </div>

            <div className="object-stack__leg" aria-hidden />

            <div className="object-stack__body">
              {description ? (
                <p className="object-stack__desc">{description}</p>
              ) : null}
              <div className="object-stack__acquire">
                <span className="price-chip">
                  {soon ? t("soon") : artifact.status === "free" ? t("free") : formatPrice(artifact)}
                </span>
                {soon ? null : freeDownload ? (
                  <a
                    className="read-btn"
                    href={freeDownload}
                    target="_blank"
                    rel="noopener"
                    download={artifact.edition ? undefined : ""}
                    onClick={() => {
                      /* Signed in: the free object also joins the Collection. */
                      if (authenticated) {
                        const isNew = !owns(artifact.id);
                        void claim(artifact.id);
                        if (isNew) announceAcquired(artifact);
                      }
                    }}
                  >
                    {t("get")}
                  </a>
                ) : (
                  <button type="button" className={artifact.edition || freeDownload ? "read-btn" : "get-btn"} onClick={handleGet}>
                    {t("get")}
                  </button>
                )}
                {soon ? null : artifact.edition ? (
                  <a className="get-btn" href={artifact.edition}>
                    {t("read")}
                  </a>
                ) : freeDownload ? (
                  /* No page-by-page edition: READ opens the PDF in the browser. */
                  <a className="get-btn" href={freeDownload} target="_blank" rel="noopener">
                    {t("read")}
                  </a>
                ) : null}
              </div>

              {/* Manifestations: the Papers booklet only. The Vekon banner row
                  (an asset in the app) is out until that work resumes. */}
              {showManifestations ? (
                <div
                  className="manifestations"
                  role="group"
                  aria-label={t("manifestations")}
                >
                  <p className="manifestations__label">{t("manifestations")}</p>
                  <div className="manifestations__row">
                    <span className="manifestations__channel">
                      {t("manifestations.papers")}
                    </span>
                    <span className="manifestations__item">
                      {t("manifestations.pdfBooklet")}
                    </span>
                    <span className="manifestations__meta">
                      {pageCount} {t("pages").toLowerCase()}
                    </span>
                  </div>
                </div>
              ) : null}

              {artifact.themes?.length || artifact.references?.length ? (
                <div className="cx-themes">
                  {artifact.themes?.length ? (
                    <div className="cx-themes__row">
                      <span className="cx-themes__label">{t("themes")}</span>
                      <div className="cx-themes__list">
                        {artifact.themes.map((key) => (
                          <span key={key} className="cx-themes__tag">
                            {t(key)}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}
                  {artifact.references?.length ? (
                    <div className="cx-themes__row">
                      <span className="cx-themes__label">{t("references")}</span>
                      <div className="cx-themes__ref">
                        {artifact.references.map((key) => (
                          <span key={key}>{t(key)}</span>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <ViewportTools />
      </div>
    </section>
  );
}
