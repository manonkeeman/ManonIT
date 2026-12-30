import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiCode, FiPenTool, FiEdit3, FiSearch, FiCamera, FiShare2 } from "react-icons/fi";
import { Link } from "../assets/Components/LocaleLink.jsx";
import { useLangPrefix } from "../assets/Components/useLangPrefix.js";
import AiDemos from "./AiDemos.jsx";
import { Orbit, Desk, Better, Proof, Stars } from "./HomeExtras.jsx";
import { useFlight } from "./useFlight.js";
import "./Home.css";

// Projecten in de kiezer. De labels zijn dezelfde tags als op /portfolio.
const WORK = [
    { key: "backend",    name: "CasaCrew",         img: "casacrew", sizes: [656],       phone: 221, route: "/backendstudentendashboard",   tags: ["webapp", "payments", "login"] },
    { key: "frontend",   name: "Villa Vredestein", img: "villa",    sizes: [640, 1200], phone: 360, route: "/frontendvredestein",          tags: ["lang6", "uxui", "seogeo"] },
    { key: "casareille", name: "Casa Reille",      img: "reille",   sizes: [656],       phone: 221, route: "/journal/website-vakantiehuis", tags: ["booking", "multilingual"], building: true },
    { key: "bigthree",   name: "The Big Three",    img: "bigthree", sizes: [640, 1200], phone: 360, route: "/thebigthree",                 tags: ["lang3", "cms", "seogeo"] },
];

// Echte schermafbeelding van een klantsite, los of op een telefoon
function Screen({ work, phone = false, eager = false, alt = "" }) {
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

// Projectprijzen, gelijk aan /tarieven
const PLANS = [
    { key: "custom", price: 4250 },
    { key: "cms",    price: 2450, featured: true },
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

    const current = WORK[project];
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
                            <div className="hm-s1" data-out="260 -260 -200 14"><div className="hm-float hm-float--b"><Screen work={WORK[2]} /></div></div>
                            <div className="hm-s2" data-out="-60 -120 320 -6"><Link to={WORK[0].route} className="hm-float"><Screen work={WORK[0]} eager alt="CasaCrew" /></Link></div>
                            <div className="hm-s3" data-out="-420 -60 420 -24"><div className="hm-float hm-float--c"><Screen work={WORK[1]} phone /></div></div>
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
                            <div className="hm-options">
                                {WORK.map((p, i) => (
                                    <button key={p.key} type="button" aria-pressed={i === project} onClick={() => showProject(i)}>
                                        <span><strong>{p.name}</strong><small>{t(`portfolio.projects.${p.key}.desc`)}</small></span>
                                    </button>
                                ))}
                            </div>
                            <Link to="/portfolio" className="hm-next">{t("home.allWork")}</Link>
                        </div>
                        <div className="hm-shots">
                            <span className="hm-anchor hm-anchor--work" data-anchor="1.1 19" aria-hidden="true" />
                            {WORK.map((p, i) => (
                                <Link key={p.key} to={p.route} className={i === project ? "is-now" : ""} data-shot tabIndex={i === project ? undefined : -1} aria-hidden={i === project ? undefined : true}>
                                    <Screen work={p} alt={`Website ${p.name}`} />
                                    <Screen work={p} phone />
                                </Link>
                            ))}
                        </div>
                        <ul className="hm-tags" key={current.key}>
                            {current.building && <li>{t("portfolio.status.inDevelopment")}</li>}
                            {current.tags.map((tag) => <li key={tag}>{t(`portfolio.tags.${tag}`)}</li>)}
                        </ul>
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
                <div className="hm-in hm-price">
                    <div>
                        <span className="hm-anchor hm-anchor--price" data-anchor="0.3 19" aria-hidden="true" />
                        <h2>{t("home.priceTitle")}</h2>
                        <p>{t("home.priceText")}</p>
                        <Link to="/tarieven" className="hm-next">{t("nav.pricing")}</Link>
                    </div>
                    <div className="hm-plans">
                        {PLANS.map((p, i) => (
                            <article key={p.key} data-fly={`${i ? 240 : 120} ${i ? 200 : 120} -300 ${i ? 12 : 7}`} data-depth={i ? -0.05 : 0.04}>
                                <h3>{t(`pricing.packages.${p.key}.name`)}{p.featured && <small>{t("pricing.popular")}</small>}</h3>
                                <p className="hm-amount"><span>{t("pricing.from")}</span> {euro(p.price)}</p>
                                <p className="hm-terms">{t("pricing.vat")}</p>
                                <p>{t(`pricing.packages.${p.key}.tagline`)}</p>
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
                    <i aria-hidden="true" />
                </div>
            </nav>
            <span className="hm-anchor hm-anchor--end" data-anchor="0.3 19" aria-hidden="true" />
        </div>
    );
}
