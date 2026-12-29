import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiCode, FiPenTool, FiEdit3, FiSearch, FiCamera, FiShare2 } from "react-icons/fi";
import { Link } from "../assets/Components/LocaleLink.jsx";
import { useLangPrefix } from "../assets/Components/useLangPrefix.js";
import { MockupPicture } from "../assets/Helpers/imageHelpers.jsx";
import "./Home.css";

// Projecten in de kiezer. De labels zijn dezelfde tags als op /portfolio.
const WORK = [
    { key: "frontend", name: "Villa Vredestein", base: "/Portfolio/villa-vredestein-mockup", route: "/frontendvredestein",        tags: ["lang6", "uxui", "seogeo"] },
    { key: "bigthree", name: "The Big Three",    base: "/Portfolio/de-grote-drie-mockup",    route: "/thebigthree",               tags: ["lang3", "cms", "seogeo"] },
    { key: "backend",  name: "CasaCrew",         base: "/Portfolio/casacrew-mockup",         route: "/backendstudentendashboard", tags: ["webapp", "payments", "login"] },
];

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

// Stappen uit /werkwijze: kennismaken, gratis schets, bouwen. Elk met het bijbehorende feit.
const STEPS = [{ step: 0, fact: 0 }, { step: 3, fact: 1 }, { step: 5, fact: 2 }];

const PLANS = [
    { key: "start",  monthly: 39, setup: 295 },
    { key: "growth", monthly: 59, setup: 495, featured: true },
];

const SECTIONS = [
    { id: "portfolio",  label: "nav.portfolio" },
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
    const gateRef = useRef(null);
    const progressRef = useRef(null);
    const google = useGoogleReviews();

    // Eén scroll-luisteraar: de slashes schuiven open en de sectiebalk volgt.
    // Waarden gaan direct naar CSS, alleen een andere sectie geeft een React-render.
    useEffect(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
        let raf = 0;
        const update = () => {
            raf = 0;
            const y = window.scrollY;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            gateRef.current?.style.setProperty("--open", reduce.matches ? 0 : Math.min(1, y / 500).toFixed(3));
            progressRef.current?.style.setProperty("transform", `scaleX(${max > 0 ? Math.min(1, y / max).toFixed(3) : 0})`);
            let now = "";
            for (const { id } of SECTIONS) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) now = id;
            }
            setActive(now);
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    const current = WORK[project];
    const steps = t("howPage.steps", { returnObjects: true });
    const facts = t("howPage.facts", { returnObjects: true });

    return (
        <>
            {/* OPENING */}
            <section id="home" className="hm-hero">
                <div className="hm-in hm-hero-grid">
                    <div>
                        <h1>{t("home.line1")} <span className="hm-accent">{t("home.line2")}</span></h1>
                        <p className="hm-lead">{t("home.sub")}</p>
                        <div className="hm-ctas">
                            <a href={`${prefix}/#contact`} className="btn btn-primary">{t("hero.ctaContact")}</a>
                            <a href="#portfolio" className="btn btn-ghost">{t("hero.ctaWork")}</a>
                        </div>
                        <p className="hm-proof">{t("hero.ratingLine")}<br />{t("homePricing.title", { price: euro(39) })}</p>
                    </div>

                    {/* Werk, gezien door de twee slashes van het logo */}
                    <Link to="/frontendvredestein" className="hm-gate" ref={gateRef}>
                        <div className="hm-gate-view">
                            <MockupPicture base={WORK[0].base} alt="Website Villa Vredestein" eager sizes="(max-width: 920px) 125vw, 780px" />
                        </div>
                        <svg viewBox="0 0 660 600" aria-hidden="true">
                            <line className="hm-slash hm-slash--l" x1="66" y1="580" x2="261" y2="20" />
                            <line className="hm-slash hm-slash--r" x1="399" y1="580" x2="594" y2="20" />
                        </svg>
                    </Link>
                </div>
            </section>

            {/* WERK */}
            <section id="portfolio" className="hm-section hm-dark">
                <div className="hm-in hm-work">
                    <div className="hm-work-pick">
                        <h2>{t("home.workA")} <span className="hm-accent">{t("home.workB")}</span></h2>
                        <p>{t("home.workSub")}</p>
                        <div className="hm-options">
                            {WORK.map((p, i) => (
                                <button key={p.key} type="button" aria-pressed={i === project} onClick={() => setProject(i)}>
                                    <strong>{p.name}</strong>
                                    <span>{t(`portfolio.projects.${p.key}.desc`)}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="hm-work-show" aria-live="polite">
                        <Link to={current.route}>
                            <MockupPicture key={current.key} base={current.base} alt={`Website ${current.name}`} sizes="(max-width: 920px) 92vw, 720px" />
                        </Link>
                        <ul className="hm-tags" key={`${current.key}-tags`}>
                            {current.tags.map((tag) => <li key={tag}>{t(`portfolio.tags.${tag}`)}</li>)}
                        </ul>
                    </div>
                    <div className="hm-work-next">
                        <Link to="/portfolio" className="hm-next">{t("home.allWork")}</Link>
                    </div>
                </div>
            </section>

            {/* DIENSTEN */}
            <section id="services" className="hm-section hm-cream">
                <div className="hm-in">
                    <h2>{t("services.title")}</h2>
                    <ul className="hm-services">
                        {SERVICES.map(({ key, Icon }) => (
                            <li key={key}>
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

            {/* REVIEWS */}
            <section id="reviews" className="hm-section hm-cream hm-joined">
                <div className="hm-in">
                    <h2>{t("home.reviewsTitle")}</h2>
                    <div className="hm-quotes">
                        {REVIEWS.map((r) => (
                            <figure key={r.key}>
                                <blockquote>“{t(`home.quotes.${r.key}`)}”</blockquote>
                                <figcaption>{r.name}, {r.where || t(`testimonials.reviews.${r.key}.role`)}</figcaption>
                            </figure>
                        ))}
                        {google.reviews.map((r, i) => (
                            <figure key={`google-${i}`} className="hm-quote--google">
                                <blockquote>“{r.text}”</blockquote>
                                <figcaption>{r.author}, Google</figcaption>
                            </figure>
                        ))}
                    </div>
                    <p className="hm-google">
                        {google.rating && <span>Google {google.rating.toFixed(1)} / 5 ({google.totalRatings})</span>}
                        <a href="https://g.page/r/CU8Tt-dWqRrqEAE/review" target="_blank" rel="noreferrer" className="hm-next">{t("testimonials.cta")}</a>
                    </p>
                </div>
            </section>

            {/* WERKWIJZE */}
            <section id="werkwijze" className="hm-section hm-cream hm-joined">
                <div className="hm-in">
                    <h2>{t("home.stepsTitle")}</h2>
                    <ol className="hm-steps">
                        {STEPS.map(({ step, fact }, i) => (
                            <li key={step}>
                                <h3>{i + 1}. {steps[step].title}</h3>
                                <p>{steps[step].text}</p>
                                <p className="hm-fact">{facts[fact].v} {facts[fact].l}</p>
                            </li>
                        ))}
                    </ol>
                    <Link to="/werkwijze" className="hm-next">{t("home.allSteps")}</Link>
                </div>
            </section>

            {/* TARIEVEN */}
            <section id="tarieven" className="hm-section">
                <div className="hm-in hm-price">
                    <div>
                        <h2>{t("home.priceA")} <span className="hm-accent">{t("home.priceB")}</span></h2>
                        <p>{t("homePricing.text")}</p>
                        <Link to="/tarieven" className="hm-next">{t("homePricing.cta")}</Link>
                    </div>
                    <div className="hm-plans">
                        {PLANS.map((p) => (
                            <article key={p.key}>
                                <h3>{t(`subscription.plans.${p.key}.name`)}{p.featured && <small>{t("subscription.popular")}</small>}</h3>
                                <p className="hm-amount">{euro(p.monthly)}</p>
                                <p className="hm-terms">{t("subscription.perMonth")}<br />{euro(p.setup)} {t("subscription.setup")}</p>
                                <p>{t(`subscription.plans.${p.key}.tagline`)}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Zwevende sectiebalk, pas zichtbaar na het eerste scherm */}
            <nav className={`hm-bar ${active ? "is-on" : ""}`} aria-label={t("home.barLabel")}>
                <div>
                    {SECTIONS.map((s) => (
                        <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}>{t(s.label)}</a>
                    ))}
                    <i ref={progressRef} aria-hidden="true" />
                </div>
            </nav>
        </>
    );
}
