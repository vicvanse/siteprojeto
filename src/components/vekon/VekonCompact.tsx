import type { ReactNode } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { LivingDial } from "@/components/vekon/LivingDial";
import { withBase } from "@/lib/base-path";
import "./vekon-compact.css";

type Props = {
  /** Today's date and "Vekon · Day N". */
  date: ReactNode;
  lang: ReactNode;
  /** The bars and "358/365 · 2026". */
  code: ReactNode;
  /** Marks the visit, so Papers and Life play the entrance. */
  onDoor: () => void;
};

/**
 * Small laptops and tablets: the desktop home (Living Ring and three doors)
 * drawn to fit one screen in these windows. Own markup and own CSS
 * (vekon-compact.css), so it doesn't fight the mobile and desktop layers of
 * vekon-home.css; the ranges where it replaces them are in that file.
 */
export function VekonCompact({ date, lang, code, onDoor }: Props) {
  const { t } = useLanguage();
  /* The sentence and the answer are split by a line break in the copy. */
  const [head, tail] = t("home.body").split("\n");

  const doors = [
    {
      id: "papers",
      name: "Papers",
      icon: "/vekon-home-icon.png",
      kind: t("home.papers.label"),
      body: t("home.papers.body"),
      actions: [{ label: t("home.papers.open"), href: withBase("/"), arrow: true, door: true }],
    },
    {
      id: "life",
      name: "Life",
      icon: "/vekon-life-icon.png",
      kind: t("home.life.label"),
      body: t("home.life.body"),
      actions: [
        { label: t("home.life.learn"), href: "/landing", arrow: false, door: true },
        { label: t("home.life.enter"), href: "/auth/login", arrow: true, door: false },
      ],
    },
    {
      id: "films",
      name: "Films",
      icon: "/vekon-films-icon.png",
      kind: t("home.films.label"),
      body: t("home.films.body"),
      actions: [{ label: t("home.films.open"), href: "/films", arrow: true, door: false }],
    },
  ];

  return (
    <div className="vcp">
      <header className="vcp-bar">
        {date}
        <div className="vcp-bar__end">
          <nav className="vcp-nav" aria-label="Vekon">
            <a onClick={onDoor} href={withBase("/")}>Papers</a>
            <a onClick={onDoor} href="/landing">Life</a>
            <a href="/films">Films</a>
          </nav>
          {lang}
        </div>
      </header>

      <div className="vcp-main">
        <section className="vcp-hero" aria-label="Vekon">
          <div className="vcp-top" aria-hidden>
            <span className="vcp-pill">INDEX / 000</span>
            {code}
          </div>
          <div className="vcp-stage">
            <div className="vcp-text">
              <h1>{t("home.title")}</h1>
              <p className="vcp-say">{head}</p>
              {tail ? <p className="vcp-tail">{tail}</p> : null}
            </div>
            <div className="vcp-ring">
              <LivingDial />
            </div>
          </div>
        </section>

        <section className="vcp-doors" aria-label={t("home.projects")}>
          {doors.map((door) => (
            <article key={door.id} className={`vcp-door vcp-door--${door.id}${door.actions.length > 1 ? " vcp-door--two" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="vcp-icon" src={withBase(door.icon)} alt="" width={76} height={76} draggable={false} />
              <div className="vcp-head">
                <p className="vcp-kind">{door.kind}</p>
                <h2>
                  <span>Vekon:</span> {door.name}
                </h2>
              </div>
              <p className="vcp-body">{door.body}</p>
              <div className="vcp-actions">
                {door.actions.map((a) => (
                  <a key={a.href} className="vcp-btn" href={a.href} aria-label={a.label} onClick={a.door ? onDoor : undefined}>
                    <span className="vcp-btn__full">{a.label}</span>
                    {/* Beside the name there is room for the verb only. */}
                    <span className="vcp-btn__short">{t("home.open")}</span>
                    {a.arrow ? <span aria-hidden>→</span> : null}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
