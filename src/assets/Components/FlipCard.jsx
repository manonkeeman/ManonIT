import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useTranslation } from "react-i18next";
import { FiRotateCw, FiRotateCcw } from "react-icons/fi";
import "./FlipCard.css";

// Kaart met twee kanten. Klik of tik ergens op de kaart, of gebruik de knop.
// Links en knoppen op de kaart doen gewoon hun eigen werk.
// Beide kanten staan in de HTML; de afgewende kant is inert.
export default function FlipCard({ as: Tag = "article", className = "", front, back, flipped, onFlip }) {
    const { t } = useTranslation();
    const [own, setOwn] = useState(false);
    const box = useRef(null);
    const on = flipped ?? own;

    const flip = () => (onFlip ? onFlip(!on) : setOwn(!on));
    const byButton = () => {
        flushSync(flip);
        // De gebruikte knop is nu inert: zet de focus op die van de andere kant
        box.current.querySelector(".flip-side:not([inert]) .flip-btn")?.focus({ preventScroll: true });
    };
    const byCard = (e) => {
        if (e.target.closest("a, button") || window.getSelection()?.toString()) return;
        flip();
    };
    // Kantel licht mee met de muis
    const tilt = (e) => {
        if (e.pointerType !== "mouse") return;
        const r = box.current.getBoundingClientRect();
        box.current.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 12).toFixed(1)}deg`);
        box.current.style.setProperty("--rx", `${((0.5 - (e.clientY - r.top) / r.height) * 9).toFixed(1)}deg`);
    };
    const level = () => { box.current.style.removeProperty("--rx"); box.current.style.removeProperty("--ry"); };

    return (
        <Tag ref={box} className={`flip ${on ? "is-flipped" : ""} ${className}`} onClick={byCard} onPointerMove={tilt} onPointerLeave={level}>
            <div className="flip-in">
                <div className="flip-side flip-front" inert={on}>
                    {front}
                    <button type="button" className="flip-btn" onClick={byButton}><FiRotateCw aria-hidden="true" />{t("flip.more")}</button>
                </div>
                <div className="flip-side flip-back" inert={!on}>
                    {back}
                    <button type="button" className="flip-btn" onClick={byButton}><FiRotateCcw aria-hidden="true" />{t("flip.back")}</button>
                </div>
            </div>
        </Tag>
    );
}
