import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiCode, FiPenTool, FiEdit3, FiSearch, FiCamera, FiShare2 } from "react-icons/fi";
import { Link } from "../assets/Components/LocaleLink.jsx";
import { useLangPrefix } from "../assets/Components/useLangPrefix.js";
import AiDemos from "./AiDemos.jsx";
import { Orbit, Desk, Better, Proof, Stars } from "./HomeExtras.jsx";
import { WORK, Screen, Stage, Picker } from "./WorkShow.jsx";
import { useFlight } from "./useFlight.js";
import "./Home.css";

const SERVICES = [
    { key: "websites", Icon: FiCode },
    { key: "design",   Icon: FiPenTool },
    { key: "copy",     Icon: FiEdit3 },
    { key: "seo",      Icon: FiSearch },
    { key: "media",    Icon: FiCamera },
    { key: "social",   Icon: FiShare2 },
];

const REVIEWS = [
    { key: "saskia", name: "Saskia Zwaan",      where: "Acupuncture by Saskia" },
    { key: "villa",  name: "Maxim Staal",       where: "Villa Vredestein" },
    { key: "marie",  name: "Marie H. Boddaert", where: null },
];

// Zelfde bedragen als op /tarieven, van laag naar hoog
const MONTHLY = [
    { key: "start",  setup: 295, monthly: 39 },
    { key: "growth", setup: 495, monthly: 59, featured: true },
    { key: "brand",  setup: 795, monthly: 79 },
];
const ONCE = [
    { key: "basic",  price: 1200 },
    { key: "cms",    price: 2450 },
    { key: "custom", price: 4250 },
];

const SECTIONS = [
    { id: "portfolio",  label: "nav.portfolio" },
    { id: "ai",         label: "home.ai.nav" },
    { id: "reviews",    label: "testimonials.title" },
    { id: "werkwijze",  label: "nav.how" },
    { id: "tarieven",   label: "nav.pricing" },
    { id: "contact",    label: "nav.contact" },
];

function useGoogleReviews() {
    const [data, setData] = useState({ reviews: [], rating: null, totalRatings: 0 });
    useEffect(() => {
        fetch("/.netlify/functions/google-reviews")
            .then((r) => r.json())
            .then((d) => setData({ reviews: d.reviews || [], rating: d.rating || null, totalRatings: d.totalRatings || 0 }))
            .catch(() => {});
    }, []);
    return data;
}

export default function Home() {
    const { t, i18n } = useTranslation();
    const prefix = useLangPrefix();
    const euro = (n) => new Intl.NumberFormat(i18n.language || "nl", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

    const [project, setProject] = useState(0);
    const [active, setActive] = useState("");
    const rootRef = useRef(null);
    const google = useGoogleReviews();
    useFlight(rootRef, { onProject: setProject, onSection: setActive, sections: SECTIONS.map((s) => s.id) });

    // Klik op een project: scroll naar zijn plek in de vastgezette sectie
    const showProject = (i) => {
        const pin = rootRef.current.querySelector(".hm-pin");
        if (!rootRef.current.classList.contains("is-flying")) { setProject(i); return; }
        const top = pin.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top + (pin.offsetHeight - window.innerHeight) * (i / (WORK.length - 1)), behavior: "smooth" });
    };

    const steps = t("home.steps", { returnObjects: true });

    return (
        <div className="hm" ref={rootRef}>
            {/* De twee slashes uit het logo vliegen achter de inhoud mee */}
            <div className="hm-slashes" aria-hidden="true"><div><i /><i /></div></div>

            {/* OPENING */}
            <section id="home" className="hm-hero">
                <div className="hm-in hm-hero-grid">
                    <div data-out="-60 -80 0 0">
                        <h1>{t("home.line1")} <span>{t("home.line2")}</span></h1>
                        <p className="hm-lead">{t("home.sub")}</p>
                        <div className="hm-ctas">
                            <a href={`${prefix}/#contact`} className="btn btn-primary">{t("hero.ctaContact")}</a>
                            <a href="#portfolio" className="btn btn-ghost">{t("hero.ctaWork")}</a>
                        </div>
                        <p className="hm-proof">{t("home.scanMax")}<br />{t("hero.ratingLine")}</p>
                    </div>
                    <div className="hm-stage">
                        <span className="hm-anchor hm-anchor--hero" data-anchor="0.62 19" aria-hidden="true" />
                        <div className="hm-scene">
                            <div className="hm-s1" data-out="260 -260 -200 14"><div className="hm-float hm-float--b"><Screen work={WORK[1]} /></div></div>
                            <div className="hm-s2" data-out="-60 -120 320 -6"><Link to={WORK[0].route} className="hm-float"><Screen work={WORK[0]} eager alt="The Big Three" /></Link></div>
                            <div className="hm-s3" data-out="-420 -60 420 -24"><div className="hm-float hm-float--c"><Screen work={WORK[2]} phone /></div></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* WERK: blijft staan terwijl de projecten langsvliegen */}
            <section id="portfolio" className="hm-pin">
                <div className="hm-pin-view">
                    <div className="hm-in hm-work">
                        <div className="hm-work-pick">
                            <h2>{t("home.workA")} {t("home.workB")}</h2>
                            <Picker project={project} onPick={showProject} />
                            <Link to="/portfolio" className="hm-next">{t("home.allWork")}</Link>
                        </div>
                        <Stage project={project}>
                            <span className="hm-anchor hm-anchor--work" data-anchor="1.1 19" aria-hidden="true" />
                        </Stage>
                    </div>
                </div>
            </section>

            {/* DIENSTEN */}
            <section id="services" className="hm-section">
                <div className="hm-in">
                    <h2>{t("services.title")}</h2>
                    <ul className="hm-services">
                        {SERVICES.map(({ key, Icon }, i) => (
                            <li key={key} data-fly={`${(i % 3 - 1) * 90} ${90 + (i % 3) * 40} -260 ${(i % 3 - 1) * 5}`}>
                                <Icon aria-hidden="true" />
                                <div>
                                    <h3>{t(`services.items.${key}.name`)}</h3>
                                    <p>{t(`services.items.${key}.desc`)}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <Link to="/teksten-documentatie" className="hm-next">{t("docsPage.title")}</Link>
                </div>
            </section>

            <Orbit />

            {/* AI ALS EXTRA */}
            <AiDemos ctaHref={`${prefix}/#contact`} />

            <Desk />
            <Better />
            <Proof />

            {/* REVIEWS */}
            <section id="reviews" className="hm-section">
                <div className="hm-in">
                    <span className="hm-anchor hm-anchor--reviews" data-anchor="0.3 19" aria-hidden="true" />
                    <div className="hm-reviews">
                        <div className="hm-score" data-fly="-90 70 -200 0">
                            <h2>{t("home.reviewsTitle")}</h2>
                            {google.rating && (
                                <>
                                    <p className="hm-rating">{google.rating.toLocaleString(i18n.language, { minimumFractionDigits: 1 })} <span>/ 5</span></p>
                                    <Stars n={google.rating} />
                                    <p className="hm-based">{t("home.googleCount", { count: google.totalRatings })}</p>
                                </>
                            )}
                            <a href="https://g.page/r/CU8Tt-dWqRrqEAE/review" target="_blank" rel="noreferrer" className="hm-next">{t("testimonials.cta")}</a>
                        </div>
                        <div className="hm-quotes">
                            {[
                                ...google.reviews.map((r) => ({ id: r.author, text: r.text, name: r.author, where: t("home.viaGoogle"), rating: r.rating })),
                                ...REVIEWS.map((r) => ({ id: r.key, text: t(`home.quotes.${r.key}`), name: r.name, where: r.where || t(`testimonials.reviews.${r.key}.role`) })),
                            ].map((r, i) => (
                                <figure key={r.id} className={r.rating ? "hm-quote--google" : ""} data-fly={i % 2 ? "260 160 -420 12" : "160 240 -420 -9"}>
                                    {r.rating && <Stars n={r.rating} />}
                                    <blockquote>“{r.text}”</blockquote>
                                    <figcaption><strong>{r.name}</strong>{r.where}</figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* WERKWIJZE */}
            <section id="werkwijze" className="hm-section">
                <div className="hm-in">
                    <h2>{t("home.stepsTitle")}</h2>
                    <ol className="hm-steps">
                        {steps.map(([title, text, fact], i) => (
                            <li key={title} data-fly={`${120 + i * 120} 60 -300 ${4 + i * 3}`}>
                                <h3>{title}</h3>
                                <p>{text}</p>
                                <p className="hm-fact">{fact}</p>
                            </li>
                        ))}
                    </ol>
                    <Link to="/werkwijze" className="hm-next">{t("home.allSteps")}</Link>
                </div>
            </section>

            {/* TARIEVEN */}
            <section id="tarieven" className="hm-section">
                <div className="hm-in">
                    <span className="hm-anchor hm-anchor--price" data-anchor="0.3 19" aria-hidden="true" />
                    <h2>{t("home.priceTitle")}</h2>
                    <h3 className="hm-rate-title">{t("pricingCompare.tabSub")}</h3>
                    <div className="hm-plans">
                        {MONTHLY.map((p, i) => (
                            <article key={p.key} className={p.featured ? "is-featured" : ""} data-fly={`${(i - 1) * 160} ${120 + i * 40} -300 ${(i - 1) * 7}`}>
                                <h4>{t(`subscription.plans.${p.key}.name`)}{p.featured && <small>{t("subscription.popular")}</small>}</h4>
                                <p className="hm-amount">{euro(p.monthly)}</p>
                                <p className="hm-terms">{t("subscription.perMonth")}<br />{euro(p.setup)} {t("subscription.setup")}</p>
                                <p>{t(`subscription.plans.${p.key}.tagline`)}</p>
                                <p className="hm-terms">{t(`subscription.plans.${p.key}.items`, { returnObjects: true })[0]}</p>
                            </article>
                        ))}
                    </div>
                    <h3 className="hm-rate-title">{t("pricingCompare.tabProj")}</h3>
                    <ul className="hm-once">
                        {ONCE.map((p, i) => (
                            <li key={p.key} data-fly={`${(i - 1) * 90} ${70 + i * 30} -200 ${(i - 1) * 3}`}>
                                <strong>{t(`pricing.packages.${p.key}.name`)}</strong>
                                <span>{t("pricing.from")} <b>{euro(p.price)}</b> {t("pricing.vat")}</span>
                            </li>
                        ))}
                    </ul>
                    <Link to="/tarieven" className="hm-next">{t("nav.pricing")}</Link>
                </div>
            </section>

            {/* Zwevende sectiebalk, pas zichtbaar na het eerste scherm */}
            <nav className={`hm-bar ${active ? "is-on" : ""}`} aria-label={t("home.barLabel")}>
                <div>
                    {SECTIONS.map((s) => (
                        <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}>{t(s.label)}</a>
                    ))}
                    <i aria-hidden="true" />
                </div>
            </nav>
            <span className="hm-anchor hm-anchor--end" data-anchor="0.3 19" aria-hidden="true" />
        </div>
    );
}
