import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiMonitor, FiMail, FiUserCheck, FiSearch, FiCheck, FiStar } from "react-icons/fi";
import { Link } from "../assets/Components/LocaleLink.jsx";

export function Stars({ n }) {
    return (
        <span className="hm-stars" role="img" aria-label={`${n} / 5`}>
            {[1, 2, 3, 4, 5].map((i) => <FiStar key={i} aria-hidden="true" className={i <= Math.round(n) ? "is-full" : ""} />)}
        </span>
    );
}

// Wordt eenmalig waar zodra het element in beeld komt
function useSeen(ref) {
    const [seen, setSeen] = useState(false);
    useEffect(() => {
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: "0px 0px -30% 0px" });
        io.observe(ref.current);
        return () => io.disconnect();
    }, [ref]);
    return seen;
}

const PLANETS = [FiMonitor, FiMail, FiUserCheck, FiSearch];

// De klant in het midden, vier taken in een baan eromheen. De gekozen taak draait naar voren.
export function Orbit() {
    const { t } = useTranslation();
    const items = t("home.orbit.items", { returnObjects: true });
    const [turn, setTurn] = useState(0); // telt door, zodat de baan altijd de korte kant op draait
    const now = ((turn % 4) + 4) % 4;
    const pick = (i) => setTurn(turn + ((i - now + 5) % 4) - 1);

    return (
        <section id="ontzorgen" className="hm-section">
            <div className="hm-in hm-orbit-grid">
                <div className="hm-orbit-stage">
                <span className="hm-anchor hm-anchor--orbit" data-anchor="0.8 19" aria-hidden="true" />
                <div className="hm-orbit" data-orbit data-fly="-120 80 -400 0" style={{ "--turn": `${-turn * 90}deg` }}>
                    <span className="hm-sun">{t("home.orbit.you")}</span>
                    {PLANETS.map((Icon, i) => (
                        <button key={i} type="button" tabIndex={-1} aria-hidden="true" className={i === now ? "is-now" : ""} style={{ "--at": `${i * 90}deg` }} onClick={() => pick(i)}>
                            <Icon /><span>{items[i][0]}</span>
                        </button>
                    ))}
                </div>
                </div>
                <div className="hm-orbit-text">
                    <h2>{t("home.orbit.title")}</h2>
                    <p className="hm-sub">{t("home.orbit.sub")}</p>
                    <div className="hm-options">
                        {items.map(([name, title, text], i) => (
                            <button key={name} type="button" aria-pressed={i === now} onClick={() => pick(i)}>
                                <span><strong>{title}</strong><small>{text}</small></span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

// Onderhoud in drie punten, met een lijst die zichzelf afvinkt
export function Better() {
    const { t } = useTranslation();
    const box = useRef(null);
    const seen = useSeen(box);
    return (
        <section id="beter" className="hm-section">
            <div className="hm-in hm-better">
                <div>
                    <h2>{t("home.better.title")}</h2>
                    <p className="hm-sub">{t("home.better.sub")}</p>
                    <ol className="hm-points">
                        {t("home.better.items", { returnObjects: true }).map(([title, text], i) => (
                            <li key={title} data-fly={`${-80 - i * 40} 60 -200 ${-2 - i}`}><h3>{title}</h3><p>{text}</p></li>
                        ))}
                    </ol>
                    <Link to="/tarieven#onderhoud" className="hm-next">{t("home.better.link")}</Link>
                </div>
                <div data-fly="220 140 -420 10" data-depth="0.04">
                    <div ref={box} className={`hm-list ${seen ? "is-seen" : ""}`}>
                        <p>{t("home.better.listTitle")} <em>{t("home.ai.example")}</em></p>
                        <ul>
                            {t("home.better.list", { returnObjects: true }).map((x, i) => (
                                <li key={x} style={{ "--i": i }}><i><FiCheck aria-hidden="true" /></i>{x}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

// Loopt op tot het echte getal zodra het in beeld komt
function Count({ to, seen, digits = 0, before = "" }) {
    const { i18n } = useTranslation();
    const ref = useRef(null);
    const show = (n) => before + n.toLocaleString(i18n.language, { minimumFractionDigits: digits, maximumFractionDigits: digits });
    useEffect(() => {
        if (!seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const start = performance.now();
        let id = requestAnimationFrame(function step(now) {
            const p = Math.min(1, Math.max(0, (now - start) / 1300));
            if (ref.current) ref.current.textContent = show(to * (1 - (1 - p) ** 3));
            if (p < 1) id = requestAnimationFrame(step);
        });
        return () => cancelAnimationFrame(id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [seen, to]);
    return <span ref={ref}>{show(to)}</span>;
}

function Ring({ value, seen }) {
    return (
        <div className="hm-ring" style={{ "--v": value }}>
            <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" /><circle cx="60" cy="60" r="52" pathLength="100" /></svg>
            <strong><Count to={value} seen={seen} /></strong>
        </div>
    );
}

// Gemeten resultaten van opgeleverde sites. Bronnen, bijwerken als er nieuwe metingen zijn:
//  SEO 100         Lighthouse, 30 dec 2026, villavredestein.com en thebigthree.nl, mobiel en desktop
//  snelheid 97     PageSpeed Insights desktop, 28 dec 2026, beide sites
//  online 99,98 %  UptimeRobot, december 2026, laagste van de twee
//  7,1 naar 2,9 s  hoofdbeeld (LCP) mobiel villavredestein.com, voor en na het onderhoud van 28 dec 2026
export function Proof() {
    const { t, i18n } = useTranslation();
    const box = useRef(null);
    const seen = useSeen(box);
    const items = t("home.proof.items", { returnObjects: true });
    const sec = (n) => new Intl.NumberFormat(i18n.language, { style: "unit", unit: "second", unitDisplay: "short", minimumFractionDigits: 1 }).format(n);
    const text = ([title, detail]) => <><h3>{title}</h3><p>{detail}</p></>;

    return (
        <section id="resultaat" className="hm-section">
            <div className="hm-in">
                <h2 data-fly="0 70 -200 0">{t("home.proof.title")}</h2>
                <div ref={box} className={`hm-proofs ${seen ? "is-seen" : ""}`}>
                    <article className="hm-proof-wide" data-fly="-200 120 -420 -8">
                        <strong className="hm-big"><Count to={59} seen={seen} before="−" />%</strong>
                        {text(items[0])}
                        <dl className="hm-race">
                            <div><dt>{t("home.proof.before")}</dt><dd style={{ "--w": "100%" }}><span>{sec(7.1)}</span></dd></div>
                            <div><dt>{t("home.proof.after")}</dt><dd style={{ "--w": "40.8%" }}><span>{sec(2.9)}</span></dd></div>
                        </dl>
                    </article>
                    <article data-fly="60 200 -460 5"><Ring value={100} seen={seen} />{text(items[1])}</article>
                    <article data-fly="220 130 -420 10"><Ring value={97} seen={seen} />{text(items[2])}</article>
                    <article className="hm-proof-line" data-fly="0 160 -400 -3">
                        <strong className="hm-big"><Count to={99.98} digits={2} seen={seen} />%</strong>
                        <div>{text(items[3])}</div>
                    </article>
                </div>
                <p className="hm-source">{t("home.proof.note")}</p>
            </div>
        </section>
    );
}
