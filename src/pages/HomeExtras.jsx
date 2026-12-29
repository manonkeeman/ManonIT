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
function Count({ to }) {
    const ref = useRef(null);
    const seen = useSeen(ref);
    useEffect(() => {
        if (!seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const start = performance.now();
        let id = requestAnimationFrame(function step(now) {
            const p = Math.min(1, (now - start) / 900);
            if (ref.current) ref.current.textContent = Math.round(to * (1 - (1 - p) ** 3));
            if (p < 1) id = requestAnimationFrame(step);
        });
        return () => cancelAnimationFrame(id);
    }, [seen, to]);
    return <strong ref={ref}>{to}</strong>;
}

// Alleen cijfers die kloppen: projecten op /portfolio, talen van deze site, termijn van de scan, één maker
const NUMBERS = [8, 7, 5, 1];

export function Numbers() {
    const { t } = useTranslation();
    const labels = t("home.numbers", { returnObjects: true });
    return (
        <section className="hm-section hm-numbers-section">
            <ul className="hm-in hm-numbers">
                {NUMBERS.map((n, i) => (
                    <li key={labels[i]} data-fly={`${(i - 1.5) * 90} ${110 + (i % 2) * 70} -380 ${(i - 1.5) * 5}`}><Count to={n} /><span>{labels[i]}</span></li>
                ))}
            </ul>
        </section>
    );
}
