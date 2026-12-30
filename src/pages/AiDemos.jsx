import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiMessageCircle, FiMail, FiGlobe, FiCheck } from "react-icons/fi";

import { AI_PRICES } from "./aiPrices.js";

// Voorbeelden met vaste teksten: er draait geen AI en er wordt niets verstuurd.
const ICONS = [FiMessageCircle, FiMail, FiGlobe];

const PHRASES = {
    nl: "Welkom. Fijn dat je er bent.",
    en: "Welcome. Good to have you here.",
    fr: "Bienvenue. Ravis de vous accueillir.",
    de: "Willkommen. Schön, dass du da bist.",
    es: "Bienvenidos. Nos alegra que estéis aquí.",
    it: "Benvenuti. Siamo felici di avervi qui.",
    uk: "Ласкаво просимо. Раді вас бачити.",
};

function Chat({ t }) {
    const [asked, setAsked] = useState([]);
    const [busy, setBusy] = useState(false);
    const timer = useRef(0);
    useEffect(() => () => clearTimeout(timer.current), []);
    const ask = (n) => {
        setAsked((a) => [...a, n]);
        setBusy(true);
        timer.current = setTimeout(() => setBusy(false), 700);
    };
    const open = [1, 2].filter((n) => !asked.includes(n));
    return (
        <>
            <div className="ai-log" aria-live="polite">
                <p className="ai-in">{t("home.ai.bot")}</p>
                {asked.map((n, i) => (
                    <div key={n}>
                        <p className="ai-out">{t(`home.ai.q${n}`)}</p>
                        {busy && i === asked.length - 1
                            ? <p className="ai-in ai-dots" aria-hidden="true"><i /><i /><i /></p>
                            : <p className="ai-in">{t(`home.ai.a${n}`)}</p>}
                    </div>
                ))}
            </div>
            {open.length > 0 && (
                <div className="ai-actions" role="group" aria-label={t("home.ai.ask")}>
                    {open.map((n) => <button key={n} type="button" disabled={busy} onClick={() => ask(n)}>{t(`home.ai.q${n}`)}</button>)}
                </div>
            )}
        </>
    );
}

function Mail({ t }) {
    const [step, setStep] = useState(0);
    return (
        <>
            <div className="ai-log" aria-live="polite">
                <div className="ai-mail"><strong>{t("home.ai.mail")}</strong><p>{t("home.ai.mailText")}</p></div>
                {step > 0 && <div className="ai-mail ai-mail--draft"><strong>{step === 1 ? t("home.ai.draft") : <><FiCheck aria-hidden="true" /> {t("home.ai.sent")}</>}</strong><p>{t("home.ai.draftText")}</p></div>}
            </div>
            {step < 2 && (
                <div className="ai-actions">
                    <button type="button" onClick={() => setStep(step + 1)}>{t(step ? "home.ai.sendBtn" : "home.ai.draftBtn")}</button>
                </div>
            )}
        </>
    );
}

function Translate({ t, lang }) {
    const [pick, setPick] = useState(lang === "en" ? "fr" : "en");
    return (
        <>
            <div className="ai-log" aria-live="polite">
                <p className="ai-phrase" key={pick} lang={pick}>{PHRASES[pick]}</p>
            </div>
            <div className="ai-actions" role="group" aria-label={t("home.ai.pick")}>
                {Object.keys(PHRASES).map((l) => (
                    <button key={l} type="button" aria-pressed={l === pick} onClick={() => setPick(l)}>{l.toUpperCase()}</button>
                ))}
            </div>
        </>
    );
}

export default function AiDemos({ ctaHref }) {
    const { t, i18n } = useTranslation();
    const euro = (n) => new Intl.NumberFormat(i18n.language || "nl", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
    const [tab, setTab] = useState(0);
    const items = t("home.ai.items", { returnObjects: true });
    const Demo = [Chat, Mail, Translate][tab];
    const Icon = ICONS[tab];

    return (
        <section id="ai" className="hm-section">
            <div className="hm-in hm-ai">
                <div data-fly="-140 60 0 -3">
                    <h2>{t("home.ai.a")} {t("home.ai.b")}</h2>
                    <p className="hm-sub">{t("home.ai.sub")}</p>
                    <div className="hm-options">
                        {items.map(([name, desc], i) => {
                            const Ico = ICONS[i];
                            return (
                                <button key={name} type="button" aria-pressed={i === tab} onClick={() => setTab(i)}>
                                    <Ico aria-hidden="true" />
                                    <span><strong>{name}</strong><small>{desc}</small></span>
                                </button>
                            );
                        })}
                    </div>
                    <p className="hm-ai-price">
                        <strong>{t("pricing.from")} {euro(AI_PRICES.setup)}</strong> {t("home.ai.setup")}<br />
                        <strong>{euro(AI_PRICES.only)}</strong> {t("home.ai.month")}
                        <small>{t("home.ai.note")}</small>
                        <small>{t("home.ai.withCare", { price: euro(AI_PRICES.care) })}</small>
                    </p>
                    <a href={ctaHref} className="hm-next">{t("home.ai.cta")}</a>
                </div>
                <div className="hm-ai-stage">
                    <span className="hm-anchor hm-anchor--ai" data-anchor="1.02 19" aria-hidden="true" />
                    <div data-fly="220 160 -500 9" data-depth="-0.05">
                        <div className="ai-window hm-float">
                            <header><Icon aria-hidden="true" /> {items[tab][0]} <em>{t("home.ai.example")}</em></header>
                            <Demo key={tab} t={t} lang={i18n.language} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
