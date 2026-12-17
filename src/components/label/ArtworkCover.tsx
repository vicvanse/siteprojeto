"use client";

import { artifactCover, type Artifact } from "@/data/artifacts";
import { useLanguage } from "@/components/LanguageProvider";
import { kindKey } from "@/lib/i18n";
import { withBase } from "@/lib/base-path";

type Props = {
  artifact: Artifact;
  /** Compact release tile vs featured mount. */
  size?: "featured" | "release";
};

/**
 * Banner-as-cover + avatar overlay.
 * Native <img> + pixelated rendering — Next/Image re-encode blurs pixel banners.
 */
export function ArtworkCover({ artifact, size = "featured" }: Props) {
  const { t, language } = useLanguage();
  const cover = artifactCover(artifact, language);
  const isGuide = artifact.kind === "field-guide";
  const label = t(kindKey(artifact.kind));
  const hasCover = Boolean(cover);
  const avatarPx = 72;
  const showAvatar = size === "featured";

  return (
    <div
      className={`artwork artwork--${size}${hasCover ? " artwork--media" : ""}${isGuide ? " artwork--guide" : ""}${artifact.smoothCover ? " artwork--smooth" : ""}${artifact.lightCover ? " artwork--light" : ""}${artifact.paperCover ? " artwork--paper" : ""}`}
      aria-hidden
    >
      {cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="artwork__cover"
          src={size === "release" && artifact.thumb ? artifact.thumb : cover}
          alt=""
          draggable={false}
          decoding="async"
          {...(size === "featured" ? { fetchPriority: "high" as const } : {})}
        />
      ) : null}

      {size === "featured" && artifact.coverVideo ? (
        <video
          key={artifact.coverVideo}
          className="artwork__cover artwork__video"
          src={artifact.coverVideo}
          poster={cover}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
        />
      ) : null}

      <div className="artwork__veil" />

      {isGuide ? (
        <span className="artwork__kind-mark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBase("/vekon-guides-icon.png")}
            alt=""
            width={28}
            height={28}
            draggable={false}
            decoding="async"
          />
          <span className="artwork__code">{label}</span>
        </span>
      ) : (
        <span className="artwork__code">{label}</span>
      )}

      {showAvatar ? (
        artifact.avatar ? (
          <span className="artwork__avatar">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={artifact.avatar}
              alt=""
              width={avatarPx}
              height={avatarPx}
              draggable={false}
              decoding="async"
            />
          </span>
        ) : (
          <span className="artwork__glyph">{artifact.number.slice(-2)}</span>
        )
      ) : null}
    </div>
  );
}
