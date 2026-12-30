import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FiPause, FiPlay } from "react-icons/fi";
import { Link } from "../assets/Components/LocaleLink.jsx";
import "./Home.css";

// Uitgelichte projecten, op de homepage en bovenaan /portfolio.
//  film    lange schermafbeelding van de echte site, schuift door het venster
//  scores  gemeten in december 2026: [snelheid, SEO, toegankelijkheid, online].
//          Snelheid: PageSpeed desktop. SEO en toegankelijkheid: Lighthouse. Online: UptimeRobot.
export const WORK = [
    { key: "bigthree", name: "The Big Three",    img: "bigthree", sizes: [640, 1200], phone: 360, film: 2847, url: "thebigthree.nl",      route: "/thebigthree",               scores: [97, 100, 92, 99.98] },
    { key: "backend",  name: "CasaCrew",         img: "casacrew", sizes: [656],       phone: 221, film: 1438, url: "casacrew.nl",         route: "/backendstudentendashboard" },
    { key: "frontend", name: "Villa Vredestein", img: "villa",    sizes: [640, 1200], phone: 360, film: 1736, url: "villavredestein.com", route: "/frontendvredestein",        scores: [97, 100, 96, 100] },
];

// Echte schermafbeelding van een klantsite, los of op een telefoon
export function Screen({ work, phone = false, eager = false, alt = "" }) {
    const widths = phone ? [work.phone] : work.sizes;
    const base = `/home/${work.img}${phone ? "-phone" : ""}`;
    const set = (ext) => widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(", ");
    const sizes = phone ? "200px" : "(max-width: 920px) 88vw, 640px";
    return (
        <span className={phone ? "hm-phone" : "hm-screen"}>
            <picture>
                <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
                <img src={`${base}-${widths[0]}.webp`} srcSet={set("webp")} sizes={sizes} alt={alt}
                    width={phone ? 360 : 1600} height={phone ? 702 : 900}
                    loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />
            </picture>
        </span>
    );
}

// Browservenster waarin de site langzaam langs schuift
function Browser({ work }) {
    return (
        <span className="ws-browser">
            <span className="ws-bar" aria-hidden="true"><i /><i /><i /><b>{work.url}</b></span>
            <span className="ws-view">
                <picture>
                    <source type="image/avif" srcSet={`/home/${work.img}-film.avif`} />
                    <img src={`/home/${work.img}-film.webp`} alt={`Website ${work.name}`} width={1000} height={work.film}
                        style={{ "--sec": `${Math.round(work.film / 110)}s` }} loading="lazy" decoding="async" />
                </picture>
            </span>
        </span>
    );
}

// Het podium: vensters met de specificaties van het gekozen project eromheen
export function Stage({ project, children }) {
    const { t, i18n } = useTranslation();
    const [paused, setPaused] = useState(false);
    const current = WORK[project];
    const specs = t(`home.show.specs.${current.key}`, { returnObjects: true });
    const labels = t("home.show.scores", { returnObjects: true });

    return (
        <div className={`ws-stage ${paused ? "is-paused" : ""}`}>
            <div className="hm-shots">
                {children}
                {WORK.map((p, i) => (
                    <Link key={p.key} to={p.route} className={i === project ? "is-now" : ""} data-shot tabIndex={i === project ? undefined : -1} aria-hidden={i === project ? undefined : true}>
                        <Browser work={p} />
                        <Screen work={p} phone />
                    </Link>
                ))}
                <button type="button" className="ws-pause" aria-label={t(paused ? "home.show.play" : "home.show.pause")} onClick={() => setPaused(!paused)}>
                    {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
                </button>
            </div>
            <ul className="ws-specs" key={current.key}>
                {specs.map(([big, small], i) => <li key={big} style={{ "--i": i }}><strong>{big}</strong>{small}</li>)}
            </ul>
            {current.scores && (
                <div className="ws-scores" key={`${current.key}-scores`}>
                    <p>{t("home.show.measured")}</p>
                    <dl>
                        {current.scores.map((n, i) => (
                            <div key={labels[i]} style={{ "--w": `${n}%`, "--i": i }}>
                                <dt>{labels[i]}</dt>
                                <dd>{n.toLocaleString(i18n.language)}{i === 3 && "%"}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            )}
        </div>
    );
}

export function Picker({ project, onPick }) {
    const { t } = useTranslation();
    return (
        <div className="hm-options">
            {WORK.map((p, i) => (
                <button key={p.key} type="button" aria-pressed={i === project} onClick={() => onPick(i)}>
                    <span><strong>{p.name}</strong><small>{t(`portfolio.projects.${p.key}.desc`)}</small></span>
                </button>
            ))}
        </div>
    );
}

// Zelfde podium zonder vastzetten, voor /portfolio
export default function WorkShow() {
    const [project, setProject] = useState(0);
    return (
        <div className="hm-work ws-page">
            <div className="hm-work-pick"><Picker project={project} onPick={setProject} /></div>
            <Stage project={project} />
        </div>
    );
}
