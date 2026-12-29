import { useEffect, useState } from "react";
import { Link } from "../assets/Components/LocaleLink.jsx";
import { useTranslation } from "react-i18next";
import { SiSubstack } from "react-icons/si";
import data from "../content/contentJournal.json";
import { toCard } from "../assets/Helpers/contentHelpers";
import FlipCard from "../assets/Components/FlipCard.jsx";
import Seo from "../assets/Components/Seo.jsx";

export default function Journal() {
    const { t, i18n } = useTranslation();
    // relatieve datum pas na het laden tonen: die verschilt tussen build en bezoek
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    // nieuwste artikelen bovenaan
    const items = [...data].sort((x, y) => y.date.localeCompare(x.date)).map((item) => toCard(item, i18n.language));

    return (
        <section id="journal" className="section">
            <Seo
                title={t('seo.journalPage.title')}
                description={t('seo.journalPage.description')}
                path="/journal"
            />
            <h1 className="journal-title">Journal</h1>
            <p className="journal-subtitle small"></p>

            <div className="journal-substack-cta">
                <a
                    href="https://manonkeeman.substack.com"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-substack"
                >
                    <SiSubstack />
                    {t('articleFooter.substack')}
                </a>
            </div>

            <div className="journal-grid">
                {items.map((item) => {
                    const base = item.cover.replace(/-\d+w\.\w+$/, "");
                    const isMultiSize = base !== item.cover;
                    const title   = t(`journalSection.articles.${item.slug}.title`);
                    const excerpt = t(`journalSection.articles.${item.slug}.excerpt`);
                    return (
                        <FlipCard
                            key={item.slug}
                            className="journal-card"
                            front={<>
                                <div className="card-img">
                                    {isMultiSize ? (
                                        <picture>
                                            <source
                                                type="image/avif"
                                                srcSet={`${base}-400w.avif 400w, ${base}-800w.avif 800w, ${base}-1200w.avif 1200w`}
                                                sizes="(max-width: 920px) 100vw, 33vw"
                                            />
                                            <source
                                                type="image/webp"
                                                srcSet={`${base}-400w.webp 400w, ${base}-800w.webp 800w, ${base}-1200w.webp 1200w`}
                                                sizes="(max-width: 920px) 100vw, 33vw"
                                            />
                                            <img
                                                src={`${base}-800w.webp`}
                                                width="1200"
                                                height="675"
                                                loading="lazy"
                                                decoding="async"
                                                alt={title}
                                                style={{ objectPosition: item.imgPosition }}
                                            />
                                        </picture>
                                    ) : (
                                        <img
                                            src={item.cover}
                                            width="1200"
                                            height="630"
                                            loading="lazy"
                                            decoding="async"
                                            alt={title}
                                            style={{ objectPosition: item.imgPosition, width: "100%", height: "100%", objectFit: "cover" }}
                                        />
                                    )}
                                </div>
                                <div className="card-meta">
                                    <time dateTime={item.dateISO}>{item.dateLabel}</time> {" • "}
                                    <span>{mounted ? item.ageLabel : ""}</span>
                                    {item.readLabel ? (
                                        <>
                                            {" • "}
                                            <span>{item.readLabel}</span>
                                        </>
                                    ) : null}
                                </div>
                                <h2><Link to={`/journal/${item.slug}`}>{title}</Link></h2>
                            </>}
                            back={<>
                                <p className="journal-name">{title}</p>
                                <p className="journal-excerpt">{excerpt}</p>
                                <Link to={`/journal/${item.slug}`} className="btn btn-primary" data-arrow aria-label={title}>{t("homeJournal.read")}</Link>
                            </>}
                        />
                    );
                })}
            </div>

            <style>{`
        .journal-title { text-align: center; margin-bottom: 6px; }
        .journal-subtitle { text-align: center; margin: 0 0 16px; color: var(--muted); }

        .journal-substack-cta {
          display: flex;
          justify-content: center;
          margin-bottom: 32px;
        }
        .btn-substack {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 22px;
          border-radius: 999px;
          border: 1px solid var(--accent);
          color: var(--accent-ink);
          background: transparent;
          font-size: .92rem;
          font-weight: 600;
          text-decoration: none;
          transition: background .18s ease, color .18s ease;
        }
        .btn-substack:hover {
          background: var(--accent);
          color: var(--bg);
        }

        .journal-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin: 24px auto;
          max-width: 1200px;
        }

        .journal-card h2 { margin: 8px 20px 10px; font-size: 1.2rem; line-height: 1.3; }
        .journal-card h2 a:hover { text-decoration: underline; text-decoration-color: var(--accent); text-underline-offset: 4px; }
        .journal-card .flip-btn { margin: auto 20px 8px; }
        .journal-card .flip-back { padding-top: 26px; }
        .journal-card .btn { align-self: flex-start; margin: 4px 20px 0; }
        .journal-name { margin: 0 20px 8px; font-weight: 500; color: var(--accent-ink); }
        .journal-excerpt { margin: 0 20px 16px; font-size: 1.05rem; line-height: 1.6; }

        /* Afbeelding bovenaan de card */
        .card-img {
          width: 100%;
          height: 200px;
          overflow: hidden;
          flex-shrink: 0;
        }
        .card-img picture {
          display: block;
          width: 100%;
          height: 100%;
        }
        .card-img img {
          border-radius: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .card-meta { font-size: .85rem; color: var(--muted); margin: 16px 20px 0; }

        @media (max-width: 920px) {
          .journal-grid { grid-template-columns: repeat(2, 1fr); padding: 0 16px; }
          .card-img { height: 190px; }
        }
        @media (max-width: 600px) {
          .journal-grid { grid-template-columns: 1fr; padding: 0 12px; gap: 16px; }
          .card-img { height: 200px; }
        }
      `}</style>
        </section>
    );
}