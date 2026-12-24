import type { ReactNode } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { withBase } from "@/lib/base-path";
import "./vekon-card.css";

type Props = {
  /** Today's date and "Vekon · Day N". */
  date: ReactNode;
  /** The Papers color picker. */
  color: ReactNode;
  lang: ReactNode;
  /** "358/365 · 2026" */
  dayOfYear: string;
  /** Marks the visit, so Papers and Life play the entrance. */
  onDoor: () => void;
};

/**
 * Small laptops and tablets: the catalogued card of the mobile home (scene,
 * sentence, numbered index) laid out for these windows. Own markup and own
 * CSS (vekon-card.css), so it doesn't fight the mobile and desktop layers of
 * vekon-home.css; the ranges where it replaces them are in that file.
 */
export function VekonCard({ date, color, lang, dayOfYear, onDoor }: Props) {
  const { t } = useLanguage();
  /* The sentence and the answer are split by a line break in the copy. */
  const [head, tail] = t("home.body").split("\n");

  const doors = [
    {
      name: "Papers",
      kind: t("home.papers.label"),
      body: t("home.papers.body"),
      actions: [{ label: t("home.papers.open"), href: withBase("/"), arrow: true, door: true }],
    },
    {
      name: "Life",
      kind: t("home.life.label"),
      body: t("home.life.body"),
      actions: [
        { label: t("home.life.learn"), href: "/landing", arrow: false, door: true },
        { label: t("home.life.enter"), href: "/auth/login", arrow: true, door: false },
      ],
    },
    {
      name: "Films",
      kind: t("home.films.label"),
      body: t("home.films.body"),
      actions: [{ label: t("home.films.open"), href: "/films", arrow: true, door: false }],
    },
  ];

  return (
    <div className="vfc">
      <header className="vfc-bar">
        {date}
        <div className="vfc-bar__end">
          <nav className="vfc-nav" aria-label="Vekon">
            <a onClick={onDoor} href={withBase("/")}>Papers</a>
            <a onClick={onDoor} href="/landing">Life</a>
            <a href="/films">Films</a>
          </nav>
          {color}
          {lang}
        </div>
      </header>

      <div className="vfc-main">
        <section className="vfc-card" aria-label="Vekon">
          <div className="vfc-top" aria-hidden>
            <span className="vfc-pill">INDEX / 000</span>
            <span className="vfc-code">{dayOfYear}</span>
          </div>
          <div className="vfc-scene" aria-hidden>
            <div className="vfc-sky">
              <span className="vfc-sun">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={withBase("/vekon/sun-ink.webp")} alt="" width={300} height={300} draggable={false} />
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="vfc-mountains" src={withBase("/vekon/scene-mountains.webp")} alt="" width={1400} height={252} draggable={false} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="vfc-heron" src={withBase("/vekon/scene-heron.webp")} alt="" width={600} height={584} draggable={false} />
            </div>
          </div>
          <div className="vfc-say">
            <h1>{head}</h1>
            {tail ? <p>{tail}</p> : null}
          </div>
        </section>

        <section className="vfc-index" aria-label={t("home.projects")}>
          <p className="vfc-kicker" aria-hidden>{t("home.projects")}</p>
          {doors.map((door, i) => (
            <article key={door.name} className="vfc-door">
              <span className="vfc-num" aria-hidden>{`0${i + 1}`}</span>
              <div className="vfc-line">
                <h2>{door.name}</h2>
                <span className="vfc-kind">{door.kind}</span>
                <span className="vfc-dots" aria-hidden />
                <span className="vfc-free">{t("home.free")}</span>
              </div>
              <div className="vfc-row">
                <p>{door.body}</p>
                <div className="vfc-actions">
                  {door.actions.map((a) => (
                    <a
                      key={a.href}
                      className={`vfc-btn${a.arrow ? " vfc-btn--ink" : ""}`}
                      href={a.href}
                      onClick={a.door ? onDoor : undefined}
                    >
                      {a.label}
                      {a.arrow ? <span aria-hidden>→</span> : null}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>

      <p className="vfc-foot">
        <span className="vfc-foot__seal">{t("home.seal")}</span>
        <span className="vfc-foot__star" aria-hidden>✦</span>
        <span className="vfc-foot__c">© Vekon</span>
      </p>
    </div>
  );
}
