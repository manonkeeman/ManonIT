import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useFlight } from "../../pages/useFlight.js";
import "./PageMotion.css";

const CARDS = ["-150 90 -340 -7", "0 150 -440 3", "150 90 -340 7"];

// Welke blokken vliegen, en vanwaar: "x y z draai", bij meer waarden om en om.
// Zo krijgt elke pagina dezelfde beweging als de homepage zonder eigen code.
const FLY = [
    [".price-card, .care-plan, .sub-card, .vr-card, .mb-card, .bt-card, .journal-card", CARDS],
    [".cmp-card, .dx-service, .pf-card", ["-170 80 -340 -6", "170 80 -340 6"]],
    [".wk-step .wk-card", ["-190 60 -320 -8", "190 60 -320 8"], ".wk-step"],
    [".faq-item, .dx-acc details, .dx-job", ["110 40 -160 2", "150 40 -200 -2"]],
    [".about-skills li", ["-80 40 -160 -5", "80 40 -160 5"]],
    [".about-stack span", ["-60 70 -200 -24", "0 100 -260 18", "60 70 -200 24"]],
    [".dx-book-cover, .dx-iv-side figure", ["-170 60 -360 -11"]],
    [".about-journal-cta", ["170 60 -300 8"]],
    [".care-intro, .dx-book-copy, .vr-intro, .mb-intro, .bt-intro", ["-90 50 -180 0"]],
    [".mb-approach, .bt-challenge, .price-extras, .wk-end, .pf-cta, .blog-cta", ["0 110 -340 -3"]],
    [".section-head:has(> h2), .dx-section > .container > .dx-h2", ["0 80 -240 0"]],
    [".blog-body .note", ["70 50 -200 3", "-70 50 -200 -3"]],
];
// Eerste scherm: vliegt uit beeld zodra je scrollt
const OUT = [
    [".vr-hero-image, .mb-hero-image, .bt-hero-image, .dx-hero-visual picture, .about-photo", "150 -70 -260 9"],
    [".dx-chip-float", "-90 -160 160 -12"],
    [".wk-facts li:nth-child(odd)", "-120 -90 120 -9"],
    [".wk-facts li:nth-child(even)", "120 -90 120 9"],
    [".blog-cover, .story-cover", "0 -50 -260 -3"],
];

const collect = (root) => {
    for (const [selector, from, within] of FLY) {
        root.querySelectorAll(selector).forEach((el) => {
            const spot = within ? el.closest(within) : el;
            el.dataset.fly = from[[...spot.parentElement.children].filter((n) => n.matches(within || selector)).indexOf(spot) % from.length];
        });
    }
    for (const [selector, to] of OUT) root.querySelectorAll(selector).forEach((el) => { el.dataset.out = to; });
};

let visited = false; // eerste pagina staat er al door prerendering, daarna vliegt elke pagina binnen

export default function PageMotion({ children }) {
    const { pathname } = useLocation();
    return <Flight key={pathname}>{children}</Flight>;
}

function Flight({ children }) {
    const root = useRef(null);
    const [entering] = useState(visited);
    useFlight(root, { collect });
    useEffect(() => { visited = true; }, []);
    return (
        <div className={`pm ${entering ? "is-entering" : ""}`} ref={root}>
            <div className="hm-slashes" aria-hidden="true"><div><i /><i /></div></div>
            <div className="pm-bar hm-bar" aria-hidden="true"><i /></div>
            {["head", "a", "b", "c", "end"].map((k) => (
                <span key={k} className={`hm-anchor pm-anchor--${k}`} data-anchor={k === "head" ? "0 19" : "0.38 19"} aria-hidden="true" />
            ))}
            {children}
        </div>
    );
}
