import { useEffect } from "react";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

// Eén animatielus voor de hele homepage. Leest de scrollstand, loopt er vloeiend
// achteraan en schrijft alleen transform en opacity, zonder React-renders.
//
//  data-fly="x y z draai"  vliegt vanaf die plek (px, graden) naar zijn eigen plek
//  data-depth="0.1"        zweeft langzamer of sneller mee dan de pagina
//  data-out="x y z draai"  vliegt vanuit het eerste scherm de pagina uit
//  data-shot               scherm in de vastgezette projectkiezer
//  data-anchor="afstand helling"  landingsplek voor de twee slashes van het logo
export function useFlight(rootRef, { onProject, onSection, sections }) {
    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
        const nums = (s) => s.split(" ").map(Number);

        const items = [...root.querySelectorAll("[data-fly],[data-depth],[data-out]")].map((el) => ({
            el,
            fly: el.dataset.fly && nums(el.dataset.fly),
            out: el.dataset.out && nums(el.dataset.out),
            depth: Number(el.dataset.depth || 0),
        }));
        const shots = [...root.querySelectorAll("[data-shot]")];
        const anchors = [...root.querySelectorAll("[data-anchor]")].map((el) => {
            const [gap, tilt] = nums(el.dataset.anchor);
            return { el, gap, tilt };
        });
        const pair = root.querySelector(".hm-slashes > div");
        const slashes = [...pair.children];
        const pin = root.querySelector(".hm-pin");
        const scene = root.querySelector(".hm-scene");
        const bar = root.querySelector(".hm-bar i");

        let vh = 0, vw = 0, max = 1;
        let y = window.scrollY;
        let raf = 0, project = 0, section = "";
        let mx = 0, my = 0, tx = 0, ty = 0;

        // Plek zonder transform, via offsetTop, zodat meten de animatie niet stoort
        const measure = () => {
            vh = window.innerHeight; vw = document.documentElement.clientWidth;
            max = Math.max(1, document.documentElement.scrollHeight - vh);
            for (const it of items) {
                let top = 0;
                for (let n = it.el; n; n = n.offsetParent) top += n.offsetTop;
                it.top = top; it.h = it.el.offsetHeight;
            }
        };

        const draw = () => {
            const k = vw < 700 ? 0.45 : 1; // op een telefoon kleinere uitslagen
            for (const { el, fly, out, depth, top, h } of items) {
                if (top - y > vh * 1.6 || y - top - h > vh) continue;
                let x = 0, dy = 0, z = 0, r = 0;
                if (fly) {
                    const p = clamp((vh * 1.05 - (top - y)) / (vh * 0.55));
                    const q = y >= max - 4 ? 0 : (1 - p) ** 2.2;
                    x += fly[0] * q * k; dy += fly[1] * q * k; z += fly[2] * q; r += fly[3] * q;
                }
                if (out) {
                    const q = clamp(y / (vh * 0.95)) ** 1.3;
                    x += out[0] * q * k; dy += out[1] * q * k; z += out[2] * q; r += out[3] * q;
                }
                if (depth) dy += clamp((top + h / 2 - y - vh / 2) / vh, -1.2, 1.2) * depth * vh;
                el.style.transform = `perspective(1100px) translate3d(${x.toFixed(1)}px,${dy.toFixed(1)}px,${z.toFixed(1)}px) rotate(${r.toFixed(2)}deg)`;
            }

            // Projecten: het volgende scherm komt uit de diepte, het vorige vliegt langs je heen
            if (pin && shots.length) {
                const box = pin.getBoundingClientRect();
                const raw = clamp(-box.top / Math.max(1, box.height - vh)) * (shots.length - 1);
                const s = Math.floor(raw) + smooth(clamp((raw % 1 - 0.22) / 0.56));
                shots.forEach((el, i) => {
                    const d = i - s;
                    const a = Math.abs(d);
                    el.style.transform = d >= 0
                        ? `translate3d(${(d * 42).toFixed(2)}%,${(d * -14).toFixed(2)}%,${(-d * 900).toFixed(0)}px) rotateY(${(-d * 32).toFixed(1)}deg)`
                        : `translate3d(${(-d * 14).toFixed(2)}%,${(d * 105).toFixed(2)}%,${(-d * 420).toFixed(0)}px) rotateX(${(-d * 38).toFixed(1)}deg)`;
                    el.style.opacity = clamp(d >= 0 ? 1 - a * 0.75 : 1 - a * 1.7).toFixed(3);
                    el.style.visibility = a > 1.3 ? "hidden" : "visible";
                    el.style.zIndex = 10 - Math.round(d * 2);
                });
                const now = Math.round(s);
                if (now !== project) { project = now; onProject(now); }
            }

            // De twee slashes vliegen van landingsplek naar landingsplek
            const spots = anchors.map(({ el, gap, tilt }) => {
                const b = el.getBoundingClientRect();
                return { x: b.left + b.width / 2, y: b.top + b.height / 2, h: b.height, gap, tilt };
            });
            let i = 0;
            while (i < spots.length - 2 && spots[i + 1].y < vh / 2) i++;
            const a = spots[i], b = spots[i + 1];
            const t = smooth(clamp((clamp((vh / 2 - a.y) / Math.max(1, b.y - a.y)) - 0.25) / 0.6));
            const lift = Math.sin(Math.PI * t);
            const size = mix(a.h, b.h, t) * (1 - (vw < 700 ? 0.75 : 0.35) * lift);
            pair.style.transform = `translate3d(${mix(a.x, b.x, t).toFixed(1)}px,${mix(a.y, b.y, t).toFixed(1)}px,0) scale(${(size / 600).toFixed(4)})`;
            const tilt = mix(a.tilt, b.tilt, t);
            const spin = t * 180 * (i % 2 ? -1 : 1); // halve slag: een slash ziet er daarna weer hetzelfde uit
            const gap = mix(a.gap, b.gap, t) * 300;
            slashes.forEach((el, n) => {
                el.style.transform = `translate3d(${(n ? gap : -gap).toFixed(1)}px,0,0) rotateZ(${(tilt + (n ? spin : -spin)).toFixed(2)}deg)`;
            });

            if (scene) scene.style.transform = `rotateY(${(mx * 7).toFixed(2)}deg) rotateX(${(-my * 5).toFixed(2)}deg)`;
        };

        const readPage = () => {
            bar?.style.setProperty("transform", `scaleX(${clamp(window.scrollY / max).toFixed(3)})`);
            let now = "";
            for (const id of sections) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top < vh * 0.45) now = id;
            }
            if (now !== section) { section = now; onSection(now); }
        };

        const tick = () => {
            raf = 0;
            const target = window.scrollY;
            y += (target - y) * 0.16;
            mx += (tx - mx) * 0.08; my += (ty - my) * 0.08;
            if (Math.abs(target - y) < 0.4) y = target;
            draw();
            if (y !== target || Math.abs(tx - mx) + Math.abs(ty - my) > 0.004) raf = requestAnimationFrame(tick);
        };
        const wake = () => { if (!raf && !reduce.matches) raf = requestAnimationFrame(tick); };
        const onScroll = () => { readPage(); wake(); };
        const onResize = () => { measure(); onScroll(); };
        const onPointer = (e) => {
            if (e.pointerType !== "mouse" || window.scrollY > vh) return;
            tx = (e.clientX / vw) * 2 - 1; ty = (e.clientY / vh) * 2 - 1;
            wake();
        };

        measure(); readPage();
        if (!reduce.matches) { root.classList.add("is-flying"); draw(); }
        const ro = new ResizeObserver(onResize);
        ro.observe(root);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onResize);
        window.addEventListener("pointermove", onPointer, { passive: true });
        return () => {
            ro.disconnect();
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onResize);
            window.removeEventListener("pointermove", onPointer);
            if (raf) cancelAnimationFrame(raf);
        };
        // De callbacks zijn state-setters en de secties een constante
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
}
