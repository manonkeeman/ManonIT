import { Link } from "../assets/Components/LocaleLink.jsx";
import { useLangPrefix } from "../assets/Components/useLangPrefix.js";
import { useTranslation } from "react-i18next";
import { FiMail } from "react-icons/fi";
import FlipCard from "../assets/Components/FlipCard.jsx";
import Seo from "../assets/Components/Seo.jsx";
import { MockupPicture } from "../assets/Helpers/imageHelpers.jsx";
import { CASA_REILLE_URL } from "../assets/Helpers/links.js";


// Zonder eigen projectpagina linkt de titel direct naar de live site
function Title({ p }) {
    if (p.route) return <Link to={p.route}>{p.title}</Link>;
    return p.liveUrl ? <a href={p.liveUrl} target="_blank" rel="noreferrer">{p.title}</a> : p.title;
}

const projects = [
    {
        key: "backend",
        title: "CasaCrew · Verhuurapp voor hospita's",
        tags: ["webapp", "uxui", "login", "payments", "seogeo"],
        route: "/backendstudentendashboard",
        base: "/Portfolio/casacrew-mockup",
        liveUrl: "https://casacrew.nl",
        journalLink: "/journal/verhaal-achter-casacrew",
        num: "01",
    },
    {
        key: "frontend",
        title: "Webdesign · Villa Vredestein",
        tags: ["webdesign", "uxui", "lang6", "seogeo"],
        route: "/frontendvredestein",
        base: "/Portfolio/villa-vredestein-mockup",
        liveUrl: "https://villavredestein.com",
        journalLink: "/journal/website-villa-vredestein",
        num: "02",
    },
    {
        key: "acupuncture",
        title: "Webdesign · Acupuncture by Saskia",
        tags: ["webdesign", "wordpress", "uxui", "seogeo"],
        route: "/webdesignacupuncture",
        base: "/Portfolio/acupuncture-mockup",
        num: "03",
    },
    {
        key: "bigthree",
        title: "Webdesign · The Big Three",
        tags: ["webdesign", "uxui", "cms", "lang3", "seogeo"],
        route: "/thebigthree",
        base: "/Portfolio/de-grote-drie-mockup",
        liveUrl: "https://thebigthree.nl",
        journalLink: "/journal/samenwerking-the-big-three",
        num: "04",
    },
    {
        key: "marieboddaert",
        title: "Webdesign · Marie H. Boddaert",
        tags: ["webdesign", "uxui", "cms", "seogeo"],
        route: "/marieboddaert",
        base: "/Portfolio/marie-boddaert-blog-mockup",
        num: "05",
        journalLink: "/journal/pastelvanbuiten",
    },
    {
        key: "casareille",
        status: "inDevelopment",
        title: "Webdesign · Casa Reille",
        tags: ["webdesign", "uxui", "booking", "multilingual", "seogeo"],
        base: "/Portfolio/casa-reille-mockup",
        liveUrl: CASA_REILLE_URL,
        num: "06",
    },
    {
        key: "medea",
        title: "Webdesign · Medea Vioolbouw",
        tags: ["webdesign", "uxui", "seogeo"],
        base: "/Portfolio/medea-vioolbouw-mockup",
        num: "07",
    },
    {
        key: "carpediem",
        title: "Webdesign · Carpe Diem",
        tags: ["webdesign", "uxui", "seogeo"],
        base: "/Portfolio/carpe-diem-mockup",
        num: "08",
    },
];

export default function Portfolio({ asPage = false }) {
    const { t } = useTranslation();
    const prefix = useLangPrefix();

    const Heading = asPage ? "h1" : "h2";
    return (
        <section id="portfolio" className="section portfolio-section">
            {asPage && <Seo title={t("seo.portfolioPage.title")} description={t("seo.portfolioPage.description")} path="/portfolio" />}

            <div className="section-head">
                <p className="eyebrow">{t('portfolio.label')}</p>
                <Heading>{t('portfolio.title')}</Heading>
                <p>{t('portfolio.intro')}</p>
            </div>

            <div className="pf-grid">
                {projects.map((p) => (
                    <FlipCard
                        key={p.key}
                        className="pf-card"
                        front={<>
                            <div className="card-media">
                                <MockupPicture base={p.base} alt={p.title} sizes="(max-width: 700px) 92vw, 560px" />
                            </div>
                            <div className="pf-body">
                                <h2><Title p={p} /></h2>
                                {p.status && <span className="tag">{t(`portfolio.status.${p.status}`)}</span>}
                            </div>
                        </>}
                        back={
                            <div className="pf-body">
                                <p className="pf-name">{p.title}</p>
                                <p className="pf-desc">{t(`portfolio.projects.${p.key}.desc`)}</p>
                                <div className="card-tags">
                                    {p.tags.map((tag) => <span key={tag} className="tag">{t(`portfolio.tags.${tag}`)}</span>)}
                                </div>
                                <div className="pf-actions">
                                    {p.route && <Link to={p.route} className="btn btn-primary" data-arrow>{t("portfolio.viewBtn")}</Link>}
                                    {p.journalLink && <Link to={p.journalLink} className="pf-link">{t("portfolio.readStory")}</Link>}
                                    {p.liveUrl && (
                                        <a href={p.liveUrl} target="_blank" rel="noreferrer" className={p.route ? "pf-link" : "btn btn-primary"}>
                                            {p.route ? p.liveUrl.replace(/^https?:\/\//, "").replace(/\/.*$/, "") : t("portfolio.viewSite")} ↗
                                        </a>
                                    )}
                                </div>
                            </div>
                        }
                    />
                ))}
            </div>

            <div className="pf-cta">
                <h2>{t("portfolio.cta.title")}</h2>
                <p>{t("portfolio.cta.sub")}</p>
                <a href={`${prefix}/#contact`} className="btn btn-primary" data-arrow><FiMail aria-hidden="true" />{t("portfolio.cta.btn")}</a>
            </div>

            <style>{`
        .portfolio-section { padding: clamp(56px, 8vw, 96px) 20px; }
        .pf-grid { max-width: 1160px; margin: 0 auto; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px; }
        .card-media { aspect-ratio: 3/2; overflow: hidden; }
        .card-media picture, .card-media img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: 0; }
        .pf-card .flip-btn { margin: auto 28px 10px; }
        .pf-body { padding: 24px 28px 6px; }
        .flip-front .pf-body { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 14px; }
        .pf-body h2 { margin: 0; font-size: clamp(1.2rem, 2vw, 1.5rem); line-height: 1.25; }
        .pf-body h2 a:hover { text-decoration: underline; text-decoration-color: var(--accent); text-underline-offset: 5px; }
        .pf-name { margin: 6px 0 10px; font-weight: 500; color: var(--accent-ink); }
        .pf-desc { font-size: clamp(1.05rem, 1.6vw, 1.25rem); line-height: 1.6; margin: 0 0 20px; }
        .card-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 26px; }
        .tag { font-size: .85rem; padding: 4px 12px; border: 1px solid var(--border); border-radius: 999px; color: var(--muted); background: var(--bg); white-space: nowrap; }
        .pf-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 22px; }
        .pf-link { display: inline-flex; align-items: center; min-height: 44px; font-weight: 500; text-decoration: underline !important; text-decoration-color: var(--accent) !important; text-underline-offset: 5px; }
        .pf-cta { max-width: 780px; margin: 72px auto 0; padding: 44px 24px; text-align: center; border-radius: 26px; background: var(--card); border: 1px solid var(--border); box-shadow: var(--shadow); }
        .pf-cta h2 { margin: 0 0 8px; }
        .pf-cta p { margin: 0 0 22px; color: var(--muted); }
        @media (max-width: 760px) {
          .portfolio-section { padding: 48px 16px; }
          .pf-grid { grid-template-columns: minmax(0, 1fr); gap: 24px; }
          .pf-body { padding: 18px 20px 4px; }
          .pf-card .flip-btn { margin: auto 20px 8px; }
        }
      `}</style>
        </section>
    );
}
