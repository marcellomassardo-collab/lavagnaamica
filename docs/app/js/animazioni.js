// Spiegazioni animate brevi, da guardare prima di un esercizio su un argomento nuovo.
// Ogni spiegazione è fatta di pochi passi: un disegno che si muove e una frase, letta ad alta voce.
// Le frasi sono state controllate una per una: semplici, ma senza semplificazioni che diventano errori.

import { el, pulsanteVoce } from "./ui.js";
import { parla, zitto } from "./voce.js";
import { impostazioni } from "./impostazioni.js";
import { movimentoRidotto } from "./scena.js";
import { ANIMAZIONI } from "./modello.js";
import { animazioniTerza } from "./animazioni-terza.js";
import { animazioniScienza } from "./animazioni-scienza.js";
import { frasePerBambini, chiudiParola } from "./parole.js";

const NS = "http://www.w3.org/2000/svg";
function s(tag, attr, ...figli) {
  const n = document.createElementNS(NS, tag);
  Object.entries(attr || {}).forEach(([k, v]) => n.setAttribute(k, v));
  figli.flat(Infinity).forEach(f => f && n.append(typeof f === "string" ? document.createTextNode(f) : f));
  return n;
}
const scritta = (x, y, t, attr) => s("text", Object.assign({ x, y, "text-anchor": "middle", class: "sp-scritta" }, attr), t);
const etichetta = (x, y, t, misura) => scritta(x, y, t, { "font-size": misura || 22, "font-weight": 800, fill: "#1D2329",
  stroke: "#fff", "stroke-width": 6, "paint-order": "stroke", "stroke-linejoin": "round" });
const etichettaCielo = (x, y, t, misura) => scritta(x, y, t, { "font-size": misura || 18, "font-weight": 800, fill: "#fff",
  stroke: "#0B1020", "stroke-width": 5, "paint-order": "stroke", "stroke-linejoin": "round" });

// numeri «a caso» ma sempre uguali: le stelle non cambiano posto ogni volta che si apre la spiegazione
function dado(seme) {
  let x = seme;
  return () => (x = (x * 16807) % 2147483647) / 2147483647;
}
const vedi = (n, si) => { n.style.opacity = si ? 1 : 0; };
const anima = (n, si) => n.classList.toggle("sp-va", !!si);

function ciclo(fn) {
  let id = 0, attivo = true;
  const giro = t => { if (!attivo) return; fn(t); id = requestAnimationFrame(giro); };
  if (movimentoRidotto()) fn(0); else id = requestAnimationFrame(giro);
  return () => { attivo = false; cancelAnimationFrame(id); };
}

function cielo(svg, seme, quante) {
  const r = dado(seme);
  svg.append(s("rect", { width: 800, height: 450, fill: "#0B1020" }));
  const g = s("g", {});
  for (let i = 0; i < quante; i++) g.append(s("circle", { cx: (r() * 800).toFixed(1), cy: (r() * 450).toFixed(1), r: (0.4 + r() * 1.1).toFixed(2), fill: "#fff", opacity: (0.3 + r() * 0.6).toFixed(2) }));
  svg.append(g);
}

/* ---------- solidi, liquidi e gas ---------- */
const STATI = {
  passi: [
    "Tutte le cose sono fatte di particelle piccolissime, così piccole che non si vedono nemmeno con una lente.",
    "Nei SOLIDI le particelle sono vicinissime e ordinate: vibrano, ma restano al loro posto. Per questo un solido ha una forma sua.",
    "Nei LIQUIDI le particelle sono vicine ma scivolano l'una sull'altra: il liquido prende la forma del recipiente.",
    "Nei GAS le particelle sono lontane tra loro e si muovono veloci in tutte le direzioni: il gas occupa tutto lo spazio che trova.",
    "Se scaldiamo, le particelle si muovono di più: il ghiaccio fonde e diventa acqua, l'acqua evapora e diventa vapore."
  ],
  crea(svg) {
    const r = dado(7);
    svg.append(s("rect", { width: 800, height: 450, fill: "#EEF4F8" }));
    svg.append(s("defs", {}, s("marker", { id: "sp-punta", viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" },
      s("path", { d: "M0 0 L10 5 L0 10 Z", fill: "#E0332B" }))));
    const scatole = [["SOLIDO", "#9B7448"], ["LIQUIDO", "#2F8FD8"], ["GAS", "#8FA3B5"]].map(([nome, colore], k) => {
      const x = 40 + k * 250;
      const g = s("g", { class: "sp-sfuma" },
        s("rect", { x, y: 70, width: 220, height: 280, rx: 18, fill: "#fff", stroke: "#9AA8B4", "stroke-width": 4 }),
        scritta(x + 110, 395, nome, { "font-size": 30, "font-weight": 800, fill: "#1D2329" }));
      svg.append(g);
      return { g, x, colore, p: [] };
    });
    const [sol, liq, gas] = scatole;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) sol.p.push({ bx: sol.x + 35 + i * 30, by: 328 - j * 30 });
    for (let i = 0; i < 26; i++) liq.p.push({ x: liq.x + 20 + r() * 180, y: 225 + r() * 105, vx: r() - .5, vy: r() - .5 });
    for (let i = 0; i < 9; i++) gas.p.push({ x: gas.x + 20 + r() * 180, y: 90 + r() * 240, vx: (r() - .5) * 7, vy: (r() - .5) * 7 });
    scatole.forEach(sc => sc.p.forEach(p => { p.n = s("circle", { r: 13, fill: sc.colore, stroke: "#fff", "stroke-width": 2 }); sc.g.append(p.n); }));
    const frecce = s("g", { class: "sp-sfuma" },
      s("path", { d: "M170 62 Q 275 8 380 62", fill: "none", stroke: "#E0332B", "stroke-width": 5, "marker-end": "url(#sp-punta)" }),
      s("path", { d: "M420 62 Q 525 8 630 62", fill: "none", stroke: "#E0332B", "stroke-width": 5, "marker-end": "url(#sp-punta)" }),
      etichetta(275, 30, "calore: fonde", 20), etichetta(525, 30, "calore: evapora", 20));
    svg.append(frecce);
    const dentro = (p, x0, x1, y0, y1) => {
      if (p.x < x0 || p.x > x1) { p.vx *= -1; p.x = Math.min(Math.max(p.x, x0), x1); }
      if (p.y < y0 || p.y > y1) { p.vy *= -1; p.y = Math.min(Math.max(p.y, y0), y1); }
    };
    const ferma = ciclo(t => {
      sol.p.forEach(p => { p.n.setAttribute("cx", p.bx + Math.sin(t / 45 + p.bx) * 2.2); p.n.setAttribute("cy", p.by + Math.cos(t / 40 + p.by) * 2.2); });
      liq.p.forEach(p => {
        p.vx = (p.vx + (r() - .5) * .35) * .96; p.vy = (p.vy + (r() - .5) * .35) * .96;
        p.x += p.vx; p.y += p.vy; dentro(p, liq.x + 16, liq.x + 204, 215, 334);
        p.n.setAttribute("cx", p.x); p.n.setAttribute("cy", p.y);
      });
      gas.p.forEach(p => { p.x += p.vx; p.y += p.vy; dentro(p, gas.x + 16, gas.x + 204, 86, 334); p.n.setAttribute("cx", p.x); p.n.setAttribute("cy", p.y); });
    });
    return {
      vai(k) {
        scatole.forEach((sc, i) => { sc.g.style.opacity = k >= 1 && k <= 3 && i !== k - 1 ? .3 : 1; });
        vedi(frecce, k === 4);
      },
      ferma
    };
  }
};

/* ---------- il ciclo dell'acqua ---------- */
const ACQUA = {
  passi: [
    "L'acqua della Terra non si consuma: si muove sempre, in un giro senza fine. È il ciclo dell'acqua.",
    "EVAPORAZIONE: il sole scalda l'acqua del mare, dei laghi e dei fiumi. L'acqua diventa vapore, che non si vede, e sale in alto.",
    "CONDENSAZIONE: in alto l'aria è fredda. Il vapore si raffredda e diventa tante goccioline piccolissime: si formano le nuvole.",
    "PRECIPITAZIONE: le goccioline si uniscono e diventano pesanti. Cadono come pioggia, oppure come neve o grandine quando fa molto freddo.",
    "L'acqua scorre nei fiumi e sotto terra e torna al mare. Il sole la scalda di nuovo, e il giro ricomincia!"
  ],
  crea(svg) {
    svg.append(s("defs", {}, s("linearGradient", { id: "sp-cielo", x1: 0, y1: 0, x2: 0, y2: 1 },
      s("stop", { offset: 0, "stop-color": "#9FD3F0" }), s("stop", { offset: 1, "stop-color": "#E8F6FC" }))));
    svg.append(s("rect", { width: 800, height: 450, fill: "url(#sp-cielo)" }));
    const sole = s("g", {}, s("g", { class: "sp-pulsa" },
      s("circle", { cx: 100, cy: 85, r: 40, fill: "#FFD23F" }),
      Array.from({ length: 8 }, (x, k) => {
        const a = k * Math.PI / 4;
        return s("line", { x1: 100 + Math.cos(a) * 52, y1: 85 + Math.sin(a) * 52, x2: 100 + Math.cos(a) * 70, y2: 85 + Math.sin(a) * 70, stroke: "#FFB800", "stroke-width": 6, "stroke-linecap": "round" });
      })));
    const mare = s("path", { d: "M0 330 Q 50 318 100 330 T 200 330 T 300 330 T 400 330 L 440 330 L 440 450 L 0 450 Z", fill: "#2F8FD8" });
    const terra = s("polygon", { points: "425,450 440,336 520,318 600,200 650,128 700,200 760,288 800,300 800,450", fill: "#74A85A" });
    const neve = s("polygon", { points: "619,175 650,128 681,175 666,167 650,180 634,167", fill: "#fff", class: "sp-sfuma" });
    const fiumeD = "M 652 190 C 640 240, 600 272, 560 300 S 480 334, 432 342";
    const fiume = s("g", {},
      s("path", { d: fiumeD, fill: "none", stroke: "#2F8FD8", "stroke-width": 10, "stroke-linecap": "round" }),
      s("path", { d: fiumeD, fill: "none", stroke: "#CFEAFF", "stroke-width": 3, "stroke-dasharray": "14 16", class: "sp-scorre" }));
    const vapore = s("g", { class: "sp-sfuma" }, Array.from({ length: 9 }, (x, k) =>
      s("path", { d: `M${60 + k * 40} 318 q 6 -8 0 -16 q -6 -8 0 -16`, fill: "none", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round",
        class: "sp-sale", style: "animation-delay:" + (k * 0.29).toFixed(2) + "s" })));
    const nuvola = s("g", { class: "sp-sfuma" }, s("g", { transform: "translate(540 78)" },
      [[0, 10, 34], [38, -6, 42], [80, 8, 34], [40, 22, 36]].map(([x, y, r]) => s("circle", { cx: x, cy: y, r, fill: "#fff", stroke: "#B8C7D3", "stroke-width": 3 })),
      s("rect", { x: -6, y: 8, width: 92, height: 34, fill: "#fff" })));
    const pioggia = s("g", { class: "sp-sfuma" }, Array.from({ length: 8 }, (x, k) =>
      s("line", { x1: 548 + k * 14, y1: 126, x2: 544 + k * 14, y2: 144, stroke: "#2F8FD8", "stroke-width": 4, "stroke-linecap": "round",
        class: "sp-cade", style: "animation-delay:" + ((k * 0.37) % 1.1).toFixed(2) + "s" })));
    const nomi = [
      etichetta(230, 270, "EVAPORAZIONE", 26), etichetta(580, 34, "CONDENSAZIONE", 26),
      etichetta(705, 252, "PRECIPITAZIONE", 22), etichetta(520, 425, "SCORRIMENTO", 24)
    ].map(n => { n.classList.add("sp-sfuma"); return n; });
    svg.append(sole, mare, terra, neve, fiume, vapore, nuvola, pioggia, ...nomi);
    return {
      vai(k) {
        anima(sole, k === 1);
        vedi(vapore, k === 1 || k === 2);
        vedi(nuvola, k >= 2);
        vedi(pioggia, k === 3);
        vedi(neve, k >= 3);
        anima(fiume, k === 4);
        nomi.forEach((n, i) => vedi(n, k === 4 || k === i + 1));
      },
      ferma() {}
    };
  }
};

/* ---------- dal seme al frutto ---------- */
const PIANTA = {
  passi: [
    "Dentro il seme c'è una piccola pianta che aspetta, con una scorta di cibo. Per nascere ha bisogno di acqua, aria e del giusto calore.",
    "GERMINAZIONE: il seme si gonfia d'acqua e si apre. Prima esce la radice, che scende nel terreno; poi il germoglio, che sale verso la luce.",
    "La pianta cresce: il fusto si allunga e spuntano le foglie. Con la luce del sole, le foglie producono il nutrimento per tutta la pianta.",
    "Arriva il FIORE. Gli insetti, come le api, portano il polline da un fiore all'altro: così il fiore può diventare frutto.",
    "Il fiore si trasforma in FRUTTO. Dentro il frutto ci sono i semi: da ogni seme può nascere una nuova pianta."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#EAF6FF" }));
    svg.append(s("rect", { y: 330, width: 800, height: 120, fill: "#8B5E3C" }));
    const sole = s("g", { class: "sp-sfuma" }, s("circle", { cx: 700, cy: 70, r: 36, fill: "#FFD23F" }));
    const gocce = s("g", { class: "sp-sfuma" }, [340, 400, 460].map((x, k) =>
      s("path", { d: `M${x} 240 q 9 14 0 20 q -9 -6 0 -20 z`, fill: "#2F8FD8", class: "sp-cade", style: "animation-delay:" + (k * 0.35) + "s" })));
    const seme = s("ellipse", { cx: 400, cy: 372, rx: 18, ry: 11, fill: "#C99A5B", stroke: "#7A5530", "stroke-width": 3, class: "sp-sfuma" });
    const traccia = (d, colore, spessore) => s("path", { d, fill: "none", stroke: colore, "stroke-width": spessore, "stroke-linecap": "round", pathLength: 1, class: "sp-traccia" });
    const radici = traccia("M400 380 C 398 400, 386 418, 372 440 M400 380 C 404 402, 416 418, 432 438 M400 382 L 401 446", "#F1E3C6", 5);
    const fusto = traccia("M400 364 C 398 300, 404 230, 400 162", "#3C9A3C", 9);
    const foglia = (x, y, a) => s("g", { transform: `translate(${x} ${y}) rotate(${a})` },
      s("path", { d: "M0 0 C 20 -18, 50 -18, 66 0 C 50 18, 20 18, 0 0 Z", fill: "#4CB050", class: "sp-cresce" }));
    const foglie = [foglia(399, 270, 200), foglia(401, 232, -20), foglia(399, 200, 205)];
    const fiore = s("g", { transform: "translate(400 150)" }, s("g", { class: "sp-cresce" },
      Array.from({ length: 6 }, (x, k) => s("circle", { cx: Math.cos(k * Math.PI / 3) * 20, cy: Math.sin(k * Math.PI / 3) * 20, r: 16, fill: "#F38BB5" })),
      s("circle", { r: 13, fill: "#FFD23F" })));
    const ape = s("g", { class: "sp-sfuma" }, s("g", { transform: "translate(400 120)" }, s("g", { class: "sp-ronza" },
      s("ellipse", { cx: -4, cy: -12, rx: 8, ry: 6, fill: "#fff", opacity: .9 }), s("ellipse", { cx: 6, cy: -12, rx: 8, ry: 6, fill: "#fff", opacity: .9 }),
      s("ellipse", { rx: 13, ry: 9, fill: "#FFD23F", stroke: "#1D2329", "stroke-width": 2 }),
      s("line", { x1: -3, y1: -8, x2: -3, y2: 8, stroke: "#1D2329", "stroke-width": 3 }), s("line", { x1: 4, y1: -8, x2: 4, y2: 8, stroke: "#1D2329", "stroke-width": 3 }))));
    const frutto = s("g", { transform: "translate(400 158)" }, s("g", { class: "sp-cresce" },
      s("path", { d: "M2 -36 q 10 -16 26 -12 q -10 12 -26 12", fill: "#4CB050" }),
      s("circle", { r: 38, fill: "#E0332B" }), s("circle", { r: 29, fill: "#FFF4D6" }),
      [[-8, -6, -30], [8, -6, 30], [-8, 8, 30], [8, 8, -30]].map(([x, y, a]) => s("ellipse", { cx: x, cy: y, rx: 4, ry: 7, fill: "#5A3A1E", transform: `rotate(${a} ${x} ${y})` }))));
    const nomi = [etichetta(400, 300, "SEME"), etichetta(530, 400, "RADICE"), etichetta(520, 240, "FOGLIE"), etichetta(530, 160, "FIORE"), etichetta(530, 165, "FRUTTO")]
      .map(n => { n.classList.add("sp-sfuma"); return n; });
    svg.append(sole, gocce, radici, fusto, ...foglie, seme, fiore, ape, frutto, ...nomi);
    const cresci = (n, si) => n.querySelector(".sp-cresce").classList.toggle("sp-grande", !!si);
    return {
      vai(k) {
        vedi(gocce, k === 0);
        vedi(sole, k >= 2);
        seme.style.opacity = k <= 1 ? 1 : 0.35;
        radici.style.strokeDashoffset = k >= 1 ? 0 : 1;
        fusto.style.strokeDashoffset = k >= 2 ? 0 : k === 1 ? 0.88 : 1;
        foglie.forEach(f => cresci(f, k >= 2));
        cresci(fiore, k === 3);
        vedi(ape, k === 3);
        cresci(frutto, k === 4);
        nomi.forEach((n, i) => vedi(n, i === k));
      },
      ferma() {}
    };
  }
};

/* ---------- il sistema solare ---------- */
// nome, distanza (raggio dell'orbita nel disegno), grandezza, colore: né le distanze né le grandezze sono in scala
const PIANETI = [
  ["MERCURIO", 58, 4, "#B5A28A"], ["VENERE", 82, 6, "#E8C47C"], ["TERRA", 108, 6.5, "#3E8EDE"], ["MARTE", 134, 5, "#D2553A"],
  ["GIOVE", 185, 14, "#D9A066"], ["SATURNO", 240, 11, "#E3C77A"], ["URANO", 300, 9, "#8FD6E0"], ["NETTUNO", 355, 9, "#4169E1"]
];

function sistemaSolare(g, cx, cy, schiaccia, conNomi) {
  g.append(s("circle", { cx, cy, r: 46, fill: "#FFC93C", opacity: .25 }), s("circle", { cx, cy, r: 30, fill: "#FFC93C" }));
  return PIANETI.map(([nome, rx, r, colore], k) => {
    g.append(s("ellipse", { cx, cy, rx, ry: rx * schiaccia, fill: "none", stroke: "#fff", "stroke-opacity": .22, "stroke-width": 1.5 }));
    const p = s("g", {}, s("circle", { r, fill: colore }),
      nome === "SATURNO" ? s("ellipse", { rx: r * 2.1, ry: r * .6, fill: "none", stroke: "#E3C77A", "stroke-width": 2.5 }) : null,
      conNomi ? etichettaCielo(0, r + 18, nome, 15) : null);
    g.append(p);
    return { p, rx, ry: rx * schiaccia, cx, cy, a: k * 2.1, w: (2 * Math.PI / 8000) * Math.pow(108 / rx, 1.5), nome: p.lastChild };
  });
}
const metti = (q, a) => q.p.setAttribute("transform", `translate(${(q.cx + Math.cos(a) * q.rx).toFixed(1)} ${(q.cy + Math.sin(a) * q.ry).toFixed(1)})`);

function giornoNotte(g) {
  g.append(s("defs", {}, s("clipPath", { id: "sp-globo" }, s("circle", { cx: 520, cy: 225, r: 120 }))));
  g.append(s("circle", { cx: 110, cy: 225, r: 62, fill: "#FFC93C" }), etichettaCielo(110, 325, "SOLE", 22));
  for (let k = 0; k < 5; k++) g.append(s("line", { x1: 190, y1: 145 + k * 40, x2: 380, y2: 145 + k * 40, stroke: "#FFE58A", "stroke-width": 3, "stroke-dasharray": "10 10", opacity: .7 }));
  const terre = s("g", {});
  const continenti = "M0 -60 c 30 -20 70 -10 80 20 c 10 30 -30 40 -20 70 c 8 25 -20 45 -45 30 c -30 -20 -45 -60 -15 -120 z " +
    "M150 -90 c 40 -10 70 10 60 40 c -10 30 -50 20 -70 0 c -15 -15 -5 -35 10 -40 z M140 10 c 30 0 50 30 40 60 c -10 30 -40 30 -50 0 c -8 -25 -10 -55 10 -60 z";
  for (let k = -1; k <= 2; k++) terre.append(s("path", { d: continenti, fill: "#5FAE4E", transform: `translate(${k * 260} 0)` }));
  const globo = s("g", { "clip-path": "url(#sp-globo)" }, s("circle", { cx: 520, cy: 225, r: 120, fill: "#2F7FD1" }), s("g", { transform: "translate(400 225)" }, terre),
    s("path", { d: "M520 105 A 120 120 0 0 1 520 345 Z", fill: "#04081A", opacity: .72 }));
  g.append(globo, etichettaCielo(450, 380, "GIORNO", 22), etichettaCielo(600, 380, "NOTTE", 22));
  return terre;
}

const SISTEMA = {
  passi: [
    "Il SOLE è una stella: un'enorme palla di gas caldissimo. Ci dà luce e calore.",
    "Intorno al Sole girano otto pianeti. I quattro più vicini sono piccoli e rocciosi: Mercurio, Venere, Terra e Marte.",
    "Più lontano ci sono i quattro pianeti giganti, fatti soprattutto di gas e di ghiaccio: Giove, Saturno con i suoi anelli, Urano e Nettuno.",
    "La Terra è il terzo pianeta dal Sole. Fa un giro completo intorno al Sole in un anno.",
    "Intanto la Terra gira su sé stessa: un giro ogni giorno. La metà rivolta verso il Sole ha il giorno, l'altra metà ha la notte."
  ],
  crea(svg) {
    cielo(svg, 11, 90);
    const sistema = s("g", { class: "sp-sfuma" });
    const pianeti = sistemaSolare(sistema, 400, 225, 0.42, true);
    const qui = s("g", {}, s("circle", { r: 14, fill: "none", stroke: "#FFD23F", "stroke-width": 3 }), etichettaCielo(0, -22, "SEI QUI", 16));
    sistema.append(qui, etichettaCielo(600, 438, "Grandezze e distanze non sono in scala", 13));
    const gn = s("g", { class: "sp-sfuma" });
    const terre = giornoNotte(gn);
    svg.append(sistema, gn);
    let passo = 0;
    const ferma = ciclo(t => {
      pianeti.forEach(q => metti(q, q.a - q.w * t));   // visti da sopra il polo nord girano in senso antiorario
      const terra = pianeti[2];
      qui.setAttribute("transform", terra.p.getAttribute("transform"));
      terre.setAttribute("transform", `translate(${((t / 40) % 260).toFixed(1)} 0)`);
    });
    return {
      vai(k) {
        passo = k;
        vedi(sistema, k < 4);
        vedi(gn, k === 4);
        pianeti.forEach((q, i) => {
          const visibile = k === 0 ? false : k === 1 ? i < 4 : k === 2 ? i >= 4 : i === 2;
          q.nome.style.opacity = visibile ? 1 : 0;
          q.p.style.opacity = k === 0 ? .35 : 1;
        });
        vedi(qui, passo === 3);
      },
      ferma
    };
  }
};

/* ---------- dove siamo nell'universo ---------- */
function spirale(g, cx, cy, R, braccia, punti, rnd, schiaccia, ruota) {
  const pos = (u, b, dx, dy) => {
    const th = u * 3.4 + b * (2 * Math.PI / braccia) + ruota;
    const r = R * (0.16 + 0.84 * u);
    const x = Math.cos(th) * r + dx, y = Math.sin(th) * r + dy;
    return [cx + x, cy + y * schiaccia];
  };
  g.append(s("ellipse", { cx, cy, rx: R * .2, ry: R * .2 * schiaccia, fill: "#FFE9B0", opacity: .9 }));
  g.append(s("ellipse", { cx, cy, rx: R * .34, ry: R * .34 * schiaccia, fill: "#FFE9B0", opacity: .25 }));
  const colori = ["#FFFFFF", "#CFE3FF", "#FFF2C8", "#AFC8FF"];
  for (let i = 0; i < punti; i++) {
    const u = rnd(), spessore = R * 0.09 * (0.6 + u);
    const [x, y] = pos(u, i % braccia, (rnd() - .5) * spessore, (rnd() - .5) * spessore);
    g.append(s("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: (0.5 + rnd() * R / 170).toFixed(2), fill: colori[i % 4], opacity: (0.45 + rnd() * .55).toFixed(2) }));
  }
  return pos;
}

const UNIVERSO = {
  passi: [
    { t: "Questa è la Terra, il pianeta dove viviamo, vista dallo spazio. Fa un giro su sé stessa ogni giorno.", video: "terra-che-gira.webm" },
    "La Terra è uno degli otto pianeti che girano intorno al Sole. Il Sole e i suoi pianeti formano il SISTEMA SOLARE.",
    "Il Sole è una delle centinaia di miliardi di stelle della VIA LATTEA, la nostra galassia. Sta in un braccio della spirale, a circa 26.000 anni luce dal centro. Un anno luce è la strada che fa la luce in un anno!",
    "La Via Lattea fa parte di un gruppo di più di 80 galassie, quasi tutte piccole: il GRUPPO LOCALE. La galassia grande più vicina a noi è Andromeda, a circa 2 milioni e mezzo di anni luce.",
    "Il Gruppo Locale si trova ai margini di un insieme enorme di circa centomila galassie: LANIAKEA. In lingua hawaiana Laniakea vuol dire «cielo immenso».",
    "Ecco il nostro indirizzo nell'universo: Terra, Sistema solare, Via Lattea, Gruppo Locale, Laniakea."
  ],
  crea(svg) {
    cielo(svg, 23, 70);
    const rnd = dado(42);
    const scene = [], centri = [];
    scene[0] = s("g", {});
    centri[0] = [400, 225];

    // il sistema solare, fermo, con la Terra segnata
    const sistema = s("g", {});
    const pianeti = sistemaSolare(sistema, 400, 225, 0.42, false);
    pianeti.forEach(q => metti(q, q.a));
    const terra = pianeti[2];
    const tx = terra.cx + Math.cos(terra.a) * terra.rx, ty = terra.cy + Math.sin(terra.a) * terra.ry;
    sistema.append(s("circle", { cx: tx, cy: ty, r: 14, fill: "none", stroke: "#FFD23F", "stroke-width": 3 }),
      etichettaCielo(tx, ty - 22, "TERRA", 16), etichettaCielo(400, 40, "IL SISTEMA SOLARE", 26));
    scene[1] = sistema; centri[1] = [tx, ty];

    // la Via Lattea, con il Sole in un braccio
    const via = s("g", {});
    const pos = spirale(via, 400, 225, 190, 4, 1100, rnd, 0.62, 0);
    const [sx, sy] = pos(0.43, 1, 0, 0);   // il Sole è a circa metà strada tra il centro e il bordo
    via.append(s("circle", { cx: sx, cy: sy, r: 11, fill: "none", stroke: "#FFD23F", "stroke-width": 3 }),
      etichettaCielo(sx, sy - 18, "IL SOLE È QUI", 16), etichettaCielo(400, 36, "LA VIA LATTEA", 26));
    scene[2] = via; centri[2] = [sx, sy];

    // il Gruppo Locale
    const gruppo = s("g", {});
    spirale(gruppo, 260, 270, 46, 4, 260, rnd, 0.62, 0);
    const andro = s("g", { transform: "rotate(-32 560 170)" });
    spirale(andro, 560, 170, 70, 2, 360, rnd, 0.32, 1);
    gruppo.append(andro);
    spirale(gruppo, 640, 330, 22, 2, 90, rnd, 0.7, 2);
    for (let i = 0; i < 70; i++) {
      const vicino = i % 2 ? [260, 270] : [560, 170];
      const a = rnd() * 6.28, d = 40 + rnd() * 120;
      gruppo.append(s("circle", { cx: (vicino[0] + Math.cos(a) * d).toFixed(1), cy: (vicino[1] + Math.sin(a) * d * .7).toFixed(1), r: (0.8 + rnd() * 1.6).toFixed(2), fill: "#DCE6FF", opacity: .7 }));
    }
    gruppo.append(s("line", { x1: 300, y1: 250, x2: 520, y2: 185, stroke: "#FFD23F", "stroke-width": 2, "stroke-dasharray": "6 6" }),
      etichettaCielo(420, 202, "circa 2,5 milioni di anni luce", 14),
      s("circle", { cx: 260, cy: 270, r: 52, fill: "none", stroke: "#FFD23F", "stroke-width": 3 }),
      etichettaCielo(260, 345, "VIA LATTEA", 17), etichettaCielo(600, 250, "ANDROMEDA", 17), etichettaCielo(640, 372, "TRIANGOLO", 15),
      etichettaCielo(400, 36, "IL GRUPPO LOCALE", 26));
    scene[3] = gruppo; centri[3] = [260, 270];

    // Laniakea: filamenti di galassie che vanno verso il centro
    const lani = s("g", {});
    const [ox, oy] = [400, 225];
    let gx = 0, gy = 0;
    for (let f = 0; f < 26; f++) {
      const a = f / 26 * 6.283 + rnd() * .2, R = 170 + rnd() * 70;
      const x0 = ox + Math.cos(a) * R * 1.55, y0 = oy + Math.sin(a) * R * .82;
      const qx = ox + Math.cos(a + .7) * R * .8, qy = oy + Math.sin(a + .7) * R * .45;
      for (let i = 0; i < 46; i++) {
        const t = i / 46, u = 1 - t;
        const x = u * u * x0 + 2 * u * t * qx + t * t * ox + (rnd() - .5) * 14, y = u * u * y0 + 2 * u * t * qy + t * t * oy + (rnd() - .5) * 10;
        lani.append(s("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: (0.6 + rnd() * 1.5).toFixed(2), fill: i % 3 ? "#BFD4FF" : "#FFF2C8", opacity: (0.4 + rnd() * .5).toFixed(2) }));
        if (f === 4 && i === 5) { gx = x; gy = y; }
      }
    }
    lani.append(s("circle", { cx: ox, cy: oy, r: 26, fill: "#FFE9B0", opacity: .22 }),
      s("circle", { cx: gx, cy: gy, r: 10, fill: "none", stroke: "#FFD23F", "stroke-width": 3 }),
      etichettaCielo(gx, gy + 28, "NOI: IL GRUPPO LOCALE", 15), etichettaCielo(400, 36, "LANIAKEA", 28));
    scene[4] = lani; centri[4] = [gx, gy];

    // l'indirizzo: cerchi uno dentro l'altro
    const indirizzo = s("g", {});
    const anelli = [[196, "LANIAKEA", "#6C4DB3"], [150, "GRUPPO LOCALE", "#3D5BB8"], [106, "VIA LATTEA", "#2E7FB8"], [64, "SISTEMA SOLARE", "#E0A63A"], [26, "TERRA", "#2F8F5A"]];
    anelli.forEach(([r, nome, colore]) => indirizzo.append(s("circle", { cx: 400, cy: 232, r, fill: colore, stroke: "#fff", "stroke-width": 3, opacity: .92 })));
    anelli.forEach(([r, nome]) => indirizzo.append(etichettaCielo(400, r === 26 ? 238 : 232 - r + 26, nome, r === 26 ? 13 : 17)));
    scene[5] = indirizzo; centri[5] = [400, 232];

    scene.forEach(g => { g.classList.add("sp-sfuma"); svg.append(g); });
    return {
      vai(k, prima) {
        scene.forEach((g, i) => vedi(g, i === k));
        const g = scene[k];
        if (k === prima + 1 && k >= 2 && k <= 4 && g.animate && !movimentoRidotto()) {
          const [mx, my] = centri[k];
          g.animate([{ transform: `translate(${mx}px, ${my}px) scale(7) translate(${-mx}px, ${-my}px)`, opacity: 0 },
            { transform: "none", opacity: 1 }], { duration: 1600, easing: "cubic-bezier(.2,.7,.2,1)" });
        }
      },
      ferma() {}
    };
  }
};

/* ---------- immagini dentro i disegni ---------- */
const picto = id => "https://static.arasaac.org/pictograms/" + id + "/" + id + "_300.png";
const figura = (href, x, y, w, h) => s("image", { href, x, y, width: w, height: h, preserveAspectRatio: "xMidYMid meet" });

/* ---------- le fonti storiche ---------- */
const FONTI = {
  passi: [
    "Come facciamo a sapere che cosa è successo tanto tempo fa? Lo storico fa come un detective: cerca e studia le tracce del passato. Queste tracce si chiamano FONTI.",
    "Le FONTI ORALI sono i racconti e i ricordi delle persone, come quelli dei nonni.",
    "Le FONTI SCRITTE sono tutto quello che è scritto: lettere, libri, documenti, scritte sulla pietra o sull'argilla.",
    "Le IMMAGINI sono disegni, pitture e fotografie, come le pitture che gli uomini preistorici facevano nelle caverne.",
    "Gli OGGETTI sono le cose costruite e usate dalle persone: vasi, attrezzi, monete, case.",
    "I RESTI sono quello che rimane degli esseri viventi: fossili, ossa, scheletri, impronte.",
    "Lo storico confronta tante fonti diverse: così ricostruisce il passato nel modo più vicino possibile al vero."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FFF8EC" }));
    const storico = s("g", {}, figura(picto(9191), 20, 120, 210, 260), etichetta(125, 410, "LO STORICO", 22));
    const lente = s("g", { class: "sp-sfuma" }, s("g", { class: "sp-cerca" }, figura(picto(9927), 0, 0, 90, 90)));
    lente.setAttribute("transform", "translate(400 170)");
    const dati = [
      ["FONTI ORALI", picto(23718), 265, 30], ["FONTI SCRITTE", "foto/tavoletta-cuneiforme.jpg", 440, 30], ["IMMAGINI", "foto/pittura-rupestre.jpg", 615, 30],
      ["OGGETTI", "foto/anfora-greca.jpg", 352, 240], ["RESTI", picto(34254), 527, 240]
    ];
    const fili = s("g", { class: "sp-sfuma" }, dati.map(([n, h, x, y]) =>
      s("line", { x1: 205, y1: 230, x2: x, y2: y + 85, stroke: "#B7793F", "stroke-width": 3, "stroke-dasharray": "8 8" })));
    const carte = dati.map(([nome, href, x, y]) => s("g", { class: "sp-sfuma" },
      s("rect", { x, y, width: 160, height: 180, rx: 16, fill: "#fff", stroke: "#DDD5C3", "stroke-width": 3, class: "sp-bordo" }),
      figura(href, x + 15, y + 12, 130, 120),
      scritta(x + 80, y + 162, nome, { "font-size": 17, "font-weight": 800, fill: "#1D2329" })));
    svg.append(fili, storico, ...carte, lente);
    return {
      vai(k) {
        vedi(lente, k === 0);
        vedi(fili, k === 6);
        carte.forEach((c, i) => {
          c.style.opacity = k === 0 ? .15 : k === 6 || i + 1 === k ? 1 : i + 1 < k ? .4 : 0;
          c.querySelector(".sp-bordo").setAttribute("stroke", i + 1 === k ? "#F2B705" : "#DDD5C3");
          c.querySelector(".sp-bordo").setAttribute("stroke-width", i + 1 === k ? 6 : 3);
        });
      },
      ferma() {}
    };
  }
};

/* ---------- la linea del tempo ---------- */
const LINEA = {
  passi: [
    "La LINEA DEL TEMPO mette in ordine i fatti: a sinistra quello che è successo PRIMA, a destra quello che è successo DOPO.",
    "Per contare gli anni partiamo da un fatto importante: la NASCITA DI CRISTO. È il modo di contare usato in Italia e in gran parte del mondo.",
    "Gli anni DOPO la nascita di Cristo si scrivono d.C. e si contano in avanti: 100, 500, 1000, 2000… fino a oggi.",
    "Gli anni PRIMA della nascita di Cristo si scrivono a.C. e si contano all'indietro: più il numero è grande, più il fatto è antico. Il 3000 a.C. è più antico del 500 a.C.!",
    "Per esempio: secondo la tradizione Roma nasce nel 753 a.C., e il Colosseo si apre nell'80 d.C. La nascita di Roma viene molto prima.",
    "Cento anni fanno un SECOLO e mille anni un MILLENNIO. E attenzione: contando gli anni avanti e dopo Cristo, l'anno zero non esiste! Dopo l'anno 1 a.C. viene subito l'anno 1 d.C."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FFF8EC" }));
    svg.append(s("defs", {}, s("marker", { id: "sp-punta-lt", viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto" },
      s("path", { d: "M0 0 L10 5 L0 10 Z", fill: "#1D2329" }))));
    const X = anno => 472 + anno * 0.144;     // da 3000 a.C. (x 40) a 2000 d.C. (x 760)
    const riga = s("line", { x1: 30, y1: 260, x2: 778, y2: 260, stroke: "#1D2329", "stroke-width": 6, "marker-end": "url(#sp-punta-lt)" });
    const ordine = s("g", { class: "sp-sfuma" },
      figura(picto(2275), 90, 120, 110, 110), figura(picto(7176), 345, 110, 110, 120), figura(picto(39006), 600, 100, 110, 130),
      etichetta(80, 310, "◀ PRIMA", 26), etichetta(720, 310, "DOPO ▶", 26));
    const cristo = s("g", { class: "sp-sfuma" },
      s("rect", { x: X(0) - 4, y: 215, width: 8, height: 90, rx: 4, fill: "#1D2329" }),
      etichetta(X(0), 200, "NASCITA DI CRISTO", 22));
    // le tacche dei 500 anni scendono di una riga, così le scritte non si toccano
    const tacca = (anno, testo) => s("g", {},
      s("line", { x1: X(anno), y1: 250, x2: X(anno), y2: Math.abs(anno) === 500 ? 300 : 272, stroke: "#1D2329", "stroke-width": 3 }),
      scritta(X(anno), Math.abs(anno) === 500 ? 320 : 296, testo, { "font-size": 16, "font-weight": 700, fill: "#1D2329" }));
    const dopo = s("g", { class: "sp-sfuma" },
      s("rect", { x: X(0), y: 254, width: 760 - X(0), height: 12, fill: "#1E6B52" }),
      tacca(500, "500 d.C."), tacca(1000, "1000 d.C."), tacca(2000, "2000 d.C."), etichetta(752, 236, "OGGI", 16));
    const notaDopo = s("g", { class: "sp-sfuma" }, etichetta(670, 370, "si conta in avanti ▶", 20));
    const prima = s("g", { class: "sp-sfuma" },
      s("rect", { x: 40, y: 254, width: X(0) - 40, height: 12, fill: "#B7793F" }),
      tacca(-3000, "3000 a.C."), tacca(-2000, "2000 a.C."), tacca(-1000, "1000 a.C."), tacca(-500, "500 a.C."));
    const notaPrima = s("g", { class: "sp-sfuma" }, etichetta(190, 370, "◀ si conta all'indietro", 20), etichetta(150, 405, "più antico", 20));
    const esempio = s("g", { class: "sp-sfuma" },
      s("circle", { cx: X(-753), cy: 260, r: 12, fill: "#F2B705", stroke: "#1D2329", "stroke-width": 3 }),
      etichetta(X(-753) - 40, 118, "753 a.C.", 20), etichetta(X(-753) - 40, 144, "NASCE ROMA (tradizione)", 17),
      s("line", { x1: X(-753), y1: 154, x2: X(-753), y2: 248, stroke: "#F2B705", "stroke-width": 3 }),
      figura("foto/colosseo.jpg", X(80) + 40, 335, 80, 100),
      s("circle", { cx: X(80), cy: 260, r: 12, fill: "#F2B705", stroke: "#1D2329", "stroke-width": 3 }),
      etichetta(X(80) + 190, 370, "80 d.C.", 20), etichetta(X(80) + 190, 396, "IL COLOSSEO", 17));
    const misure = s("g", { class: "sp-sfuma" },
      s("rect", { x: 70, y: 40, width: 270, height: 110, rx: 16, fill: "#fff", stroke: "#DDD5C3", "stroke-width": 3 }),
      etichetta(205, 85, "1 SECOLO = 100 ANNI", 22), etichetta(205, 125, "1 MILLENNIO = 1000 ANNI", 20),
      s("rect", { x: 420, y: 40, width: 320, height: 110, rx: 16, fill: "#fff", stroke: "#E0332B", "stroke-width": 3 }),
      etichetta(580, 82, "... 2 a.C. | 1 a.C. | 1 d.C. | 2 d.C. ...", 18), etichetta(580, 124, "L'ANNO ZERO NON ESISTE", 22));
    svg.append(prima, dopo, riga, ordine, cristo, notaPrima, notaDopo, esempio, misure);
    return {
      vai(k) {
        vedi(ordine, k === 0);
        vedi(cristo, k >= 1);
        vedi(dopo, k >= 2);
        vedi(prima, k >= 3);
        vedi(notaDopo, k === 2 || k === 3);
        vedi(notaPrima, k === 3);
        vedi(esempio, k === 4);
        vedi(misure, k === 5);
      },
      ferma() {}
    };
  }
};

/* ---------- i punti cardinali ---------- */
const PUNTI = {
  passi: [
    "Per orientarci, cioè per capire dove ci troviamo e da che parte andare, usiamo i quattro PUNTI CARDINALI: NORD, EST, SUD e OVEST.",
    "Mettiamoci con il SUD davanti a noi. Al mattino il Sole sorge dalla parte di EST, alla nostra sinistra.",
    "A metà della giornata il Sole è nel punto più alto del suo cammino nel cielo, verso SUD.",
    "La sera il Sole tramonta dalla parte di OVEST, alla nostra destra.",
    "Il NORD è dalla parte opposta al sud. Di notte, guardando verso nord, vediamo la STELLA POLARE.",
    "La BUSSOLA ci aiuta sempre, di giorno e di notte: il suo ago calamitato indica il nord."
  ],
  crea(svg) {
    const cieloR = s("rect", { width: 800, height: 450, fill: "#9FD3F0", class: "sp-cielo" });
    svg.append(cieloR);
    const stelle = s("g", { class: "sp-sfuma" });
    const r = dado(5);
    for (let i = 0; i < 70; i++) stelle.append(s("circle", { cx: (r() * 800).toFixed(1), cy: (r() * 300).toFixed(1), r: (0.5 + r()).toFixed(2), fill: "#fff", opacity: .8 }));
    stelle.append(s("circle", { cx: 400, cy: 120, r: 6, fill: "#FFF6C8" }), etichettaCielo(400, 100, "STELLA POLARE", 18));
    const percorso = s("path", { d: "M90 330 Q 400 -150 710 330", fill: "none", stroke: "#fff", "stroke-width": 3, "stroke-dasharray": "8 10", opacity: .8, class: "sp-sfuma" });
    const sole = s("g", { class: "sp-astro" }, s("circle", { r: 34, fill: "#FFD23F" }),
      Array.from({ length: 8 }, (x, k) => { const a = k * Math.PI / 4; return s("line", { x1: Math.cos(a) * 44, y1: Math.sin(a) * 44, x2: Math.cos(a) * 58, y2: Math.sin(a) * 58, stroke: "#FFB800", "stroke-width": 5, "stroke-linecap": "round" }); }));
    const terra = s("rect", { y: 330, width: 800, height: 120, fill: "#74A85A" });
    const nomiGiorno = s("g", { class: "sp-sfuma" }, etichetta(90, 380, "EST", 30), etichetta(400, 380, "SUD", 30), etichetta(400, 418, "davanti a noi", 18), etichetta(710, 380, "OVEST", 30));
    const nomiNotte = s("g", { class: "sp-sfuma" }, etichetta(90, 380, "OVEST", 30), etichetta(400, 380, "NORD", 30), etichetta(400, 418, "davanti a noi", 18), etichetta(710, 380, "EST", 30));
    const rosa = s("g", { class: "sp-sfuma" }, s("g", { transform: "translate(400 200)" },
      s("circle", { r: 120, fill: "#fff", stroke: "#1D2329", "stroke-width": 4 }),
      s("path", { d: "M0 -105 L18 0 L0 105 L-18 0 Z", fill: "#1D2329" }), s("path", { d: "M-105 0 L0 -18 L105 0 L0 18 Z", fill: "#6B7785" }),
      s("path", { d: "M0 -105 L18 0 L-18 0 Z", fill: "#E0332B" }),
      etichetta(0, -128, "N", 32), etichetta(0, 156, "S", 32), etichetta(150, 12, "E", 32), etichetta(-150, 12, "O", 32)));
    const bussola = s("g", { class: "sp-sfuma" }, s("g", { transform: "translate(400 200)" },
      s("circle", { r: 130, fill: "#F4EFE6", stroke: "#8A6D3B", "stroke-width": 10 }),
      etichetta(0, -95, "N", 30), etichetta(0, 118, "S", 30), etichetta(105, 10, "E", 30), etichetta(-105, 10, "O", 30),
      s("g", { class: "sp-ago" }, s("path", { d: "M0 -90 L14 0 L-14 0 Z", fill: "#E0332B" }), s("path", { d: "M0 90 L14 0 L-14 0 Z", fill: "#6B7785" }),
        s("circle", { r: 8, fill: "#1D2329" }))));
    svg.append(stelle, percorso, sole, terra, nomiGiorno, nomiNotte, rosa, bussola);
    const posto = [[90, 330], [400, 90], [710, 330]];
    const colori = ["#9FD3F0", "#FFD6A5", "#9FD3F0", "#FFB38A", "#0B1020", "#9FD3F0"];
    return {
      vai(k) {
        cieloR.setAttribute("fill", colori[k]);
        const paesaggio = k >= 1 && k <= 4;
        terra.style.opacity = paesaggio ? 1 : 0;
        vedi(percorso, k >= 1 && k <= 3);
        vedi(nomiGiorno, k >= 1 && k <= 3);
        vedi(nomiNotte, k === 4);
        vedi(stelle, k === 4);
        vedi(rosa, k === 0);
        vedi(bussola, k === 5);
        anima(bussola, k === 5);
        const [x, y] = posto[Math.min(Math.max(k - 1, 0), 2)];
        sole.style.opacity = k >= 1 && k <= 3 ? 1 : 0;
        sole.style.transform = `translate(${x}px, ${y}px)`;
      },
      ferma() {}
    };
  }
};

/* ---------- pianta e carta geografica ---------- */
const CARTE = {
  passi: [
    "Per disegnare un posto lo guardiamo dall'ALTO, come farebbe un uccello in volo. Un tavolo, visto dall'alto, diventa un rettangolo.",
    "Poi lo RIMPICCIOLIAMO sempre nello stesso modo: è la RIDUZIONE IN SCALA. Con la scala 1 a 100, un centimetro sul foglio vale 100 centimetri nella realtà, cioè un metro.",
    "Al posto delle cose disegniamo SIMBOLI e colori. La LEGENDA spiega che cosa vuol dire ogni simbolo.",
    "La PIANTA rappresenta un posto piccolo, come una stanza o una casa. La CARTA GEOGRAFICA rappresenta un territorio grande, come una regione o tutta l'Italia.",
    "Nelle carte FISICHE i colori mostrano il territorio: verde per le pianure, giallo per le colline, marrone per le montagne, azzurro per l'acqua. Nelle carte POLITICHE vediamo confini, regioni e città."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#F7F3EA" }));
    const alto = s("g", { class: "sp-sfuma" },
      figura(picto(3129), 60, 170, 230, 190), etichetta(175, 395, "di lato", 22),
      figura(picto(2490), 520, 10, 90, 90),
      s("path", { d: "M565 105 L565 160", stroke: "#1D2329", "stroke-width": 4, "stroke-dasharray": "6 6" }),
      s("rect", { x: 450, y: 180, width: 230, height: 140, rx: 6, fill: "#B07A45", stroke: "#6E4A26", "stroke-width": 5 }),
      etichetta(565, 365, "visto dall'alto", 22));
    const stanza = s("g", { transform: "translate(400 215)" }, s("g", { class: "sp-riduci" },
      s("rect", { x: -300, y: -150, width: 600, height: 300, fill: "#fff", stroke: "#1D2329", "stroke-width": 6 }),
      s("rect", { x: -120, y: -50, width: 240, height: 100, fill: "#B07A45" }),
      etichetta(0, -165, "3 metri nella realtà", 22)));
    const scala = s("g", { class: "sp-sfuma" },
      etichetta(400, 330, "3 centimetri sul foglio", 22), etichetta(400, 395, "SCALA 1 : 100", 34));
    const ridotta = s("g", { class: "sp-sfuma" }, stanza);
    const simbolo = {
      casa: (x, y) => s("rect", { x: x - 9, y: y - 9, width: 18, height: 18, fill: "#E0332B", stroke: "#1D2329", "stroke-width": 2 }),
      albero: (x, y) => s("circle", { cx: x, cy: y, r: 10, fill: "#2E9E44" })
    };
    const mappa = s("g", { class: "sp-sfuma" },
      s("rect", { x: 40, y: 40, width: 470, height: 370, rx: 10, fill: "#fff", stroke: "#9AA8B4", "stroke-width": 3 }),
      s("path", { d: "M60 120 C 180 160, 260 60, 380 140 S 470 260, 500 230", fill: "none", stroke: "#2F8FD8", "stroke-width": 10, "stroke-linecap": "round" }),
      s("path", { d: "M60 330 L 500 300", stroke: "#8A8F96", "stroke-width": 10 }),
      [[120, 260], [160, 280], [210, 250], [300, 270], [340, 245]].map(([x, y]) => simbolo.casa(x, y)),
      [[90, 200], [130, 190], [400, 360], [440, 370], [470, 350], [250, 200]].map(([x, y]) => simbolo.albero(x, y)),
      s("rect", { x: 540, y: 90, width: 220, height: 260, rx: 10, fill: "#fff", stroke: "#1D2329", "stroke-width": 3 }),
      etichetta(650, 125, "LEGENDA", 22),
      simbolo.casa(575, 170), scritta(670, 177, "casa", { "font-size": 20, fill: "#1D2329" }),
      simbolo.albero(575, 220), scritta(670, 227, "albero", { "font-size": 20, fill: "#1D2329" }),
      s("line", { x1: 560, y1: 270, x2: 595, y2: 270, stroke: "#2F8FD8", "stroke-width": 8 }), scritta(670, 277, "fiume", { "font-size": 20, fill: "#1D2329" }),
      s("line", { x1: 560, y1: 318, x2: 595, y2: 318, stroke: "#8A8F96", "stroke-width": 8 }), scritta(670, 325, "strada", { "font-size": 20, fill: "#1D2329" }));
    const confronto = s("g", { class: "sp-sfuma" },
      s("rect", { x: 70, y: 90, width: 280, height: 220, fill: "#fff", stroke: "#1D2329", "stroke-width": 5 }),
      s("rect", { x: 90, y: 110, width: 110, height: 70, fill: "#9BC3E6" }), s("rect", { x: 240, y: 230, width: 90, height: 60, fill: "#B07A45" }),
      s("rect", { x: 70, y: 250, width: 6, height: 50, fill: "#F7F3EA" }),
      etichetta(210, 350, "PIANTA DI UNA STANZA", 22),
      figura(picto(28971), 450, 50, 280, 290), etichetta(590, 370, "CARTA DELL'ITALIA", 22));
    const fisica = s("g", { class: "sp-sfuma" },
      s("rect", { x: 40, y: 40, width: 470, height: 370, rx: 10, fill: "#7FB8E8" }),
      s("path", { d: "M40 300 C 140 280, 200 330, 300 320 S 450 300, 510 320 L 510 410 L 40 410 Z", fill: "#7FB8E8" }),
      s("path", { d: "M40 40 L 510 40 L 510 300 C 450 290, 380 310, 300 300 C 220 290, 120 300, 40 290 Z", fill: "#8DC66B" }),
      s("path", { d: "M180 40 C 200 120, 330 140, 380 90 C 420 60, 470 70, 510 110 L 510 40 Z", fill: "#E9D36B" }),
      s("path", { d: "M300 40 C 320 80, 400 90, 430 60 C 450 45, 480 50, 510 70 L 510 40 Z", fill: "#A0703C" }),
      s("path", { d: "M330 110 C 300 170, 220 200, 185 290 S 170 320, 165 330", fill: "none", stroke: "#2F8FD8", "stroke-width": 8 }),
      s("ellipse", { cx: 120, cy: 160, rx: 45, ry: 25, fill: "#7FB8E8" }),
      s("rect", { x: 540, y: 90, width: 220, height: 260, rx: 10, fill: "#fff", stroke: "#1D2329", "stroke-width": 3 }),
      etichetta(650, 125, "LEGENDA", 22),
      [["#A0703C", "montagna"], ["#E9D36B", "collina"], ["#8DC66B", "pianura"], ["#7FB8E8", "acqua"]].map(([c, n], i) => s("g", {},
        s("rect", { x: 560, y: 150 + i * 48, width: 36, height: 28, fill: c, stroke: "#1D2329", "stroke-width": 2 }),
        scritta(675, 171 + i * 48, n, { "font-size": 20, fill: "#1D2329" }))),
      etichetta(275, 435, "CARTA FISICA", 22));
    svg.append(alto, ridotta, scala, mappa, confronto, fisica);
    return {
      vai(k) {
        vedi(alto, k === 0);
        vedi(ridotta, k === 1);
        scala.style.transitionDelay = k === 1 ? "2.4s" : "0s";   // le misure compaiono quando la stanza è già rimpicciolita
        vedi(scala, k === 1);
        stanza.firstChild.classList.toggle("sp-piccola", k === 1);
        vedi(mappa, k === 2);
        vedi(confronto, k === 3);
        vedi(fisica, k === 4);
      },
      ferma() {}
    };
  }
};

/* ---------- il riporto e il prestito, in colonna ---------- */
// Le stesse barrette (decine) e gli stessi cubetti (unità) dell'esercizio «In colonna»; ogni blocco si sposta
// con una transizione CSS, così si vede da dove viene e dove va. Ogni passo rimette tutto al suo posto:
// si può andare avanti e indietro.
const RIGHE = [72, 182, 302];
/* ---------- la nascita della vita: le stesse 6 tappe della mappa, senza date ---------- */
// In basso la fila delle tappe con ALL'INIZIO / POI / INFINE, come nella mappa concettuale.
function filaTappe(svg, quante, chiaro) {
  const colore = chiaro ? "#fff" : "#1D2329";
  const X = i => 190 + i * (420 / (quante - 1));
  const g = s("g", {}, s("line", { x1: X(0), y1: 424, x2: X(quante - 1), y2: 424, stroke: colore, "stroke-width": 3, opacity: .5 }));
  const pallini = [];
  for (let i = 0; i < quante; i++) {
    const c = s("circle", { cx: X(i), cy: 424, r: 13, fill: "#fff", stroke: colore, "stroke-width": 3 });
    const n = scritta(X(i), 430, String(i + 1), { "font-size": 15, "font-weight": 800, fill: "#1D2329" });
    g.append(c, n);
    pallini.push(c);
  }
  const etichettaFila = chiaro ? etichettaCielo : etichetta;
  g.append(etichettaFila(X(0) - 70, 430, "ALL'INIZIO", 15), etichettaFila(X(quante - 1) + 52, 430, "INFINE", 15));
  svg.append(g);
  return k => { g.style.opacity = k >= quante ? 0 : 1; pallini.forEach((c, i) => c.setAttribute("fill", i === k ? "#F2B705" : i < k ? "#BFD8C8" : "#fff")); };
}

function cellula(x, y, r, colore) {
  return s("g", { transform: `translate(${x} ${y})` },
    s("circle", { r, fill: colore, opacity: .85, stroke: "#1E6B52", "stroke-width": Math.max(2, r / 9) }),
    s("circle", { cx: r * .2, cy: -r * .15, r: r * .3, fill: "#2E7D5B", opacity: .7 }));
}

const VITA = {
  passi: [
    "ALL'INIZIO la Terra è una palla bollente, coperta di magma, cioè roccia fusa. I meteoriti la colpiscono di continuo.",
    "POI i vulcani liberano gas e vapore: si forma l'atmosfera, i gas che avvolgono la Terra. La Terra si raffredda e piove a lungo: nascono gli oceani.",
    "Negli oceani si formano i mattoni della vita. Una membrana li racchiude, come un sacchetto: è la prima cellula.",
    "Poi la vita si moltiplica: gli unicellulari sono esseri fatti di una sola cellula. Alcuni producono ossigeno.",
    "Poi arrivano i pluricellulari, fatti di tante cellule. Per tantissimo tempo vivono solo nel mare.",
    "INFINE piante e animali escono dal mare. Con alghe e piante l'aria diventa respirabile. Compaiono i primati e, molto dopo, l'essere umano.",
    "Questa è l'EVOLUZIONE: piano piano, da una sola cellula sono nati tutti gli esseri viventi di oggi."
  ],
  crea(svg) {
    const spazio = s("rect", { width: 800, height: 450, fill: "#0B1020" });
    const mare = s("g", { class: "sp-sfuma" }, s("defs", {}, s("linearGradient", { id: "sp-mare-vita", x1: 0, y1: 0, x2: 0, y2: 1 },
      s("stop", { offset: 0, "stop-color": "#4F9BC9" }), s("stop", { offset: 1, "stop-color": "#163E66" }))),
      s("rect", { width: 800, height: 450, fill: "url(#sp-mare-vita)" }));
    const terra = s("g", { class: "sp-sfuma" }, s("rect", { width: 800, height: 450, fill: "#CFE8F5" }),
      s("rect", { x: 0, y: 300, width: 800, height: 150, fill: "#8DBF6A" }),
      s("path", { d: "M0 300 Q100 285 200 300 L200 450 L0 450 Z", fill: "#3F7FB0" }));
    svg.append(spazio, mare, terra);
    const r = dado(41);
    const stelle = s("g", {});
    for (let i = 0; i < 70; i++) stelle.append(s("circle", { cx: (r() * 800).toFixed(1), cy: (r() * 400).toFixed(1), r: (0.5 + r()).toFixed(2), fill: "#fff", opacity: (0.3 + r() * 0.6).toFixed(2) }));
    svg.append(stelle);

    // 1 e 2: il pianeta, prima rovente e poi con gli oceani
    const magma = s("g", {}, s("circle", { cx: 400, cy: 200, r: 125, fill: "#D9481F" }),
      s("path", { d: "M300 150 Q350 120 380 160 T470 150 M320 240 Q380 210 420 250 T500 230 M360 300 Q410 280 460 300", stroke: "#FFB23F", "stroke-width": 10, fill: "none", "stroke-linecap": "round" }),
      s("circle", { cx: 455, cy: 185, r: 22, fill: "#7A2E1B" }), s("circle", { cx: 345, cy: 205, r: 16, fill: "#7A2E1B" }));
    const meteoriti = s("g", {}, [[640, 40], [700, 140], [580, 10]].map(([x, y], i) => s("g", { class: "sp-ronza", style: `animation-duration:${2.6 + i * .7}s` },
      s("line", { x1: x, y1: y, x2: x + 60, y2: y - 40, stroke: "#FFD08A", "stroke-width": 5, "stroke-linecap": "round", opacity: .7 }),
      s("circle", { cx: x, cy: y, r: 11, fill: "#8C7B6B", stroke: "#FFD08A", "stroke-width": 2 }))));
    const scritteMagma = s("g", { class: "sp-sfuma" }, etichettaCielo(400, 368, "MAGMA = ROCCIA FUSA", 22), etichettaCielo(660, 225, "METEORITI", 18));
    const oceani = s("g", { class: "sp-sfuma" },
      s("circle", { cx: 400, cy: 200, r: 142, fill: "none", stroke: "#9BD3F5", "stroke-width": 14, opacity: .45 }),
      s("circle", { cx: 400, cy: 200, r: 125, fill: "#2F6FB0" }),
      s("path", { d: "M330 170 l25 -30 l25 30 Z M440 240 l20 -26 l22 26 Z", fill: "#6B4A33" }),
      s("path", { d: "M355 140 q0 -20 -12 -34 M461 214 q4 -18 -6 -32", stroke: "#BBB", "stroke-width": 7, fill: "none", "stroke-linecap": "round" }),
      s("ellipse", { cx: 400, cy: 105, rx: 70, ry: 22, fill: "#C9CED6" }),
      s("g", {}, [370, 395, 420, 445].map((x, i) => s("line", { x1: x, y1: 125, x2: x - 6, y2: 145, stroke: "#9BD3F5", "stroke-width": 4, class: "sp-cade", style: `animation-delay:${i * .25}s;animation-duration:1.6s` }))),
      etichettaCielo(660, 110, "ATMOSFERA", 18), etichettaCielo(400, 368, "OCEANI", 22), etichettaCielo(250, 150, "VULCANI", 18));

    // 3: i mattoni della vita e la membrana
    // i mattoni restano dentro la membrana: pulsano un poco, non vagano
    const mattoni = s("g", {}, Array.from({ length: 18 }, (_, i) => {
      const a = i * 2.4, d = 18 + (i * 37) % 72;
      const col = ["#F2B705", "#E0332B", "#7FD1AE", "#fff"][i % 4];
      return s("circle", { cx: (400 + Math.cos(a) * d).toFixed(1), cy: (205 + Math.sin(a) * d).toFixed(1), r: 8, fill: col, stroke: "#1D2329", "stroke-width": 1.5,
        class: "sp-pulsa", style: `animation-delay:-${(i * .37).toFixed(2)}s` });
    }));
    const membrana = s("g", { class: "sp-sfuma" }, s("circle", { cx: 400, cy: 205, r: 120, fill: "#BFE3D0", opacity: .35, stroke: "#7FD1AE", "stroke-width": 10 }),
      etichettaCielo(400, 60, "LA PRIMA CELLULA", 24), etichettaCielo(600, 220, "◀ MEMBRANA", 20));
    const prima = s("g", { class: "sp-sfuma" }, membrana, mattoni);

    // 4: tanti unicellulari, alcuni verdi fanno bollicine di ossigeno
    const uni = s("g", { class: "sp-sfuma" },
      [[150, 120, 26, "#BFE3D0"], [270, 260, 32, "#7FD1AE"], [420, 150, 24, "#BFE3D0"], [540, 280, 30, "#7FD1AE"], [650, 140, 28, "#BFE3D0"], [330, 360, 20, "#7FD1AE"], [700, 330, 22, "#BFE3D0"], [120, 300, 24, "#7FD1AE"]]
        .map(([x, y, rr, c], i) => s("g", { class: "sp-ronza", style: `animation-duration:${6 + i % 3}s;animation-delay:-${i}s` }, cellula(x, y, rr, c))),
      [[270, 225], [540, 245], [330, 335]].map(([x, y], i) => s("g", { transform: `translate(${x} ${y})` },
        s("g", { class: "sp-sale", style: `animation-delay:${i * .8}s` }, s("circle", { r: 9, fill: "none", stroke: "#fff", "stroke-width": 2 }), s("text", { x: 0, y: -14, "text-anchor": "middle", "font-size": 14, fill: "#fff", "font-weight": 800 }, "O₂")))),
      etichettaCielo(400, 50, "UNA SOLA CELLULA", 24));

    // 5: i pluricellulari nel mare (medusa, alga, verme marino)
    const medusa = (x, y, sc) => s("g", { transform: `translate(${x} ${y}) scale(${sc})` },
      s("path", { d: "M-40 0 Q-40 -45 0 -45 Q40 -45 40 0 Z", fill: "#E8B6E0", stroke: "#8E4A86", "stroke-width": 3 }),
      [-28, -10, 10, 28].map(t => s("path", { d: `M${t} 0 q8 20 -2 40 q-8 20 2 40`, stroke: "#8E4A86", "stroke-width": 3, fill: "none" })));
    const alga = x => s("path", { d: `M${x} 410 q-25 -50 0 -100 q25 -50 0 -110`, stroke: "#2E7D5B", "stroke-width": 12, fill: "none", "stroke-linecap": "round" });
    const pluri = s("g", { class: "sp-sfuma" }, alga(120), alga(160), alga(690),
      s("g", { class: "sp-ronza", style: "animation-duration:7s" }, medusa(330, 170, 1.2)), s("g", { class: "sp-ronza", style: "animation-duration:9s;animation-delay:-3s" }, medusa(530, 230, .9)),
      s("path", { d: "M400 380 q30 -18 60 0 t60 0 t60 0", stroke: "#C9733A", "stroke-width": 14, fill: "none", "stroke-linecap": "round" }),
      etichettaCielo(400, 50, "TANTE CELLULE", 24));

    // 6: sulla terraferma
    const felce = x => s("g", {}, s("path", { d: `M${x} 300 q-10 -60 10 -120`, stroke: "#2E7D5B", "stroke-width": 6, fill: "none" }),
      [0, 1, 2, 3, 4].map(i => s("ellipse", { cx: x + (i % 2 ? 22 : -14), cy: 280 - i * 24, rx: 22, ry: 8, fill: "#3E9B5F", transform: `rotate(${i % 2 ? -25 : 25} ${x} ${280 - i * 24})` })));
    const terraferma = s("g", { class: "sp-sfuma" }, felce(260), felce(330), felce(720),
      figura(picto(34991), 560, 170, 130, 150),
      etichetta(130, 270, "DAL MARE", 18), etichetta(130, 294, "ALLA TERRAFERMA ▶", 18), etichetta(625, 350, "L'ESSERE UMANO", 18));

    // 7: l'albero dell'evoluzione
    const rami = [["M400 400 L400 330", 0], ["M400 330 L300 260", 1], ["M400 330 L500 260", 1], ["M300 260 L230 170", 2], ["M300 260 L340 170", 2], ["M500 260 L460 170", 2], ["M500 260 L580 170", 2], ["M580 170 L620 90", 3], ["M580 170 L540 90", 3], ["M230 170 L200 90", 3]];
    const albero = s("g", { class: "sp-sfuma" }, s("rect", { width: 800, height: 450, fill: "#FFF8EC" }),
      rami.map(([d]) => s("path", { d, stroke: "#B7793F", "stroke-width": 9, "stroke-linecap": "round", fill: "none" })),
      cellula(400, 405, 18, "#BFE3D0"),
      figura(picto(2490), 165, 30, 70, 70), figura(picto(29682), 500, 30, 80, 70), figura(picto(34991), 590, 20, 70, 80),
      s("g", { transform: "translate(230 120) scale(.5)" }, s("path", { d: "M-40 0 Q-40 -45 0 -45 Q40 -45 40 0 Z", fill: "#E8B6E0", stroke: "#8E4A86", "stroke-width": 4 })),
      felce(340), s("g", {}, figura("foto/dino-triceratopo.png", 410, 120, 100, 50)),
      etichetta(400, 445, "UNA CELLULA", 16), etichetta(110, 230, "L'EVOLUZIONE", 24));

    svg.append(magma, oceani, meteoriti, scritteMagma, prima, uni, pluri, terraferma, albero);
    const fila = filaTappe(svg, 6, true);
    return {
      vai(k) {
        vedi(stelle, k <= 1);
        vedi(mare, k >= 2 && k <= 4);
        vedi(terra, k === 5);
        vedi(magma, k === 0);
        vedi(meteoriti, k === 0);
        vedi(scritteMagma, k === 0);
        vedi(oceani, k === 1);
        vedi(prima, k === 2);
        anima(prima, k === 2);
        membrana.style.opacity = k === 2 ? 1 : 0;
        vedi(uni, k === 3);
        vedi(pluri, k === 4);
        vedi(terraferma, k === 5);
        vedi(albero, k === 6);
        fila(k);
      },
      ferma() {}
    };
  }
};

/* ---------- i dinosauri ---------- */
const DINOSAURI = {
  passi: [
    "I DINOSAURI erano rettili. Sono vissuti tantissimo tempo fa, molto prima delle persone: nessun essere umano ha mai visto un dinosauro vivo.",
    "Alcuni erano grandi come una casa, altri piccoli come una gallina. Tutti nascevano dalle uova.",
    "Gli ERBIVORI mangiavano le piante, come il diplodoco con il suo collo lunghissimo e il triceratopo con le sue tre corna.",
    "I CARNIVORI mangiavano la carne degli altri animali, come il tirannosauro e il velociraptor.",
    "Come lo sappiamo? Dai FOSSILI: ossa, denti, uova e impronte che con il tempo sono diventati pietra. Li studia il PALEONTOLOGO.",
    "Gli scienziati pensano che un grande asteroide abbia colpito la Terra. La polvere ha coperto il cielo, faceva freddo e le piante morivano. Così i dinosauri sono scomparsi.",
    "Ma non proprio tutti: gli uccelli di oggi discendono dai dinosauri!"
  ],
  crea(svg) {
    const cielo = s("rect", { width: 800, height: 450, fill: "#DCEFF7", class: "sp-cielo" });
    const prato = s("rect", { x: 0, y: 330, width: 800, height: 120, fill: "#B9D58C", class: "sp-cielo" });
    svg.append(cielo, prato);
    const dino = (n, x, y, w, h, specchio) => s("g", { transform: specchio ? `translate(${2 * x + w} 0) scale(-1 1)` : "" }, figura("foto/dino-" + n + ".png", x, y, w, h));

    // 1: prima i dinosauri, poi tantissimo tempo vuoto, poi le persone
    const tempo = s("g", { class: "sp-sfuma" },
      s("line", { x1: 40, y1: 300, x2: 760, y2: 300, stroke: "#1D2329", "stroke-width": 6 }),
      s("rect", { x: 60, y: 292, width: 200, height: 16, rx: 8, fill: "#6B8E23" }),
      dino("diplodoco", 60, 170, 200, 110), etichetta(160, 345, "I DINOSAURI", 22),
      s("path", { d: "M280 270 L640 270", stroke: "#B7793F", "stroke-width": 4, "stroke-dasharray": "10 10" }),
      etichetta(460, 255, "TANTISSIMO TEMPO", 20),
      s("rect", { x: 712, y: 292, width: 40, height: 16, rx: 8, fill: "#B7793F" }),
      figura(picto(34991), 680, 150, 100, 130), etichetta(700, 345, "LE PERSONE", 22),
      etichetta(130, 400, "◀ PRIMA", 22), etichetta(690, 400, "DOPO ▶", 22));

    // 2: grande come una casa, piccolo come una gallina, le uova
    const casa = s("g", {}, s("rect", { x: 520, y: 250, width: 90, height: 80, fill: "#fff", stroke: "#1D2329", "stroke-width": 3 }),
      s("path", { d: "M510 252 L565 205 L620 252 Z", fill: "#E0332B", stroke: "#1D2329", "stroke-width": 3 }),
      s("rect", { x: 553, y: 290, width: 22, height: 40, fill: "#B7793F" }));
    const uovo = (x, y) => s("ellipse", { cx: x, cy: y, rx: 18, ry: 24, fill: "#F5EBD7", stroke: "#8C7B6B", "stroke-width": 3 });
    const misure = s("g", { class: "sp-sfuma" }, dino("diplodoco", 40, 90, 470, 248), casa,
      etichetta(565, 190, "UNA CASA", 18), dino("velociraptor", 650, 280, 100, 46), etichetta(700, 360, "PICCOLI", 18),
      uovo(640, 410), uovo(680, 412), uovo(720, 410), etichetta(560, 420, "UOVA ▶", 18), etichetta(260, 70, "GRANDISSIMI", 22));

    // 3: erbivori
    const foglia = (x, y, a) => s("ellipse", { cx: x, cy: y, rx: 22, ry: 10, fill: "#3E9B5F", transform: `rotate(${a} ${x} ${y})` });
    const albero = (x) => s("g", {}, s("rect", { x: x - 10, y: 170, width: 20, height: 160, fill: "#8C5A2B" }),
      [[-30, 170, 20], [25, 160, -20], [-10, 140, 40], [35, 190, -40], [-40, 200, 10]].map(([dx, y, a]) => foglia(x + dx, y, a)));
    const erbivori = s("g", { class: "sp-sfuma" }, albero(110), dino("diplodoco", 130, 120, 380, 200), dino("triceratopo", 520, 230, 220, 94),
      etichetta(320, 360, "DIPLODOCO", 20), etichetta(630, 360, "TRICERATOPO", 20), etichetta(400, 60, "MANGIANO LE PIANTE", 26));
    // 4: carnivori
    const carnivori = s("g", { class: "sp-sfuma" }, dino("tirannosauro", 60, 120, 400, 198), dino("velociraptor", 520, 230, 200, 91, true),
      etichetta(260, 360, "TIRANNOSAURO", 20), etichetta(620, 360, "VELOCIRAPTOR", 20), etichetta(400, 60, "MANGIANO LA CARNE", 26));

    // 5: i fossili negli strati di roccia
    const strati = s("g", { class: "sp-sfuma" },
      ["#E8D3A9", "#D8BC8A", "#C8A26F", "#B38A58"].map((c, i) => s("rect", { x: 0, y: 200 + i * 62, width: 800, height: 62, fill: c })),
      s("g", { transform: "translate(120 300)" }, s("path", { d: "M0 0 L120 0 M20 -12 L20 12 M50 -12 L50 12 M80 -12 L80 12 M110 -12 L110 12", stroke: "#F7F2E6", "stroke-width": 9, "stroke-linecap": "round" }),
        s("circle", { cx: -8, cy: 0, r: 14, fill: "#F7F2E6" }), s("circle", { cx: 128, cy: 0, r: 14, fill: "#F7F2E6" })),
      s("g", { transform: "translate(330 380)" }, ["M0 0 l14 -26 l14 26", "M30 0 l14 -26 l14 26"].map(d => s("path", { d, fill: "#F7F2E6", stroke: "#8C7B6B", "stroke-width": 2 }))),
      s("ellipse", { cx: 470, cy: 250, rx: 16, ry: 22, fill: "#F7F2E6", stroke: "#8C7B6B", "stroke-width": 2 }),
      s("g", { transform: "translate(610 360)" }, s("path", { d: "M0 0 l10 -22 M0 0 l0 -24 M0 0 l-10 -22", stroke: "#6B4A33", "stroke-width": 6, "stroke-linecap": "round" }), s("ellipse", { cx: 0, cy: 6, rx: 12, ry: 9, fill: "#6B4A33" })),
      etichetta(180, 340, "OSSA", 18), etichetta(360, 420, "DENTI", 18), etichetta(470, 295, "UOVO", 18), etichetta(610, 400, "IMPRONTA", 18),
      figura(picto(34254), 560, 40, 200, 200), etichetta(660, 270, "IL PALEONTOLOGO", 18), etichetta(260, 120, "I FOSSILI", 30));

    // 6: l'asteroide e il cielo che si scurisce
    const asteroide = s("g", { class: "sp-blocco" }, s("line", { x1: 0, y1: 0, x2: 120, y2: -80, stroke: "#FFB23F", "stroke-width": 16, "stroke-linecap": "round", opacity: .7 }),
      s("circle", { cx: 0, cy: 0, r: 34, fill: "#6E6259", stroke: "#FFB23F", "stroke-width": 4 }));
    const polvere = s("rect", { width: 800, height: 330, fill: "#5C5550", class: "sp-sfuma" });
    const fine = s("g", { class: "sp-sfuma" }, polvere, asteroide, dino("triceratopo", 500, 236, 220, 94), etichettaCielo(400, 60, "UN GRANDE ASTEROIDE", 26));

    // 7: gli uccelli
    const uccelli = s("g", { class: "sp-sfuma" }, dino("velociraptor", 90, 190, 260, 118), etichetta(220, 360, "UN DINOSAURO", 20),
      s("path", { d: "M380 250 L460 250", stroke: "#1D2329", "stroke-width": 6, "marker-end": "url(#sp-punta-dino)" }),
      figura(picto(2490), 500, 150, 150, 150), figura(picto(26270), 640, 60, 110, 110), etichetta(590, 360, "GLI UCCELLI DI OGGI", 20));
    svg.append(s("defs", {}, s("marker", { id: "sp-punta-dino", viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" },
      s("path", { d: "M0 0 L10 5 L0 10 Z", fill: "#1D2329" }))));
    svg.append(tempo, misure, erbivori, carnivori, strati, fine, uccelli);
    const r = regista();
    return {
      vai(k) {
        r.pulisci();
        [tempo, misure, erbivori, carnivori, strati, fine, uccelli].forEach((g, i) => vedi(g, i === k));
        cielo.setAttribute("fill", k === 5 ? "#3F3A36" : "#DCEFF7");
        prato.setAttribute("fill", k === 5 ? "#7C7A5C" : "#B9D58C");
        polvere.style.opacity = 0;
        if (k === 5) {
          subito(asteroide, 760, 0);
          r.dopo(300, () => mettiA(asteroide, 170, 318));
          r.dopo(1400, () => { polvere.style.opacity = .75; });
        }
      },
      ferma() { r.pulisci(); }
    };
  }
};

/* ---------- Paleolitico e Neolitico ---------- */
function capanna(x, y, sc) {
  return s("g", { transform: `translate(${x} ${y}) scale(${sc || 1})` },
    s("rect", { x: -40, y: -50, width: 80, height: 50, fill: "#C8A26F", stroke: "#6B4A33", "stroke-width": 3 }),
    s("path", { d: "M-55 -48 L0 -100 L55 -48 Z", fill: "#D9B44A", stroke: "#6B4A33", "stroke-width": 3 }),
    s("rect", { x: -11, y: -32, width: 22, height: 32, fill: "#6B4A33" }));
}
function vaso(x, y) {
  return s("path", { d: `M${x - 18} ${y - 70} h36 q-4 14 8 26 q20 22 0 44 h-52 q-20 -22 0 -44 q12 -12 8 -26 Z`, fill: "#C2643A", stroke: "#6B2E1B", "stroke-width": 3 });
}
function asciaLevigata(x, y) {
  return s("g", { transform: `translate(${x} ${y})` }, s("rect", { x: -6, y: -80, width: 12, height: 110, rx: 5, fill: "#8C5A2B" }),
    s("path", { d: "M-6 -70 q-50 -6 -54 22 q30 4 54 -2 Z", fill: "#7D8A8F", stroke: "#3E4A4F", "stroke-width": 3 }));
}

const PALEOLITICO = {
  passi: [
    "La PREISTORIA è il periodo più lungo della storia dell'uomo: va dai primi esseri umani fino all'invenzione della scrittura. Due periodi importanti sono il PALEOLITICO e il NEOLITICO.",
    "PALEOLITICO vuol dire «età della pietra antica». Gli uomini erano NOMADI: si spostavano spesso, seguendo gli animali e cercando il cibo.",
    "Vivevano di caccia, pesca e raccolta di frutti, radici e bacche. Costruivano attrezzi di PIETRA SCHEGGIATA, come l'amigdala.",
    "Impararono a usare il FUOCO, per scaldarsi, cuocere il cibo e tenere lontani gli animali. Si riparavano in grotte, sotto le rocce o in capanne, e dipingevano animali sulle pareti.",
    "NEOLITICO vuol dire «età della pietra nuova». Gli uomini scoprono l'AGRICOLTURA: seminano e raccolgono. E cominciano ad ALLEVARE gli animali.",
    "Così diventano SEDENTARI: costruiscono villaggi di capanne vicino ai campi e ai fiumi. Fanno vasi di terracotta, imparano a tessere e levigano la pietra.",
    "Ricapitoliamo: nel Paleolitico nomadi, caccia e raccolta, pietra scheggiata. Nel Neolitico sedentari, agricoltura e allevamento, villaggi e pietra levigata."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FFF8EC" }));
    // 1: la preistoria è lunghissima, il Neolitico ne è solo un pezzetto alla fine
    const linea = s("g", { class: "sp-sfuma" },
      s("rect", { x: 40, y: 200, width: 600, height: 50, rx: 10, fill: "#C8A26F" }),
      s("rect", { x: 640, y: 200, width: 46, height: 50, fill: "#8DBF6A" }),
      s("rect", { x: 686, y: 200, width: 24, height: 50, fill: "#A8A8A8" }),
      s("rect", { x: 710, y: 190, width: 8, height: 70, fill: "#1D2329" }),
      etichetta(340, 232, "PALEOLITICO", 26), etichetta(650, 290, "NEOLITICO", 18), etichetta(712, 318, "ETÀ DEI METALLI", 13),
      etichetta(714, 175, "SCRITTURA", 16), etichetta(380, 120, "LA PREISTORIA", 30),
      s("path", { d: "M40 150 L710 150", stroke: "#1D2329", "stroke-width": 3 }), s("path", { d: "M40 140 L40 160 M710 140 L710 160", stroke: "#1D2329", "stroke-width": 3 }),
      etichetta(120, 300, "I PRIMI ESSERI UMANI", 16), figura(picto(34991), 60, 310, 90, 110));
    // 2: nomadi
    const passi = s("g", {}, [120, 200, 280, 360, 440].map((x, i) => s("ellipse", { cx: x, cy: i % 2 ? 360 : 380, rx: 10, ry: 16, fill: "#B7793F", opacity: .6 })));
    const nomadi = s("g", { class: "sp-sfuma" }, passi, figura(picto(34991), 440, 150, 150, 200), figura(picto(29682), 610, 200, 160, 140),
      s("path", { d: "M90 300 L400 300", stroke: "#1D2329", "stroke-width": 5, "marker-end": "url(#sp-punta-paleo)", "stroke-dasharray": "14 10", class: "sp-scorre" }),
      etichetta(250, 270, "SI SPOSTANO", 24), etichetta(220, 100, "NOMADI", 34));
    // 3: caccia, raccolta, pietra scheggiata
    const bacca = (x, y) => s("circle", { cx: x, cy: y, r: 10, fill: "#9C2A4A" });
    const caccia = s("g", { class: "sp-sfuma" }, figura(picto(29682), 40, 120, 210, 180), figura(picto(34991), 240, 110, 150, 200), etichetta(220, 345, "CACCIA", 22),
      s("g", {}, s("path", { d: "M470 300 q30 -90 70 -120 M540 180 q30 30 60 20", stroke: "#2E7D5B", "stroke-width": 6, fill: "none" }), bacca(560, 200), bacca(580, 210), bacca(545, 215), bacca(500, 240), bacca(515, 252)),
      etichetta(520, 345, "RACCOLTA", 22),
      s("rect", { x: 620, y: 110, width: 160, height: 200, rx: 14, fill: "#fff", stroke: "#F2B705", "stroke-width": 5 }),
      figura("foto/amigdala.jpg", 630, 120, 140, 150), etichetta(700, 295, "AMIGDALA", 18), etichetta(700, 345, "PIETRA SCHEGGIATA", 18));
    // 4: fuoco, ripari, pitture
    const fuoco = s("g", { class: "sp-sfuma" }, figura(picto(4654), 40, 110, 200, 200), etichetta(140, 345, "IL FUOCO", 22),
      figura(picto(2729), 300, 110, 200, 200), etichetta(400, 345, "LA GROTTA", 22),
      figura("foto/pittura-rupestre.jpg", 560, 110, 200, 200), etichetta(660, 345, "LE PITTURE", 22));
    // 5: agricoltura e allevamento
    const campi = s("g", { class: "sp-sfuma" }, figura(picto(38079), 80, 100, 260, 230), etichetta(210, 370, "AGRICOLTURA", 24),
      figura(picto(38056), 450, 100, 260, 230), etichetta(580, 370, "ALLEVAMENTO", 24));
    // 6: il villaggio
    const villaggio = s("g", { class: "sp-sfuma" },
      s("path", { d: "M0 380 Q200 360 400 385 T800 375 L800 450 L0 450 Z", fill: "#7FB6DA" }), etichetta(120, 430, "IL FIUME", 18),
      capanna(110, 320, 1), capanna(230, 330, .8), capanna(340, 318, .9), etichetta(230, 160, "IL VILLAGGIO", 24),
      vaso(460, 330), etichetta(460, 360, "VASO", 18),
      asciaLevigata(650, 300), etichetta(620, 360, "PIETRA LEVIGATA", 18),
      s("g", { transform: "translate(745 250)" }, s("rect", { x: -32, y: -50, width: 64, height: 80, fill: "#fff", stroke: "#6B4A33", "stroke-width": 4 }),
        [-20, -8, 4, 16].map(x => s("line", { x1: x, y1: -50, x2: x, y2: 30, stroke: "#B7793F", "stroke-width": 3 })), [-35, -20, -5, 10].map(y => s("line", { x1: -32, y1: y, x2: 32, y2: y, stroke: "#C2643A", "stroke-width": 3 }))),
      etichetta(745, 310, "TESSUTO", 18));
    // 7: tabella di confronto
    const riga = (x, testi, colore, titolo) => s("g", {}, s("rect", { x, y: 40, width: 340, height: 370, rx: 16, fill: "#fff", stroke: colore, "stroke-width": 6 }),
      s("rect", { x, y: 40, width: 340, height: 60, rx: 16, fill: colore }), etichetta(x + 170, 82, titolo, 26),
      testi.map((t, i) => etichetta(x + 170, 150 + i * 52, t, 20)));
    const tabella = s("g", { class: "sp-sfuma" },
      riga(40, ["NOMADI", "CACCIA E RACCOLTA", "PIETRA SCHEGGIATA", "GROTTE E RIPARI", "IL FUOCO"], "#C8A26F", "PALEOLITICO"),
      riga(420, ["SEDENTARI", "AGRICOLTURA", "ALLEVAMENTO", "VILLAGGI", "PIETRA LEVIGATA E VASI"], "#8DBF6A", "NEOLITICO"));
    svg.append(s("defs", {}, s("marker", { id: "sp-punta-paleo", viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto" },
      s("path", { d: "M0 0 L10 5 L0 10 Z", fill: "#1D2329" }))));
    const scene = [linea, nomadi, caccia, fuoco, campi, villaggio, tabella];
    svg.append(...scene);
    return {
      vai(k) {
        scene.forEach((g, i) => vedi(g, i === k));
        anima(nomadi, k === 1);
      },
      ferma() {}
    };
  }
};

function blocco(tipo) {
  const g = s("g", { class: "sp-blocco" });
  if (tipo === "u") g.append(s("rect", { width: 15, height: 15, rx: 2, fill: "#F7C900", stroke: "#8A6D00", "stroke-width": 1.5 }));
  else {
    g.append(s("rect", { width: 16, height: 90, rx: 3, fill: "#F7C900", stroke: "#8A6D00", "stroke-width": 1.5 }));
    for (let j = 1; j < 10; j++) g.append(s("line", { x1: 1, x2: 15, y1: j * 9, y2: j * 9, stroke: "#8A6D00", "stroke-width": 1 }));
  }
  return g;
}
const piazza = (g, [x, y]) => { g.style.transform = "translate(" + x + "px," + y + "px)"; };
const postoD = (riga, i) => [250 + i * 22, RIGHE[riga]];
const postoU = (riga, i) => [500 + (i % 5) * 19, RIGHE[riga] + 6 + Math.floor(i / 5) * 19];
const cifraCol = (x, y, t, colore) => scritta(x, y, t, { "font-size": 54, "font-weight": 800, fill: colore || "#1D2329" });
function tabellaColonna(svg, a, segno, b) {
  svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
  const luce = {
    d: s("rect", { x: 188, y: 50, width: 240, height: 352, rx: 16, fill: "#FFF1A8", class: "sp-sfuma" }),
    u: s("rect", { x: 438, y: 50, width: 292, height: 352, rx: 16, fill: "#FFF1A8", class: "sp-sfuma" })
  };
  vedi(luce.d, false);
  vedi(luce.u, false);
  svg.append(luce.d, luce.u,
    scritta(305, 38, "da", { "font-size": 26, "font-weight": 800, fill: "#5B6670" }), scritta(585, 38, "u", { "font-size": 26, "font-weight": 800, fill: "#5B6670" }),
    cifraCol(215, 120, String(Math.floor(a / 10))), cifraCol(465, 120, String(a % 10)),
    cifraCol(160, 230, segno), cifraCol(215, 230, String(Math.floor(b / 10))), cifraCol(465, 230, String(b % 10)),
    s("line", { x1: 140, x2: 730, y1: 285, y2: 285, stroke: "#1D2329", "stroke-width": 5 }));
  return luce;
}
function nascosto(n) {
  n.classList.add("sp-sfuma");
  vedi(n, false);
  return n;
}

/* ---------- riporto, prestito e cambio, con i blocchi grandi ---------- */
// Cubetto = 1 unità, barretta = 1 decina (10 cubetti in fila), quadrato = 1 centinaio (10 barrette).
// I blocchi si muovono davvero: i 10 cubetti si mettono in fila e diventano una barretta, la barretta si apre in 10 cubetti.
const GIALLO_B = "#FFD23F", BRUNO_B = "#8A6D00";
function cubetto(u) { return s("g", { class: "sp-blocco" }, s("rect", { width: u, height: u, rx: 2, fill: GIALLO_B, stroke: BRUNO_B, "stroke-width": 1.5 })); }
function barretta(u) {
  return s("g", { class: "sp-blocco" }, s("rect", { width: 10 * u, height: u, rx: 2, fill: "#7FC8F8", stroke: "#1F5F8B", "stroke-width": 1.5 }),
    Array.from({ length: 9 }, (_, j) => s("line", { x1: (j + 1) * u, x2: (j + 1) * u, y1: 0, y2: u, stroke: "#1F5F8B", "stroke-width": 1 })));
}
function quadratoCento(u) {
  return s("g", { class: "sp-blocco" }, s("rect", { width: 10 * u, height: 10 * u, rx: 2, fill: "#A8E6A1", stroke: "#2E7D32", "stroke-width": 1.5 }),
    Array.from({ length: 9 }, (_, j) => [s("line", { x1: (j + 1) * u, x2: (j + 1) * u, y1: 0, y2: 10 * u, stroke: "#2E7D32", "stroke-width": 0.8 }),
      s("line", { y1: (j + 1) * u, y2: (j + 1) * u, x1: 0, x2: 10 * u, stroke: "#2E7D32", "stroke-width": 0.8 })]));
}
// mette un blocco al suo posto senza farlo volare (per preparare la scena)
function subito(g, x, y) { g.style.transition = "none"; mettiA(g, x, y); void g.getBoundingClientRect(); g.style.transition = ""; }
const cifraScritta = (x, y, t, misura, colore) => scritta(x, y, t, { "font-size": misura || 56, "font-weight": 800, fill: colore || INCHIOSTRO, "font-family": "Lettura, system-ui, sans-serif" });

// La colonna scritta a destra: due righe, la linea, il risultato e i numerini piccoli sopra.
function colonnaScritta(svg, a, op, b, X) {
  const alto = 150, basso = 230, ris = 330;
  svg.append(s("rect", { x: X[0] - 90, y: 60, width: X[X.length - 1] - X[0] + 160, height: 310, rx: 16, fill: "#fff", stroke: "#DDD5C3", "stroke-width": 3 }));
  const cifreA = String(a).padStart(X.length, " ").split("").map((c, i) => c.trim() && cifraScritta(X[i], alto, c));
  const cifreB = String(b).padStart(X.length, " ").split("").map((c, i) => c.trim() && cifraScritta(X[i], basso, c));
  svg.append(...cifreA.filter(Boolean), ...cifreB.filter(Boolean), cifraScritta(X[0] - 60, basso, op),
    s("line", { x1: X[0] - 80, x2: X[X.length - 1] + 40, y1: 255, y2: 255, stroke: INCHIOSTRO, "stroke-width": 4 }));
  const risultato = X.map(x => nascosto(cifraScritta(x, ris, "", 56, "#1E6B52")));
  svg.append(...risultato);
  return { cifreA, risultato, dice: (i, t) => { risultato[i].textContent = t; vedi(risultato[i], !!t); } };
}
const sopra = (x, y, t, misura) => nascosto(cifraScritta(x, y, t, misura || 30, "#C0282B"));
const barrata = (x, y) => nascosto(s("line", { x1: x - 22, x2: x + 22, y1: y - 6, y2: y - 46, stroke: "#C0282B", "stroke-width": 6, "stroke-linecap": "round" }));

// i posti sulla tavola: unità in file da 5, decine una sotto l'altra
const U2 = 20;
const postoCubo = (j, y0) => [300 + (j % 5) * 26, (y0 || 70) + Math.floor(j / 5) * 26];
const postoBarra = (i, y0) => [50, (y0 || 70) + i * 28];
function tavolaDU(svg) {
  svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }),
    s("rect", { x: 30, y: 55, width: 240, height: 385, rx: 12, fill: "#E8F4FB" }), s("rect", { x: 285, y: 55, width: 225, height: 385, rx: 12, fill: "#FFF7D6" }),
    etichetta(150, 42, "decine", 24), etichetta(397, 42, "unità", 24));
  const luceD = nascosto(s("rect", { x: 30, y: 55, width: 240, height: 385, rx: 12, fill: "none", stroke: "#E0332B", "stroke-width": 5 }));
  const luceU = nascosto(s("rect", { x: 285, y: 55, width: 225, height: 385, rx: 12, fill: "none", stroke: "#E0332B", "stroke-width": 5 }));
  svg.append(luceD, luceU);
  return { luceD, luceU };
}

const RIPORTO = {
  passi: [
    "Facciamo 38 + 25 in colonna. Le barrette azzurre sono le decine, i cubetti gialli sono le unità.",
    "Si comincia sempre dalle unità: gli 8 cubetti e i 5 cubetti si mettono insieme. Sono 13 unità.",
    "13 unità sono più di 10. Dieci cubetti si mettono in fila e si attaccano: diventano 1 barretta. È il cambio: 10 unità = 1 decina.",
    "La barretta nuova va nella colonna delle decine: è il riporto. Sopra le decine si scrive un 1 piccolo. Nelle unità restano 3 cubetti: si scrive 3.",
    "Ora le decine: 3 barrette, più 2, più 1 di riporto, fanno 6. Il risultato è 63."
  ],
  crea(svg) {
    const luce = tavolaDU(svg);
    const linea = s("line", { x1: 40, x2: 500, y1: 208, y2: 208, stroke: "#B9AE96", "stroke-width": 3, "stroke-dasharray": "10 8", class: "sp-sfuma" });
    svg.append(linea);
    const aD = [0, 1, 2].map(() => barretta(U2)), bD = [0, 1].map(() => barretta(U2));
    const cubi = Array.from({ length: 13 }, () => cubetto(U2));
    const nuova = barretta(U2);
    nuova.classList.add("sp-sfuma");
    const fila = nascosto(s("g", {}, s("rect", { x: 290, y: 292, width: 216, height: 36, rx: 8, fill: "none", stroke: "#E0332B", "stroke-width": 4, "stroke-dasharray": "8 6" }),
      etichetta(397, 360, "10 unità = 1 decina", 24)));
    svg.append(...aD, ...bD, ...cubi, nuova, fila);
    const col = colonnaScritta(svg, 38, "+", 25, [650, 730]);
    const uno = sopra(650, 100, "1");
    const conto = [nascosto(etichetta(397, 400, "8 + 5 = 13", 28)), nascosto(etichetta(150, 400, "3 + 2 + 1 = 6", 28))];
    const finale = nascosto(etichetta(690, 410, "38 + 25 = 63", 32));
    svg.append(uno, ...conto, finale);
    const r = regista();
    return {
      vai(k) {
        r.pulisci();
        vedi(luce.luceU, k >= 1 && k <= 3); vedi(luce.luceD, k === 4);
        vedi(linea, k < 4); vedi(fila, false); vedi(conto[0], k === 1); vedi(conto[1], k === 4);
        vedi(uno, k >= 3); vedi(finale, k === 4);
        col.dice(1, k >= 3 ? "3" : ""); col.dice(0, k === 4 ? "6" : "");
        // le decine
        aD.forEach((g, i) => subito(g, ...postoBarra(i)));
        bD.forEach((g, i) => subito(g, ...(k === 4 ? postoBarra(3 + i) : postoBarra(i, 225))));
        if (k === 4) { bD.forEach((g, i) => { subito(g, ...postoBarra(i, 225)); r.dopo(500 + i * 300, () => mettiA(g, ...postoBarra(4 + i))); }); }
        // le unità
        const posti = k === 0 ? cubi.map((_, j) => j < 8 ? postoCubo(j) : postoCubo(j - 8, 225)) : cubi.map((_, j) => postoCubo(j));
        cubi.forEach((g, j) => { vedi(g, !(k >= 3 && j < 10)); subito(g, ...(k >= 3 && j >= 10 ? postoCubo(j - 10) : posti[j])); });
        vedi(nuova, k >= 3); subito(nuova, ...(k >= 3 ? postoBarra(3) : [295, 300]));
        if (k === 1) cubi.forEach((g, j) => { if (j >= 8) { subito(g, ...postoCubo(j - 8, 225)); r.dopo(400 + (j - 8) * 220, () => mettiA(g, ...postoCubo(j))); } });
        if (k === 2) {
          // i primi 10 cubetti si mettono in fila...
          cubi.forEach((g, j) => { if (j < 10) r.dopo(300 + j * 120, () => mettiA(g, 295 + j * U2, 300)); });
          r.dopo(1900, () => mettiA(cubi[10], ...postoCubo(0)));
          r.dopo(2000, () => { mettiA(cubi[11], ...postoCubo(1)); mettiA(cubi[12], ...postoCubo(2)); vedi(fila, true); });
          // ...e diventano una barretta
          r.dopo(3200, () => { subito(nuova, 295, 300); vedi(nuova, true); cubi.slice(0, 10).forEach(g => vedi(g, false)); });
        }
        if (k === 3) { subito(nuova, 295, 300); cubi.slice(10).forEach((g, j) => subito(g, ...postoCubo(j)));
          r.dopo(500, () => mettiA(nuova, ...postoBarra(3))); }
      },
      ferma() { r.pulisci(); }
    };
  }
};

const PRESTITO = {
  passi: [
    "Facciamo 52 − 27 in colonna. Il 52 è fatto di 5 barrette, le decine, e di 2 cubetti, le unità.",
    "Si comincia dalle unità: devo togliere 7 cubetti, ma ne ho solo 2. Non bastano!",
    "Allora si fa il cambio: una barretta va nelle unità e si apre in 10 cubetti. Le decine diventano 4, le unità diventano 12.",
    "Adesso ci sono 12 cubetti: ne tolgo 7, e ne restano 5.",
    "Ora le decine: sono rimaste 4 barrette. Ne tolgo 2, e ne restano 2. Il risultato è 25."
  ],
  crea(svg) {
    const luce = tavolaDU(svg);
    const barre = [0, 1, 2, 3, 4].map(() => barretta(U2));
    const cubi = Array.from({ length: 12 }, () => cubetto(U2));   // 2 del 52 e 10 dalla barretta aperta
    const zonaVia = nascosto(s("g", {}, s("rect", { x: 40, y: 300, width: 460, height: 130, rx: 10, fill: "#F2EEE6", stroke: "#B9AE96", "stroke-width": 2, "stroke-dasharray": "8 6" }),
      etichetta(270, 425, "quelli che tolgo", 20)));
    svg.append(zonaVia, ...barre, ...cubi);
    const col = colonnaScritta(svg, 52, "−", 27, [650, 730]);
    const segni = { x5: barrata(650, 150), q4: sopra(650, 100, "4"), u1: sopra(700, 150, "1", 34) };
    const pochi = nascosto(etichetta(397, 250, "2 è meno di 7!", 26));
    const finale = nascosto(etichetta(690, 410, "52 − 27 = 25", 32));
    svg.append(...Object.values(segni), pochi, finale);
    const r = regista();
    const via = (j, n) => [60 + (n % 9) * 26 + (j >= 0 ? 0 : 0), 320 + Math.floor(n / 9) * 26];
    return {
      vai(k) {
        r.pulisci();
        vedi(luce.luceU, k >= 1 && k <= 3); vedi(luce.luceD, k === 4);
        vedi(pochi, k === 1); vedi(zonaVia, k >= 3);
        Object.values(segni).forEach(x => vedi(x, k >= 2));
        vedi(finale, k === 4);
        col.dice(1, k >= 3 ? "5" : ""); col.dice(0, k === 4 ? "2" : "");
        barre.forEach((g, i) => { vedi(g, i < 4 || k < 2); subito(g, ...postoBarra(i)); });
        cubi.forEach((g, j) => { vedi(g, j < 2 || k >= 3); subito(g, ...postoCubo(j)); });
        if (k === 2) {
          // la barretta vola nelle unità...
          vedi(barre[4], true); subito(barre[4], ...postoBarra(4));
          r.dopo(500, () => mettiA(barre[4], 295, 200));
          // ...e si apre in 10 cubetti, che vanno al loro posto vicino agli altri 2
          r.dopo(1700, () => { vedi(barre[4], false); cubi.slice(2).forEach((g, j) => { subito(g, 295 + j * U2, 200); vedi(g, true); }); });
          r.dopo(2300, () => cubi.slice(2).forEach((g, j) => r.dopo(j * 110, () => mettiA(g, ...postoCubo(j + 2)))));
        }
        if (k >= 3) cubi.forEach((g, j) => { if (j >= 5) { if (k === 3) r.dopo(400 + (j - 5) * 200, () => mettiA(g, ...via(j, j - 5))); else subito(g, ...via(j, j - 5)); } });
        if (k === 4) barre.slice(2, 4).forEach((g, i) => r.dopo(500 + i * 400, () => mettiA(g, 280, 330 + i * 30)));
      },
      ferma() { r.pulisci(); }
    };
  }
};

// Il cambio in tutte e due le direzioni, anche con le centinaia, e il caso difficile: lo zero (302 − 157).
const CAMBIO = {
  passi: [
    "Il cambio: 10 unità si mettono in fila e diventano 1 decina.",
    "Allo stesso modo, 10 decine si mettono insieme e diventano 1 centinaio, un quadrato.",
    "Si può cambiare anche al contrario: 1 centinaio si apre in 10 decine, e 1 decina si apre in 10 unità.",
    "Un caso difficile: 302 − 157. Nelle unità 2 è meno di 7, ma nelle decine c'è 0: non c'è niente da cambiare.",
    "Allora si va alle centinaia: 1 centinaio si apre in 10 decine. Le centinaia diventano 2, le decine diventano 10.",
    "Ora 1 decina si apre in 10 unità: le decine diventano 9, le unità diventano 12.",
    "Adesso si toglie colonna per colonna: 12 − 7 = 5, 9 − 5 = 4, 2 − 1 = 1. Il risultato è 145."
  ],
  crea(svg) {
    const u = 10;
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }),
      s("rect", { x: 20, y: 50, width: 150, height: 390, rx: 10, fill: "#EAF7E8" }), s("rect", { x: 178, y: 50, width: 150, height: 390, rx: 10, fill: "#E8F4FB" }),
      s("rect", { x: 336, y: 50, width: 160, height: 390, rx: 10, fill: "#FFF7D6" }),
      etichetta(95, 40, "centinaia", 20), etichetta(253, 40, "decine", 20), etichetta(416, 40, "unità", 20));
    const H = i => [45, 60 + i * 115], D = i => [203, 60 + i * 13], C = j => [348 + (j % 5) * 13, 60 + Math.floor(j / 5) * 13];
    const quad = [0, 1, 2].map(() => quadratoCento(u));
    const barre = Array.from({ length: 10 }, () => barretta(u));
    const cubi = Array.from({ length: 12 }, () => cubetto(u));
    [...quad, ...barre, ...cubi].forEach(g => g.classList.add("sp-sfuma"));
    svg.append(...quad, ...barre, ...cubi);
    const foglio = s("g", { class: "sp-sfuma" });
    svg.append(foglio);
    const col = colonnaScritta(foglio, 302, "−", 157, [600, 665, 730]);
    const segni = { x3: barrata(600, 150), s2: sopra(600, 100, "2"), x0: barrata(665, 150), s10: sopra(665, 100, "10"),
      x10: s("line", { x1: 647, x2: 683, y1: 84, y2: 70, stroke: "#C0282B", "stroke-width": 5, class: "sp-sfuma" }), s9: sopra(688, 66, "9", 26), u1: sopra(704, 150, "1", 34) };
    vedi(segni.x10, false);
    const scritte = [nascosto(etichetta(416, 300, "10 unità = 1 decina", 20)), nascosto(etichetta(253, 300, "10 decine = 1 centinaio", 20)),
      nascosto(etichetta(253, 420, "e al contrario", 22)), nascosto(etichetta(253, 300, "qui c'è 0!", 26))];
    const finale = nascosto(etichetta(665, 410, "302 − 157 = 145", 28));
    svg.append(...Object.values(segni), ...scritte, finale);
    const r = regista();
    const nascondiTutto = () => [...quad, ...barre, ...cubi].forEach(g => vedi(g, false));
    return {
      vai(k) {
        r.pulisci();
        nascondiTutto();
        scritte.forEach((x, i) => vedi(x, i === k));
        Object.values(segni).forEach(x => vedi(x, false));
        vedi(finale, k === 6);
        vedi(foglio, k >= 3);
        [0, 1, 2].forEach(i => col.dice(i, ""));
        if (k === 0) {
          cubi.slice(0, 10).forEach((g, j) => { subito(g, ...C(j)); vedi(g, true); r.dopo(500 + j * 110, () => mettiA(g, 348 + j * u, 250)); });
          r.dopo(2000, () => { subito(barre[0], 348, 250); vedi(barre[0], true); cubi.slice(0, 10).forEach(g => vedi(g, false)); });
          r.dopo(2900, () => mettiA(barre[0], ...D(0)));
        }
        if (k === 1) {
          barre.forEach((g, i) => { subito(g, 203, 60 + i * 15); vedi(g, true); r.dopo(600, () => mettiA(g, ...D(i))); });
          r.dopo(1800, () => { subito(quad[0], 203, 60); vedi(quad[0], true); barre.forEach(g => vedi(g, false)); });
          r.dopo(2700, () => mettiA(quad[0], ...H(0)));
        }
        if (k === 2) {
          subito(quad[0], ...H(0)); vedi(quad[0], true);
          r.dopo(500, () => mettiA(quad[0], 203, 60));
          r.dopo(1500, () => { vedi(quad[0], false); barre.forEach((g, i) => { subito(g, ...D(i)); vedi(g, true); }); });
          r.dopo(2000, () => barre.forEach((g, i) => mettiA(g, 203, 60 + i * 15)));
          r.dopo(2800, () => mettiA(barre[9], 348, 250));
          r.dopo(3800, () => { vedi(barre[9], false); cubi.slice(0, 10).forEach((g, j) => { subito(g, 348 + j * u, 250); vedi(g, true); }); });
          r.dopo(4300, () => cubi.slice(0, 10).forEach((g, j) => mettiA(g, ...C(j))));
        }
        if (k >= 3) {
          // 302: 3 centinaia, 0 decine, 2 unità
          quad.forEach((g, i) => { subito(g, ...H(i)); vedi(g, true); });
          cubi.slice(0, 2).forEach((g, j) => { subito(g, ...C(j)); vedi(g, true); });
        }
        if (k >= 4) {
          vedi(segni.x3, true); vedi(segni.s2, true); vedi(segni.x0, true); vedi(segni.s10, true);
          const apri = () => { vedi(quad[2], false); barre.forEach((g, i) => { subito(g, ...D(i)); vedi(g, true); }); };
          if (k === 4) { r.dopo(500, () => mettiA(quad[2], 203, 60)); r.dopo(1600, apri); }
          else apri();
        }
        if (k >= 5) {
          vedi(segni.x10, true); vedi(segni.s9, true); vedi(segni.u1, true);
          const apri = () => { vedi(barre[9], false); cubi.slice(2).forEach((g, j) => { subito(g, ...C(j + 2)); vedi(g, true); }); };
          if (k === 5) { r.dopo(500, () => mettiA(barre[9], 348, 250));
            r.dopo(1500, () => { vedi(barre[9], false); cubi.slice(2).forEach((g, j) => { subito(g, 348 + j * u, 250); vedi(g, true); }); });
            r.dopo(2000, () => cubi.slice(2).forEach((g, j) => mettiA(g, ...C(j + 2)))); }
          else apri();
        }
        if (k === 6) {
          // si tolgono 7 unità, 5 decine, 1 centinaio: diventano chiari
          cubi.slice(5).forEach((g, j) => r.dopo(300 + j * 120, () => { g.style.opacity = 0.18; }));
          barre.slice(4, 9).forEach((g, j) => r.dopo(1300 + j * 150, () => { g.style.opacity = 0.18; }));
          r.dopo(2200, () => { quad[1].style.opacity = 0.18; });
          r.dopo(500, () => col.dice(2, "5")); r.dopo(1700, () => col.dice(1, "4")); r.dopo(2500, () => col.dice(0, "1"));
        }
      },
      ferma() { r.pulisci(); }
    };
  }
};

/* ---------- che cos'è la moltiplicazione ---------- */
// 3 × 4 visto in tre modi: gruppi uguali, addizione ripetuta, schieramento (che si può girare: 4 × 3).
const MOLTIPLICAZIONE = {
  passi: [
    "La moltiplicazione serve a contare in fretta tanti gruppi tutti uguali.",
    "Qui ci sono 3 gruppi, e in ogni gruppo ci sono 4 mele. Si scrive 3 × 4, e si legge «3 per 4».",
    "Si può contare con l'addizione: 4 + 4 + 4 fa 12. Moltiplicare vuol dire sommare tante volte lo stesso numero.",
    "Mettiamo le mele in righe: 3 righe da 4. È uno schieramento. In tutto sono 12: 3 × 4 = 12.",
    "Se giriamo lo schieramento diventano 4 righe da 3, e il risultato non cambia: anche 4 × 3 fa 12."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const piatti = [170, 400, 630].map(cx => nascosto(s("ellipse", { cx, cy: 200, rx: 92, ry: 78, fill: "#fff", stroke: "#9AA8B4", "stroke-width": 4 })));
    svg.append(...piatti);
    const mela = () => s("g", { class: "sp-blocco" },
      s("circle", { cx: 0, cy: 0, r: 19, fill: "#E0332B", stroke: "#9E1F1A", "stroke-width": 2 }),
      s("path", { d: "M0 -19 q 3 -10 10 -12", fill: "none", stroke: "#5B3A1E", "stroke-width": 3, "stroke-linecap": "round" }));
    const mele = Array.from({ length: 12 }, mela);
    // nei piatti: il gruppo g, al posto j (2 × 2); nello schieramento: riga r, colonna c
    const nelPiatto = i => [[170, 400, 630][Math.floor(i / 4)] - 26 + (i % 2) * 52, 174 + Math.floor((i % 4) / 2) * 52];
    const inRiga = i => [235 + (i % 4) * 110, 110 + Math.floor(i / 4) * 95];
    const girato = i => [290 + Math.floor(i / 4) * 110, 70 + (i % 4) * 80];
    mele.forEach((m, i) => piazza(m, nelPiatto(i)));
    svg.append(...mele);
    const scritte = ["3 gruppi da 4", "4 + 4 + 4 = 12", "3 × 4 = 12", "4 × 3 = 12"].map(t => nascosto(etichetta(400, 420, t, 34)));
    const numeri = [0, 1, 2].map(g => nascosto(etichetta([170, 400, 630][g], 320, "4", 30)));
    svg.append(...scritte, ...numeri);
    return {
      vai(k) {
        piatti.forEach(p => vedi(p, k <= 2));
        mele.forEach((m, i) => piazza(m, k <= 2 ? nelPiatto(i) : k === 3 ? inRiga(i) : girato(i)));
        scritte.forEach((t, j) => vedi(t, k === j + 1));
        numeri.forEach(n => vedi(n, k === 2));
      },
      ferma() {}
    };
  }
};

// Più spiegazioni una dopo l'altra, come se fossero una sola: ogni parte ha il suo disegno e i suoi passi.
function insieme(...parti) {
  return {
    passi: parti.flatMap(p => p.passi),
    crea(svg) {
      let da = 0;
      const pezzi = parti.map(p => {
        const g = s("g", {});
        svg.append(g);
        const ctrl = p.crea(g);
        const pezzo = { g, ctrl, da, a: da + p.passi.length };
        da = pezzo.a;
        return pezzo;
      });
      return {
        vai(k) {
          pezzi.forEach(p => {
            const qui = k >= p.da && k < p.a;
            p.g.style.display = qui ? "" : "none";
            if (qui) p.ctrl.vai(k - p.da);
          });
        },
        ferma() { pezzi.forEach(p => p.ctrl.ferma()); }
      };
    }
  };
}

/* ---------- come si usa la tavola pitagorica ---------- */
// 4 × 6: si trova il 4 nella colonna di sinistra, il 6 nella riga in alto, e si seguono fino a dove si incontrano.
const TAVOLA = {
  passi: [
    "Questa è la tavola pitagorica. Nella prima riga in alto e nella prima colonna a sinistra ci sono i numeri da 1 a 10.",
    "Per fare 4 × 6, cerca il 4 nella colonna a sinistra.",
    "Poi cerca il 6 nella riga in alto.",
    "Segui la riga del 4 verso destra e la colonna del 6 verso il basso: dove si incontrano c'è il risultato. 4 × 6 fa 24.",
    "Funziona anche al contrario: 6 × 4 fa sempre 24. E ogni riga è una tabellina: la riga del 4 conta 4, 8, 12, 16, 20, 24…"
  ],
  crea(svg) {
    const L = 37, x0 = 197, y0 = 22;   // 11 × 11 caselle: la prima riga e la prima colonna sono i numeri da 1 a 10
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const cella = (r, c) => [x0 + c * L, y0 + r * L];
    const striscia = (x, y, w, h, colore) => nascosto(s("rect", { x, y, width: w, height: h, fill: colore, rx: 4 }));
    const riga4 = striscia(x0, y0 + 4 * L, 11 * L, L, "#CFE6FA");
    const colonna6 = striscia(x0 + 6 * L, y0, L, 11 * L, "#FFE3B8");
    const incontro = striscia(x0 + 6 * L, y0 + 4 * L, L, L, "#7FD49B");
    const contrario = striscia(x0 + 4 * L, y0 + 6 * L, L, L, "#7FD49B");
    svg.append(riga4, colonna6, incontro, contrario);
    const testa = [];
    for (let r = 0; r <= 10; r++) for (let c = 0; c <= 10; c++) {
      if (r === 0 && c === 0) continue;
      const [x, y] = cella(r, c);
      const bordo = r === 0 || c === 0;
      svg.append(s("rect", { x, y, width: L, height: L, fill: bordo ? "#F7C900" : "none", stroke: "#8A9BA8", "stroke-width": 1 }));
      const n = r === 0 ? c : c === 0 ? r : r * c;
      const t = scritta(x + L / 2, y + L / 2 + 6, String(n), { "font-size": bordo ? 18 : 16, "font-weight": bordo ? 800 : 600, fill: "#1D2329" });
      svg.append(t);
      if ((r === 0 && c === 6) || (c === 0 && r === 4)) testa.push(t);
    }
    svg.append(scritta(x0 + L / 2, y0 + L / 2 + 7, "×", { "font-size": 22, "font-weight": 800, fill: "#C0282B" }));
    const cerchio = (r, c) => nascosto(s("circle", { cx: cella(r, c)[0] + L / 2, cy: cella(r, c)[1] + L / 2, r: L / 2 + 3, fill: "none", stroke: "#C0282B", "stroke-width": 4 }));
    const c4 = cerchio(4, 0), c6 = cerchio(0, 6), c24 = cerchio(4, 6), c24b = cerchio(6, 4);
    const scritte = [nascosto(etichetta(100, 120, "4 × 6 = 24", 26)), nascosto(etichetta(100, 120, "6 × 4 = 24", 26))];
    svg.append(c4, c6, c24, c24b, ...scritte);
    return {
      vai(k) {
        vedi(riga4, k >= 1);
        vedi(c4, k >= 1 && k <= 3);
        vedi(colonna6, k >= 2 && k <= 3);
        vedi(c6, k >= 2 && k <= 3);
        vedi(incontro, k >= 3);
        vedi(c24, k >= 3);
        vedi(scritte[0], k === 3);
        vedi(contrario, k === 4);
        vedi(c24b, k === 4);
        vedi(scritte[1], k === 4);
        testa.forEach(t => t.setAttribute("fill", k >= 1 && k <= 3 ? "#C0282B" : "#1D2329"));
      },
      ferma() {}
    };
  }
};

/* ---------- le proprietà delle operazioni ---------- */
// Pallini che si spostano: si vede che sono sempre gli stessi, quindi il risultato non cambia.
// Ogni passo dice dove sta ogni pallino; le transizioni CSS fanno il movimento tra un passo e l'altro.
const ROSSO = "#E0332B", BLU = "#2F6FD6", VERDE = "#2E9E5B";
const pallino = (colore, r) => s("g", { class: "sp-blocco" },
  s("circle", { cx: 0, cy: 0, r: r || 15, fill: colore, stroke: "#1D2329", "stroke-width": 1.5 }));
const fondo = svg => svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
const pallini = (n, colore, r) => Array.from({ length: n }, () => pallino(colore, r));

const COMMUTATIVA_ADD = {
  passi: [
    "Le proprietà delle operazioni sono come dei trucchi: il risultato non cambia, ma il calcolo diventa più facile.",
    "Proprietà commutativa. Qui ci sono 3 pallini rossi e 8 blu: 3 + 8 fa 11.",
    "Ora scambio i due gruppi: prima gli 8 blu, poi i 3 rossi. 8 + 3 fa sempre 11, perché i pallini sono gli stessi!",
    "A cosa serve? Conviene partire dal numero più grande: da 8 conto solo 3 passi avanti. 9, 10, 11."
  ],
  crea(svg) {
    fondo(svg);
    const x = i => 125 + i * 55;
    const rossi = pallini(3, ROSSO, 20), blu = pallini(8, BLU, 20);
    const titolo = nascosto(etichetta(400, 120, "LE PROPRIETÀ DELLE OPERAZIONI", 34));
    const scritte = ["3 + 8 = 11", "8 + 3 = 11", "8 + 3 = 11"].map(t => nascosto(etichetta(400, 340, t, 40)));
    const contati = ["9", "10", "11"].map((t, i) => nascosto(etichetta(x(8 + i), 185, t, 28)));
    svg.append(...rossi, ...blu, titolo, ...scritte, ...contati);
    const metti = k => {
      const scambiati = k >= 2;
      rossi.forEach((g, i) => piazza(g, [x(scambiati ? 8 + i : i), 235]));
      blu.forEach((g, i) => piazza(g, [x(scambiati ? i : 3 + i), 235]));
    };
    metti(0);
    return {
      vai(k) {
        metti(k);
        vedi(titolo, k === 0);
        scritte.forEach((t, j) => vedi(t, k === j + 1));
        contati.forEach(t => vedi(t, k === 3));
      },
      ferma() {}
    };
  }
};

const ASSOCIATIVA_ADD = {
  passi: [
    "Proprietà associativa. Devo fare 7 + 6 + 4.",
    "Posso sommare prima due numeri vicini. Scelgo 6 + 4, perché insieme fanno 10: sono numeri amici.",
    "Poi 7 + 10 fa 17. Il risultato non cambia, ma il calcolo è più facile."
  ],
  crea(svg) {
    fondo(svg);
    const gruppi = [pallini(7, ROSSO), pallini(6, BLU), pallini(4, VERDE)];
    // separati: tre gruppi con uno spazio in mezzo; poi il 6 e il 4 si avvicinano e diventano una fila da 10
    const inizio = (k, j) => (j === 0 ? 70 : j === 1 ? (k >= 1 ? 370 : 340) : (k >= 1 ? 586 : 600));
    const scatola = nascosto(s("rect", { x: 348, y: 182, width: 368, height: 56, rx: 28, fill: "none", stroke: "#C0282B", "stroke-width": 4 }));
    const dieci = nascosto(etichetta(532, 166, "10", 30));
    const numeri = [[178, "7"], [430, "6"], [654, "4"]].map(([x, t]) => nascosto(etichetta(x, 270, t, 28)));
    const scritte = ["7 + 6 + 4", "7 + (6 + 4)", "7 + 10 = 17"].map(t => nascosto(etichetta(400, 350, t, 40)));
    svg.append(scatola, ...gruppi.flat(), dieci, ...numeri, ...scritte);
    const metti = k => gruppi.forEach((g, j) => g.forEach((p, i) => piazza(p, [inizio(k, j) + i * 36, 210])));
    metti(0);
    return {
      vai(k) {
        metti(k);
        vedi(scatola, k >= 1);
        vedi(dieci, k >= 1);
        numeri.forEach(n => vedi(n, k === 0));
        scritte.forEach((t, j) => vedi(t, k === j));
      },
      ferma() {}
    };
  }
};

const DISSOCIATIVA_ADD = {
  passi: [
    "Proprietà dissociativa. Devo fare 8 + 5: 8 pallini rossi e 5 blu.",
    "A 8 mancano 2 per arrivare a 10. Allora spezzo il 5 in 2 + 3, e con il 2 riempio la decina.",
    "8 + 2 fa 10, e 10 + 3 fa 13. Quindi 8 + 5 = 13.",
    "Con i numeri più grandi si spezza in decine e unità. 34 + 25: prima aggiungo le 2 decine, 34 + 20 fa 54. Poi le 5 unità: 54 + 5 fa 59."
  ],
  crea(svg) {
    fondo(svg);
    const disegno = s("g", { class: "sp-sfuma" });
    svg.append(disegno);
    // due «file da dieci»: 2 righe da 5 caselle
    const L = 58;
    const casella = (f, i) => [(f === 0 ? 100 : 470) + (i % 5) * L + L / 2, 110 + Math.floor(i / 5) * L + L / 2];
    for (const f of [0, 1]) for (let i = 0; i < 10; i++) {
      const [cx, cy] = casella(f, i);
      disegno.append(s("rect", { x: cx - L / 2, y: cy - L / 2, width: L, height: L, fill: "#fff", stroke: "#9AA8B4", "stroke-width": 2 }));
    }
    const rossi = pallini(8, ROSSO, 20), blu = pallini(5, BLU, 20);
    const anelli = [8, 9].map(i => nascosto(s("circle", { cx: casella(0, i)[0], cy: casella(0, i)[1], r: 26, fill: "none", stroke: "#C0282B", "stroke-width": 4 })));
    const sotto = [[245, "10"], [615, "3"]].map(([x, t]) => nascosto(etichetta(x, 268, t, 30)));
    const scritte = ["8 + 5", "8 + 5 = 8 + 2 + 3", "10 + 3 = 13"].map(t => nascosto(etichetta(400, 400, t, 40)));
    const decine = ["34 + 25", "34 + 20 + 5", "54 + 5 = 59"].map((t, j) => nascosto(etichetta(400, 120 + j * 100, t, 44)));
    disegno.append(...rossi, ...blu, ...anelli, ...sotto);
    svg.append(...scritte, ...decine);
    const metti = k => {
      rossi.forEach((g, i) => piazza(g, casella(0, i)));
      blu.forEach((g, i) => piazza(g, k === 0 ? [499 + i * 58, 320] : i < 2 ? casella(0, 8 + i) : casella(1, i - 2)));
    };
    metti(0);
    return {
      vai(k) {
        metti(k);
        vedi(disegno, k <= 2);
        anelli.forEach(a => vedi(a, k >= 1));
        sotto.forEach(t => vedi(t, k === 2));
        scritte.forEach((t, j) => vedi(t, k === j));
        decine.forEach(t => vedi(t, k === 3));
      },
      ferma() {}
    };
  }
};

const INVARIANTIVA = {
  passi: [
    "Nella sottrazione non si possono scambiare i numeri: 7 − 3 fa 4, ma 3 − 7 non si può fare con i numeri che usiamo adesso.",
    "La sottrazione dice quanta differenza c'è tra due numeri. 13 − 9: sopra 13 pallini, sotto 9. Quelli senza compagno sono 4.",
    "Proprietà invariantiva: aggiungo 1 pallino a tutte e due le file. Adesso è 14 − 10, e quelli senza compagno sono sempre 4.",
    "A cosa serve? 14 − 10 è più facile di 13 − 9, perché il numero da togliere è tondo. Quindi anche 13 − 9 fa 4.",
    "Funziona anche togliendo lo stesso numero a tutti e due: 25 − 11 diventa 24 − 10, che fa 14."
  ],
  crea(svg) {
    fondo(svg);
    const x = i => 130 + i * 40;
    const file = nascosto(s("g", {}));
    // la differenza: un rettangolo giallo dietro i pallini senza compagno, che si sposta quando se ne aggiunge uno
    const giallo = s("g", { class: "sp-blocco" },
      s("rect", { x: x(9) - 20, y: 142, width: 160, height: 56, rx: 14, fill: "#FFE36A", stroke: "#B8860B", "stroke-width": 2 }),
      etichetta(x(9) + 60, 132, "4", 28));
    const compagni = Array.from({ length: 10 }, (_, i) => s("line", { x1: x(i), x2: x(i), y1: 186, y2: 234, stroke: "#9AA8B4", "stroke-width": 3, class: "sp-sfuma" }));
    const sopra = pallini(14, ROSSO), sotto = pallini(10, BLU);
    // i due pallini aggiunti hanno l'anello arancio, come gli oggetti nuovi negli esercizi
    [sopra[13], sotto[9]].forEach(p => { p.firstChild.setAttribute("stroke", "#F28C1B"); p.firstChild.setAttribute("stroke-width", 5); });
    sopra.forEach((p, i) => piazza(p, [x(i), 170]));
    sotto.forEach((p, i) => piazza(p, [x(i), 250]));
    file.append(giallo, ...compagni, ...sopra, ...sotto);
    const scritte = ["13 − 9 = 4", "14 − 10 = 4", "13 − 9 = 14 − 10 = 4"].map(t => nascosto(etichetta(400, 350, t, 40)));
    const inizio = [nascosto(etichetta(400, 170, "7 − 3 = 4", 44)), nascosto(etichetta(400, 280, "3 − 7  non si può", 40))];
    inizio[1].setAttribute("fill", "#C0282B");
    const togliendo = [nascosto(etichetta(400, 150, "25 − 11", 44)), nascosto(etichetta(400, 225, "−1 a tutti e due", 26)), nascosto(etichetta(400, 310, "24 − 10 = 14", 44))];
    svg.append(file, ...scritte, ...inizio, ...togliendo);
    return {
      vai(k) {
        vedi(file, k >= 1 && k <= 3);
        const aggiunto = k >= 2;
        vedi(sopra[13], aggiunto);
        vedi(sotto[9], aggiunto);
        vedi(compagni[9], aggiunto);
        piazza(giallo, [aggiunto ? 40 : 0, 0]);
        scritte.forEach((t, j) => vedi(t, k === j + 1));
        inizio.forEach(t => vedi(t, k === 0));
        togliendo.forEach(t => vedi(t, k === 4));
      },
      ferma() {}
    };
  }
};

const COMMUTATIVA_MOLT = {
  passi: [
    "Proprietà commutativa della moltiplicazione. 3 × 5 vuol dire 3 righe da 5 pallini: in tutto sono 15.",
    "Se giro lo schieramento, diventano 5 righe da 3: 5 × 3. I pallini sono sempre 15!",
    "A cosa serve? Se sai 3 × 8, sai anche 8 × 3. Così le tabelline da imparare sono quasi la metà."
  ],
  crea(svg) {
    fondo(svg);
    const L = 56;
    const colori = [ROSSO, BLU, VERDE];   // un colore per riga: quando si gira, le righe diventano colonne
    const tutti = Array.from({ length: 15 }, (_, i) => pallino(colori[Math.floor(i / 5)], 20));
    // un quarto di giro: il pallino della riga r, colonna c va nella riga c, colonna 2 − r
    const dritto = i => [400 - 2 * L + (i % 5) * L, 140 + Math.floor(i / 5) * L];
    const girato = i => [400 - L + (2 - Math.floor(i / 5)) * L, 85 + (i % 5) * L];
    const scritte = ["3 × 5 = 15", "5 × 3 = 15", "3 × 8 = 8 × 3 = 24"].map(t => nascosto(etichetta(400, 405, t, 40)));
    svg.append(...tutti, ...scritte);
    tutti.forEach((p, i) => piazza(p, dritto(i)));
    return {
      vai(k) {
        tutti.forEach((p, i) => piazza(p, k >= 1 ? girato(i) : dritto(i)));
        scritte.forEach((t, j) => vedi(t, k === j));
      },
      ferma() {}
    };
  }
};

const ASSOCIATIVA_MOLT = {
  passi: [
    "Proprietà associativa. 3 × 2 × 5: posso moltiplicare prima due numeri vicini. 2 × 5 fa 10: in ogni scatola ci sono 2 righe da 5.",
    "Le scatole sono 3, e in ognuna ce ne sono 10: 3 × 10 fa 30. Il risultato non cambia, ma il calcolo è più facile."
  ],
  crea(svg) {
    fondo(svg);
    const scatole = [70, 300, 530];
    scatole.forEach(x => svg.append(s("rect", { x, y: 110, width: 200, height: 120, rx: 16, fill: "#fff", stroke: "#9AA8B4", "stroke-width": 3, "stroke-dasharray": "10 7" })));
    scatole.forEach(x => {
      for (let i = 0; i < 10; i++) {
        const p = pallino(ROSSO, 14);
        piazza(p, [x + 32 + (i % 5) * 34, 145 + Math.floor(i / 5) * 50]);
        svg.append(p);
      }
    });
    const sotto = [0, 1].map(k => scatole.map(x => nascosto(etichetta(x + 100, 270, k === 0 ? "2 × 5 = 10" : "10", k === 0 ? 24 : 30))));
    const scritte = ["3 × (2 × 5)", "3 × 10 = 30"].map(t => nascosto(etichetta(400, 360, t, 42)));
    svg.append(...sotto.flat(), ...scritte);
    return {
      vai(k) {
        sotto.forEach((riga, j) => riga.forEach(t => vedi(t, k === j)));
        scritte.forEach((t, j) => vedi(t, k === j));
      },
      ferma() {}
    };
  }
};

const DISSOCIATIVA_MOLT = {
  passi: [
    "Proprietà dissociativa della moltiplicazione. 7 × 4: spezzo il 4 in 2 × 2. Prima faccio 7 × 2, che fa 14.",
    "Poi raddoppio: 14 × 2 fa 28. Per moltiplicare per 4 basta fare il doppio del doppio."
  ],
  crea(svg) {
    fondo(svg);
    // due scatole uguali con 14 pallini (2 righe da 7): la seconda arriva al secondo passo
    const scatola = x => {
      const g = s("g", { class: "sp-sfuma" }, s("rect", { x, y: 110, width: 300, height: 120, rx: 16, fill: "#fff", stroke: "#9AA8B4", "stroke-width": 3, "stroke-dasharray": "10 7" }));
      for (let i = 0; i < 14; i++) {
        const p = pallino(ROSSO, 15);
        piazza(p, [x + 42 + (i % 7) * 36, 145 + Math.floor(i / 7) * 50]);
        g.append(p);
      }
      return g;
    };
    const prima = scatola(70), seconda = scatola(430);
    const sotto = [nascosto(etichetta(220, 270, "7 × 2 = 14", 28)), nascosto(etichetta(580, 270, "14", 28))];
    const scritte = ["7 × 4 = 7 × 2 × 2", "14 × 2 = 28"].map(t => nascosto(etichetta(400, 370, t, 42)));
    svg.append(prima, seconda, ...sotto, ...scritte);
    return {
      vai(k) {
        vedi(seconda, k >= 1);
        vedi(sotto[0], true);
        vedi(sotto[1], k >= 1);
        scritte.forEach((t, j) => vedi(t, k === j));
      },
      ferma() {}
    };
  }
};

const DISTRIBUTIVA = {
  passi: [
    "Proprietà distributiva. 6 × 12 è difficile: sono 6 righe da 12 pallini.",
    "Spezzo il 12 in 10 + 2: diventano due schieramenti, 6 × 10 e 6 × 2.",
    "6 × 10 fa 60 e 6 × 2 fa 12. Poi sommo i due pezzi: 60 + 12 fa 72. Quindi 6 × 12 = 72.",
    "Si può spezzare anche con il meno. 6 × 9 è come 6 × 10, meno 6 × 1: 60 − 6 fa 54. Per moltiplicare per 9: moltiplica per 10 e togli una volta il numero."
  ],
  crea(svg) {
    fondo(svg);
    const P = 32;
    const tutti = pallini(72, ROSSO, 11);
    const posto = (i, spezzato) => {
      const c = i % 12, r = Math.floor(i / 12);
      return [(spezzato ? 175 : 224) + c * P + (spezzato && c >= 10 ? 70 : 0), 70 + r * P];
    };
    const sinistra = nascosto(etichetta(175 + 4.5 * P, 290, "6 × 10", 30)), destra = nascosto(etichetta(175 + 10.5 * P + 70, 290, "6 × 2", 30));
    const risultati = [nascosto(etichetta(175 + 4.5 * P, 330, "= 60", 30)), nascosto(etichetta(175 + 10.5 * P + 70, 330, "= 12", 30))];
    const scritte = ["6 × 12 = ?", "6 × 12 = 6 × 10 + 6 × 2", "60 + 12 = 72"].map(t => nascosto(etichetta(400, 405, t, 38)));
    const meno = ["6 × 9", "6 × 10 − 6 × 1", "60 − 6 = 54"].map((t, j) => nascosto(etichetta(400, 120 + j * 100, t, 44)));
    const disegno = s("g", { class: "sp-sfuma" }, ...tutti, sinistra, destra, ...risultati);
    svg.append(disegno, ...scritte, ...meno);
    tutti.forEach((p, i) => piazza(p, posto(i, false)));
    return {
      vai(k) {
        vedi(disegno, k <= 2);
        meno.forEach(t => vedi(t, k === 3));
        tutti.forEach((p, i) => {
          piazza(p, posto(i, k >= 1));
          p.firstChild.setAttribute("fill", k >= 1 && i % 12 >= 10 ? BLU : ROSSO);
        });
        vedi(sinistra, k >= 1);
        vedi(destra, k >= 1);
        risultati.forEach(t => vedi(t, k === 2));
        scritte.forEach((t, j) => vedi(t, k === j));
      },
      ferma() {}
    };
  }
};

/* ---------- il valore posizionale: unità, decine, centinaia ---------- */
// Dieci cubetti diventano una barretta, dieci barrette un quadrato; poi un numero in colonna, cifra per cifra.
const GIALLO = "#F7C900", BRUNO = "#8A6D00";
const mettiA = (g, x, y) => { g.style.transform = "translate(" + x + "px," + y + "px)"; };
const cubo = l => s("rect", { width: l, height: l, rx: 2, fill: GIALLO, stroke: BRUNO, "stroke-width": 1.5 });
function barra(l, verticale) {
  const g = s("g", {}, s("rect", { width: verticale ? l : l * 10, height: verticale ? l * 10 : l, rx: 3, fill: GIALLO, stroke: BRUNO, "stroke-width": 1.5 }));
  for (let j = 1; j < 10; j++) {
    g.append(verticale ? s("line", { x1: 1, x2: l - 1, y1: j * l, y2: j * l, stroke: BRUNO, "stroke-width": 1 })
      : s("line", { x1: j * l, x2: j * l, y1: 1, y2: l - 1, stroke: BRUNO, "stroke-width": 1 }));
  }
  return g;
}
function quadrato(l) {
  const g = s("g", {}, s("rect", { width: l * 10, height: l * 10, rx: 3, fill: GIALLO, stroke: BRUNO, "stroke-width": 2 }));
  for (let j = 1; j < 10; j++) {
    g.append(s("line", { x1: j * l, x2: j * l, y1: 0, y2: l * 10, stroke: BRUNO, "stroke-width": 1 }),
      s("line", { x1: 0, x2: l * 10, y1: j * l, y2: j * l, stroke: BRUNO, "stroke-width": 1 }));
  }
  return g;
}

const VALORE = {
  passi: [
    "Un cubetto è un'unità. Mettiamone dieci in fila: 1, 2, 3… fino a 10.",
    "Dieci unità si attaccano e diventano una barretta: 10 unità fanno 1 decina.",
    "Ora mettiamo insieme dieci barrette, cioè dieci decine…",
    "…e diventano un quadrato: 10 decine fanno 1 centinaio, cioè 100 unità.",
    "Ecco un numero: 2 centinaia, 4 decine e 3 unità. Si scrive 243: a sinistra le centinaia, poi le decine, poi le unità.",
    "La stessa cifra vale di più se sta più a sinistra: in 243 il 2 vale 200, il 4 vale 40 e il 3 vale 3."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const L = 22, X = 290;
    const cubi = Array.from({ length: 10 }, (_, i) => { const g = s("g", { class: "sp-blocco" }, cubo(L)); mettiA(g, X + i * L, 214); return g; });
    const barre = Array.from({ length: 10 }, (_, j) => {
      const g = s("g", { class: "sp-blocco" }, barra(L));
      mettiA(g, j === 0 ? X : X + 420, j === 0 ? 214 : 104 + j * L);
      vedi(g, false);
      return g;
    });
    const grande = s("g", { class: "sp-blocco" }, quadrato(L));
    mettiA(grande, X, 104);
    vedi(grande, false);
    const scritte = ["10 unità", "10 unità = 1 decina", "10 decine", "10 decine = 1 centinaio = 100 unità"].map(t => nascosto(etichetta(400, 405, t, 30)));
    // il numero 243, in colonna
    const colonne = s("g", { class: "sp-sfuma" });
    [[50, 290, "h"], [355, 200, "da"], [570, 180, "u"]].forEach(([x, w, t]) => colonne.append(
      s("rect", { x, y: 45, width: w, height: 225, rx: 14, fill: "#FFF1A8" }),
      scritta(x + w / 2, 34, t, { "font-size": 26, "font-weight": 800, fill: "#5B6670" })));
    [70, 200].forEach(x => { const q = quadrato(12); q.setAttribute("transform", "translate(" + x + ",95)"); colonne.append(q); });
    for (let j = 0; j < 4; j++) { const b = barra(12, true); b.setAttribute("transform", "translate(" + (395 + j * 32) + ",95)"); colonne.append(b); }
    for (let j = 0; j < 3; j++) { const c = cubo(20); c.setAttribute("x", 597 + j * 44); c.setAttribute("y", 150); colonne.append(c); }
    [[195, "2"], [455, "4"], [660, "3"]].forEach(([x, t]) => colonne.append(cifraCol(x, 330, t)));
    const valori = s("g", { class: "sp-sfuma" }, [[195, "200"], [455, "40"], [660, "3"]].map(([x, t]) => etichetta(x, 375, "= " + t, 26)),
      etichetta(400, 432, "243 = 200 + 40 + 3", 30));
    vedi(colonne, false);
    vedi(valori, false);
    svg.append(...cubi, ...barre, grande, ...scritte, colonne, valori);
    return {
      vai(k) {
        cubi.forEach(g => vedi(g, k === 0));
        // la prima barretta nasce dove c'erano i cubetti; le altre arrivano da destra e si mettono sotto
        barre.forEach((g, j) => {
          vedi(g, (k === 1 && j === 0) || k === 2);
          if (k <= 1) mettiA(g, j === 0 ? X : X + 420, j === 0 ? 214 : 104 + j * L);
          else mettiA(g, X, 104 + j * L);
        });
        vedi(grande, k === 3);
        scritte.forEach((t, i) => vedi(t, i === k));
        vedi(colonne, k >= 4);
        vedi(valori, k === 5);
      },
      ferma() {}
    };
  }
};

/* ---------- le frazioni: parti uguali di un intero ---------- */
function spicchio(cx, cy, r, da, a) {
  const p = t => (cx + r * Math.cos(t)).toFixed(1) + "," + (cy + r * Math.sin(t)).toFixed(1);
  return "M" + cx + "," + cy + " L" + p(da) + " A" + r + "," + r + " 0 0 1 " + p(a) + " Z";
}
const PIZZA = "#F4C27A", CROSTA = "#C9822B", POMODORO = "#E0532B";
const FRAZIONI = {
  passi: [
    "Questa è una pizza intera: è l'intero.",
    "La tagliamo in 4 parti uguali: ogni parte è un quarto. Si scrive 1/4.",
    "Attenzione: le parti devono essere uguali! Questa pizza è tagliata in 4 pezzi, ma non sono uguali: non sono quarti.",
    "Prendiamo 3 parti uguali: abbiamo preso tre quarti. Si scrive 3/4.",
    "Sotto la linea c'è il denominatore: in quante parti uguali dividiamo l'intero. Sopra c'è il numeratore: quante parti prendiamo."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const cx = 250, cy = 225, r = 150;
    svg.append(s("circle", { cx, cy, r, fill: PIZZA, stroke: CROSTA, "stroke-width": 12 }));
    const fette = [0, 1, 2, 3].map(k => s("path", { d: spicchio(cx, cy, r - 6, -Math.PI / 2 + k * Math.PI / 2, k * Math.PI / 2), fill: POMODORO, class: "sp-sfuma" }));
    const tagli = nascosto(s("g", {}, s("line", { x1: cx, x2: cx, y1: cy - r, y2: cy + r, stroke: "#7A3E0C", "stroke-width": 5 }),
      s("line", { x1: cx - r, x2: cx + r, y1: cy, y2: cy, stroke: "#7A3E0C", "stroke-width": 5 })));
    // la pizza tagliata male: 4 pezzi, ma di grandezza diversa
    const storta = nascosto(s("g", {}, s("circle", { cx: 600, cy: 230, r: 105, fill: PIZZA, stroke: CROSTA, "stroke-width": 10 }),
      s("line", { x1: 560, x2: 560, y1: 132, y2: 328, stroke: "#7A3E0C", "stroke-width": 5 }),
      s("line", { x1: 497, x2: 703, y1: 265, y2: 265, stroke: "#7A3E0C", "stroke-width": 5 }),
      scritta(705, 120, "✘", { "font-size": 64, "font-weight": 800, fill: "#C0282B" })));
    const sopra = scritta(630, 200, "1", { "font-size": 76, "font-weight": 800, fill: "#1D2329" });
    const sotto = scritta(630, 300, "4", { "font-size": 76, "font-weight": 800, fill: "#1D2329" });
    const frazione = nascosto(s("g", {}, sopra, s("line", { x1: 585, x2: 675, y1: 225, y2: 225, stroke: "#1D2329", "stroke-width": 6 }), sotto));
    const nomi = nascosto(s("g", {}, etichetta(630, 110, "numeratore:", 22), etichetta(630, 138, "quante parti prendo", 19),
      etichetta(630, 352, "denominatore:", 22), etichetta(630, 380, "in quante parti uguali", 19)));
    fette.forEach(f => vedi(f, false));
    svg.append(...fette, tagli, storta, frazione, nomi);
    return {
      vai(k) {
        vedi(tagli, k >= 1);
        fette.forEach((f, i) => vedi(f, (k === 1 && i === 0) || (k >= 3 && i < 3)));
        vedi(storta, k === 2);
        vedi(frazione, k === 1 || k >= 3);
        sopra.textContent = k >= 3 ? "3" : "1";
        vedi(nomi, k === 4);
      },
      ferma() {}
    };
  }
};

/* ---------- pari e dispari: in coppia, a due a due ---------- */
const COLORI_OMINI = ["#2F6FD6", "#E0332B", "#2E9E5B", "#F2A300", "#8E44AD", "#16A3B8", "#E4609B"];
function omino(colore) {
  return s("g", { class: "sp-blocco" }, s("circle", { cx: 0, cy: -46, r: 20, fill: "#F5C9A5", stroke: "#8A5A3C", "stroke-width": 2 }),
    s("rect", { x: -22, y: -24, width: 44, height: 66, rx: 16, fill: colore }));
}
const PARI = {
  passi: [
    "Ecco 6 bambini. Facciamo le coppie: si danno la mano a due a due.",
    "Tutti hanno un compagno, nessuno resta solo: 6 è un numero pari.",
    "Ora i bambini sono 7. Facciamo di nuovo le coppie…",
    "…e uno resta senza compagno: 7 è un numero dispari.",
    "I numeri pari finiscono con 0, 2, 4, 6, 8. I numeri dispari finiscono con 1, 3, 5, 7, 9."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const bimbi = COLORI_OMINI.map(omino);
    const fila = (i, n) => [400 + (i - (n - 1) / 2) * 92, 250];
    bimbi.forEach((b, i) => { mettiA(b, ...fila(Math.min(i, 5), 6)); vedi(b, i < 6); });
    const coppia = (i, n) => {
      const quante = Math.ceil(n / 2), p = Math.floor(i / 2);
      return [400 + (p - (quante - 1) / 2) * 180 + (i % 2 ? 32 : -32), 250];
    };
    const mani = [0, 1, 2].map(() => nascosto(s("line", { x1: -14, x2: 14, y1: 0, y2: 0, stroke: "#8A5A3C", "stroke-width": 8, "stroke-linecap": "round" })));
    const solo = nascosto(s("circle", { r: 70, fill: "none", stroke: "#C0282B", "stroke-width": 5, "stroke-dasharray": "10 8" }));
    const dice = [nascosto(etichetta(400, 395, "6 → tutti in coppia: PARI", 30)), nascosto(etichetta(400, 395, "7 → uno resta solo: DISPARI", 30))];
    const tabella = nascosto(s("g", {},
      etichetta(400, 150, "pari:  0   2   4   6   8", 44), etichetta(400, 290, "dispari:  1   3   5   7   9", 44)));
    tabella.firstChild.setAttribute("fill", "#2F6FD6");
    tabella.lastChild.setAttribute("fill", "#C0282B");
    svg.append(...mani, solo, ...bimbi, ...dice, tabella);
    return {
      vai(k) {
        const n = k <= 1 ? 6 : 7;
        const inCoppia = k === 1 || k === 3;
        bimbi.forEach((b, i) => {
          vedi(b, i < n && k < 4);
          const [x, y] = inCoppia ? coppia(i, n) : fila(Math.min(i, n - 1), n);
          mettiA(b, x, y);
        });
        mani.forEach((m, p) => {
          const [x] = coppia(p * 2, n);
          m.setAttribute("transform", "translate(" + (x + 32) + ",262)");
          vedi(m, inCoppia && k < 4);
        });
        const [sx] = coppia(6, 7);
        solo.setAttribute("cx", sx);
        solo.setAttribute("cy", 240);
        vedi(solo, k === 3);
        vedi(dice[0], k === 1);
        vedi(dice[1], k === 3);
        vedi(tabella, k === 4);
      },
      ferma() {}
    };
  }
};

/* ---------- la retta dei numeri ---------- */
const RETTA = {
  passi: [
    "Sulla retta i numeri stanno in fila, in ordine, tutti alla stessa distanza.",
    "Qui ogni tacca vale 10: da una tacca alla successiva si fa un salto di 10.",
    "Per trovare 70 partiamo da 0 e facciamo 7 salti da 10: 10, 20, 30, 40, 50, 60, 70.",
    "Più si va a destra, più il numero è grande: 70 sta a destra di 40, quindi 70 è più grande di 40."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }),
      s("line", { x1: 40, x2: 760, y1: 260, y2: 260, stroke: "#1D2329", "stroke-width": 5 }),
      s("path", { d: "M760,248 L784,260 L760,272 Z", fill: "#1D2329" }));
    const X = k => 70 + k * 66;
    const numeri = [];
    for (let k = 0; k <= 10; k++) {
      const t = scritta(X(k), 305, String(k), { "font-size": 26, "font-weight": 800, fill: "#1D2329" });
      numeri.push(t);
      svg.append(s("line", { x1: X(k), x2: X(k), y1: 244, y2: 276, stroke: "#1D2329", "stroke-width": 4 }), t);
    }
    const salti = Array.from({ length: 7 }, (_, k) => {
      const a = nascosto(s("path", { d: "M" + X(k) + ",244 Q" + (X(k) + 33) + ",180 " + X(k + 1) + ",244", fill: "none", stroke: "#E0332B", "stroke-width": 4 }));
      a.style.transitionDelay = (k * 0.35) + "s";
      svg.append(a, nascosto(scritta(X(k) + 33, 196, "+10", { "font-size": 18, "font-weight": 800, fill: "#C0282B" })));
      return a;
    });
    const piu = Array.from(svg.querySelectorAll("text")).filter(t => t.textContent === "+10");
    const punto = (k, colore) => nascosto(s("circle", { cx: X(k), cy: 260, r: 13, fill: colore, stroke: "#fff", "stroke-width": 3 }));
    const settanta = punto(7, "#E0332B"), quaranta = punto(4, "#2F6FD6");
    const confronto = nascosto(etichetta(400, 400, "40 < 70", 40));
    svg.append(settanta, quaranta, confronto);
    return {
      vai(k) {
        numeri.forEach((t, i) => { t.textContent = String(k === 0 ? i : i * 10); });
        salti.forEach((a, i) => { vedi(a, k === 2); vedi(piu[i], k === 2); });
        vedi(settanta, k >= 2);
        vedi(quaranta, k === 3);
        vedi(confronto, k === 3);
      },
      ferma() {}
    };
  }
};

/* ---------- geometria: linee, angoli, simmetria, perimetro ---------- */
const INCHIOSTRO = "#1D2329";
const riga = (x1, y1, x2, y2, extra) => s("line", Object.assign({ x1, y1, x2, y2, stroke: INCHIOSTRO, "stroke-width": 6, "stroke-linecap": "round" }, extra || {}));
const puntini = (x1, y1, x2, y2) => riga(x1, y1, x2, y2, { "stroke-dasharray": "1 14" });
const punto = (x, y) => s("circle", { cx: x, cy: y, r: 9, fill: "#E0332B" });
// una retta che continua da tutte e due le parti
const rettaIntera = (x1, y1, x2, y2) => {
  const p = t => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
  return s("g", {}, puntini(...p(0), ...p(0.15)), riga(...p(0.15), ...p(0.85)), puntini(...p(0.85), ...p(1)));
};

const LINEE_RETTE = {
  passi: [
    "Il segmento ha un inizio e una fine, i due puntini rossi: si può misurare con il righello.",
    "La semiretta ha un inizio, l'origine, ma non ha fine: continua per sempre da una parte. I puntini neri vogliono dire «continua».",
    "La retta non ha né inizio né fine: continua per sempre, da tutte e due le parti.",
    "Due rette che non si incontrano mai sono parallele, come i binari del treno.",
    "Due rette che si incontrano sono incidenti. Se si incontrano formando quattro angoli retti sono perpendicolari, come le righe del quaderno a quadretti."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const pieno = riga(160, 200, 640, 200);
    const sx = nascosto(puntini(40, 200, 160, 200)), dx = nascosto(puntini(640, 200, 760, 200));
    const pA = nascosto(punto(160, 200)), pB = nascosto(punto(640, 200));
    const nomi = ["segmento", "semiretta", "retta"].map(t => nascosto(etichetta(400, 300, t, 34)));
    const una = s("g", { class: "sp-sfuma" }, pieno, sx, dx, pA, pB, ...nomi);
    const parallele = nascosto(s("g", {}, rettaIntera(40, 150, 760, 150), rettaIntera(40, 290, 760, 290), etichetta(400, 380, "rette parallele", 32)));
    const incrocio = nascosto(s("g", {}, rettaIntera(50, 330, 370, 110), rettaIntera(50, 120, 370, 320), etichetta(210, 410, "incidenti", 30),
      rettaIntera(430, 220, 770, 220), rettaIntera(600, 50, 600, 390),
      s("path", { d: "M600,190 L630,190 L630,220", stroke: "#E0332B", "stroke-width": 4, fill: "none" }), etichetta(600, 432, "perpendicolari", 30)));
    svg.append(una, parallele, incrocio);
    return {
      vai(k) {
        vedi(una, k <= 2);
        vedi(pA, k <= 1);
        vedi(pB, k === 0);
        vedi(sx, k === 2);
        vedi(dx, k === 1 || k === 2);
        nomi.forEach((n, i) => vedi(n, i === k));
        vedi(parallele, k === 3);
        vedi(incrocio, k === 4);
      },
      ferma() {}
    };
  }
};

const ANGOLI = {
  passi: [
    "Un angolo è l'apertura tra due semirette che partono dallo stesso punto: il vertice.",
    "Pieghiamo un foglio due volte: il suo angolo è l'angolo retto. È il nostro angolo campione.",
    "Un angolo più chiuso dell'angolo retto si chiama acuto.",
    "Un angolo più aperto dell'angolo retto si chiama ottuso.",
    "Se i due lati sono uno il proseguimento dell'altro, l'angolo è piatto: è come due angoli retti."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const V = [400, 340], GRADI = [55, 90, 40, 130, 180];
    const arco = s("path", { fill: "#FFD23F", stroke: "#E0332B", "stroke-width": 3 });
    const campione = nascosto(s("rect", { x: V[0], y: V[1] - 130, width: 130, height: 130, fill: "#2F6FD6", "fill-opacity": 0.25, stroke: "#2F6FD6", "stroke-width": 3 }));
    const lato = s("g", { class: "sp-blocco" }, riga(V[0], V[1], V[0] + 300, V[1]));
    lato.style.transformOrigin = V[0] + "px " + V[1] + "px";
    lato.style.transformBox = "view-box";
    const nomi = ["vertice", "angolo retto", "acuto", "ottuso", "piatto"].map((t, i) => nascosto(etichetta(i === 0 ? V[0] : 400, i === 0 ? V[1] + 50 : 70, t, 34)));
    svg.append(campione, arco, riga(V[0], V[1], V[0] + 300, V[1]), lato, punto(...V), ...nomi);
    return {
      vai(k) {
        const g = GRADI[k], r = 70, rad = g * Math.PI / 180;
        lato.style.transform = "rotate(" + (-g) + "deg)";
        arco.setAttribute("d", "M" + V[0] + "," + V[1] + " L" + (V[0] + r) + "," + V[1] + " A" + r + "," + r + " 0 0 0 " +
          (V[0] + r * Math.cos(rad)).toFixed(1) + "," + (V[1] - r * Math.sin(rad)).toFixed(1) + " Z");
        vedi(campione, k >= 1);
        nomi.forEach((n, i) => vedi(n, i === k));
      },
      ferma() {}
    };
  }
};

const SIMMETRIA = {
  passi: [
    "Questa farfalla ha un asse di simmetria: una linea che la divide in due parti uguali.",
    "Se la pieghiamo lungo l'asse, le due ali combaciano perfettamente.",
    "Ogni punto ha il suo gemello dall'altra parte, alla stessa distanza dall'asse.",
    "Sul quaderno a quadretti si contano i quadretti dall'asse, e si colora alla stessa distanza dall'altra parte."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const ala = () => s("g", {}, s("path", { d: "M400,215 C470,50 650,60 630,185 C620,240 520,236 400,232 Z", fill: "#F2A300", stroke: INCHIOSTRO, "stroke-width": 4 }),
      s("path", { d: "M400,245 C520,245 610,300 570,370 C530,415 445,340 400,268 Z", fill: "#E0532B", stroke: INCHIOSTRO, "stroke-width": 4 }),
      s("circle", { cx: 560, cy: 150, r: 22, fill: "#2F6FD6" }));
    const destra = ala(), sinistra = ala();
    sinistra.classList.add("sp-blocco");
    sinistra.style.transform = "matrix(-1,0,0,1,800,0)";
    const corpo = s("g", {}, s("ellipse", { cx: 400, cy: 250, rx: 11, ry: 105, fill: INCHIOSTRO }),
      s("path", { d: "M396,152 C380,110 360,95 345,90 M404,152 C420,110 440,95 455,90", stroke: INCHIOSTRO, "stroke-width": 4, fill: "none" }));
    const farfalla = s("g", { class: "sp-sfuma" }, destra, sinistra, corpo);
    const asse = s("line", { x1: 400, y1: 30, x2: 400, y2: 430, stroke: "#C0282B", "stroke-width": 4, "stroke-dasharray": "14 10" });
    const gemelli = nascosto(s("g", {}, punto(560, 150), punto(240, 150),
      riga(400, 150, 548, 150, { "stroke-width": 3, "stroke-dasharray": "6 6" }), riga(252, 150, 400, 150, { "stroke-width": 3, "stroke-dasharray": "6 6" }),
      etichetta(475, 135, "uguale", 20), etichetta(325, 135, "uguale", 20)));
    // il quaderno: 5 colonne per parte, la figura a sinistra e la sua gemella a destra
    const Q = 36, X0 = 400 - 5 * Q, Y0 = 110;
    const quaderno = nascosto(s("g", {}));
    for (let i = 0; i <= 10; i++) quaderno.append(s("line", { x1: X0 + i * Q, x2: X0 + i * Q, y1: Y0, y2: Y0 + 6 * Q, stroke: "#B9D3F0", "stroke-width": 1.5 }));
    for (let j = 0; j <= 6; j++) quaderno.append(s("line", { x1: X0, x2: X0 + 10 * Q, y1: Y0 + j * Q, y2: Y0 + j * Q, stroke: "#B9D3F0", "stroke-width": 1.5 }));
    const forma = [[1, 4], [2, 3], [2, 4], [3, 2], [3, 3], [3, 4], [4, 4]];
    forma.forEach(([r, c]) => quaderno.append(s("rect", { x: X0 + c * Q, y: Y0 + r * Q, width: Q, height: Q, fill: "#2F6FD6" }),
      s("rect", { x: X0 + (9 - c) * Q, y: Y0 + r * Q, width: Q, height: Q, fill: "#F2A300" })));
    svg.append(farfalla, quaderno, gemelli, asse);
    return {
      vai(k) {
        vedi(farfalla, k <= 2);
        sinistra.style.transform = k === 1 ? "matrix(1,0,0,1,0,0)" : "matrix(-1,0,0,1,800,0)";
        vedi(gemelli, k === 2);
        vedi(quaderno, k === 3);
      },
      ferma() {}
    };
  }
};

const PERIMETRO = {
  passi: [
    "Il perimetro è la lunghezza del contorno di una figura: il giro tutto intorno.",
    "Una formica cammina sul contorno del rettangolo e conta i lati dei quadretti: 5 in alto, poi 3 a destra…",
    "…poi 5 in basso e 3 a sinistra. È tornata al punto di partenza.",
    "In tutto: 5 + 3 + 5 + 3 = 16. Il perimetro è 16 lati di quadretto.",
    "I quadretti dentro sono un'altra cosa: sono 15, e misurano la superficie."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const u = 50, X = 275, Y = 110;
    for (let i = 0; i <= 16; i++) svg.append(s("line", { x1: i * u, x2: i * u, y1: 0, y2: 450, stroke: "#D5E4F5", "stroke-width": 1.5 }));
    for (let j = 0; j <= 9; j++) svg.append(s("line", { x1: 0, x2: 800, y1: 10 + j * u, y2: 10 + j * u, stroke: "#D5E4F5", "stroke-width": 1.5 }));
    const dentro = nascosto(s("g", {}));
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) dentro.append(s("rect", { x: X + c * u + 4, y: Y + r * u + 4, width: u - 8, height: u - 8, rx: 6, fill: "#FFD23F" }));
    svg.append(dentro, s("rect", { x: X, y: Y, width: 5 * u, height: 3 * u, fill: "none", stroke: "#E0332B", "stroke-width": 6, "stroke-linejoin": "round" }));
    // i numeri del giro, uno per lato di quadretto, che compaiono uno dopo l'altro
    const giro = [];
    const n = (x, y) => { const t = nascosto(scritta(x, y + 8, String(giro.length + 1), { "font-size": 22, "font-weight": 800, fill: "#1E6B52" })); giro.push(t); svg.append(t); };
    for (let i = 0; i < 5; i++) n(X + i * u + u / 2, Y - 20);
    for (let j = 0; j < 3; j++) n(X + 5 * u + 22, Y + j * u + u / 2);
    for (let i = 4; i >= 0; i--) n(X + i * u + u / 2, Y + 3 * u + 22);
    for (let j = 2; j >= 0; j--) n(X - 22, Y + j * u + u / 2);
    const formica = s("text", { x: 0, y: 0, "font-size": 34, "text-anchor": "middle", class: "sp-blocco" }, "🐜");
    const conto = nascosto(etichetta(400, 420, "5 + 3 + 5 + 3 = 16", 34));
    const superficie = nascosto(etichetta(400, 420, "15 quadretti dentro: la superficie", 30));
    svg.append(formica, conto, superficie);
    const angoli = [[X, Y], [X + 5 * u, Y], [X + 5 * u, Y + 3 * u], [X, Y + 3 * u]];
    const verso = ([x, y]) => ({ transform: "translate(" + x + "px," + (y + 12) + "px)" });
    formica.classList.remove("sp-blocco");
    formica.style.transform = verso(angoli[0]).transform;
    return {
      vai(k) {
        giro.forEach((t, i) => {
          t.style.transitionDelay = k === 1 ? (i * 0.25) + "s" : k === 2 ? ((i - 8) * 0.25) + "s" : "0s";
          vedi(t, (k === 1 && i < 8) || k >= 2);
        });
        // la formica gira lungo il contorno, lato per lato (mai in diagonale)
        const tappe = k === 1 ? [0, 1, 2] : k === 2 ? [2, 3, 0] : [0];
        formica.style.transform = verso(angoli[tappe[tappe.length - 1]]).transform;
        if (tappe.length > 1 && formica.animate && !movimentoRidotto()) {
          formica.animate(tappe.map(i => verso(angoli[i])), { duration: 2000, easing: "linear" });
        }
        vedi(conto, k === 3);
        vedi(dentro, k === 4);
        vedi(superficie, k === 4);
      },
      ferma() {}
    };
  }
};

/* ---------- il modello a barre ---------- */
const BARRE = {
  passi: [
    "Luca ha 15 figurine. Disegniamo le sue figurine come una barra lunga: è il tutto.",
    "Luca ne regala 6 a Sara: sono un pezzo della barra.",
    "Il pezzo che resta è quello che cerchiamo: ci mettiamo il punto di domanda.",
    "Si vede subito: il tutto meno un pezzo. 15 − 6 = 9. A Luca restano 9 figurine.",
    "Con le barre il problema si disegna prima di fare il conto: si vede se serve +, −, × oppure :."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const X = 100, L = 600, Y = 200, w6 = L * 6 / 15;
    const tutto = s("rect", { x: X, y: Y, width: L, height: 70, rx: 8, fill: "#9CC3F5", stroke: INCHIOSTRO, "stroke-width": 4 });
    const regalate = nascosto(s("g", {}, s("rect", { x: X, y: Y, width: w6, height: 70, rx: 8, fill: "#FFE08A", stroke: INCHIOSTRO, "stroke-width": 4 }),
      scritta(X + w6 / 2, Y + 47, "6", { "font-size": 34, "font-weight": 800, fill: INCHIOSTRO }), etichetta(X + w6 / 2, Y + 110, "a Sara", 24)));
    const resto = nascosto(s("g", {}, scritta(X + w6 + (L - w6) / 2, Y + 47, "?", { "font-size": 38, "font-weight": 800, fill: "#C0282B" }),
      etichetta(X + w6 + (L - w6) / 2, Y + 110, "restano", 24)));
    const quindici = s("g", {}, s("path", { d: "M" + X + "," + (Y - 16) + " L" + X + "," + (Y - 30) + " L" + (X + L) + "," + (Y - 30) + " L" + (X + L) + "," + (Y - 16),
      fill: "none", stroke: INCHIOSTRO, "stroke-width": 4 }), etichetta(X + L / 2, Y - 44, "15 figurine", 30));
    const conto = nascosto(etichetta(400, 400, "15 − 6 = 9", 40));
    const nove = nascosto(scritta(X + w6 + (L - w6) / 2, Y + 47, "9", { "font-size": 38, "font-weight": 800, fill: "#1E6B52" }));
    svg.append(tutto, quindici, regalate, resto, nove, conto);
    return {
      vai(k) {
        vedi(regalate, k >= 1);
        vedi(resto, k === 2);
        vedi(nove, k >= 3);
        vedi(conto, k >= 3);
      },
      ferma() {}
    };
  }
};

/* ---------- le emozioni ---------- */
const immagine = (id, x, y, l) => s("image", { href: picto(id), x, y, width: l, height: l });
const EMOZIONI = {
  passi: [
    "Le emozioni sono quello che sentiamo dentro: gioia, tristezza, paura, rabbia, sorpresa, disgusto. Tutte le emozioni sono normali, anche quelle che non ci piacciono.",
    "La rabbia sale come in un termometro: verde, poi giallo, poi rosso. Prima di arrivare al rosso ci si può fermare.",
    "Il respiro del palloncino: si prende l'aria piano, contando fino a 4, e la si lascia uscire piano, contando fino a 4. Il palloncino si gonfia e si sgonfia, e la rabbia scende.",
    "Le emozioni si possono dire con le parole: «Io sento… quando…». Così gli altri capiscono che cosa ci succede.",
    "Se un'emozione è troppo grande, si chiede aiuto a un adulto di cui ci fidiamo: la maestra, la mamma, il papà, i nonni."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const facce = [[35547, "gioia"], [35545, "tristezza"], [35535, "paura"], [35539, "rabbia"], [35529, "sorpresa"], [30964, "disgusto"]];
    const tutte = nascosto(s("g", {}, facce.map(([id, nome], i) => s("g", {}, immagine(id, 30 + i * 125, 120, 110), etichetta(85 + i * 125, 270, nome, 22)))));
    // il termometro della rabbia
    const livello = s("rect", { x: 370, y: 380, width: 60, height: 0, rx: 12, fill: "#2E9E5B", class: "sp-blocco" });
    const termometro = nascosto(s("g", {}, s("rect", { x: 362, y: 60, width: 76, height: 330, rx: 38, fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 5 }), livello,
      etichetta(520, 340, "verde: calmo", 22), etichetta(520, 230, "giallo: mi sto arrabbiando", 22), etichetta(520, 120, "rosso: fermati!", 22), immagine(35539, 160, 150, 140)));
    const palloncino = s("circle", { cx: 400, cy: 210, r: 60, fill: "#E0332B" });
    const respiro = nascosto(s("g", {}, palloncino, s("path", { d: "M400,270 C390,320 410,350 400,400", stroke: INCHIOSTRO, "stroke-width": 3, fill: "none" })));
    const conta = scritta(400, 430, "", { "font-size": 30, "font-weight": 800, fill: "#1E6B52" });
    respiro.append(conta);
    const nuvola = nascosto(s("g", {}, immagine(35545, 90, 150, 150), s("path", { d: "M280,120 h420 a20,20 0 0 1 20,20 v120 a20,20 0 0 1 -20,20 h-360 l-40,40 l0,-40 h-20 a20,20 0 0 1 -20,-20 v-120 a20,20 0 0 1 20,-20 Z", fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 4 }),
      etichetta(490, 190, "Io sento tristezza", 30), etichetta(490, 240, "quando nessuno gioca con me.", 26)));
    const aiuto = nascosto(s("g", {}, immagine(2456, 150, 110, 200), immagine(6023, 450, 110, 200)));
    svg.append(tutte, termometro, respiro, nuvola, aiuto);
    let ferma = () => {};
    return {
      vai(k) {
        ferma();
        vedi(tutte, k === 0);
        vedi(termometro, k === 1);
        livello.style.transition = "height 3s, y 3s, fill 3s";
        // altezza e colore come proprietà di stile, così il termometro sale piano
        livello.style.height = (k === 1 ? 250 : 0) + "px";
        livello.style.y = (k === 1 ? 130 : 380) + "px";
        livello.style.fill = k === 1 ? "#E0332B" : "#2E9E5B";
        vedi(respiro, k === 2);
        vedi(nuvola, k === 3);
        vedi(aiuto, k === 4);
        if (k === 2) {
          // 4 secondi per gonfiare, 4 per sgonfiare
          ferma = ciclo(t => {
            const fase = (t / 1000) % 8, dentro = fase < 4;
            const q = dentro ? fase / 4 : 1 - (fase - 4) / 4;
            palloncino.setAttribute("r", (50 + q * 80).toFixed(1));
            conta.textContent = (dentro ? "dentro " : "fuori ") + (Math.floor(fase % 4) + 1);
          });
        }
      },
      ferma() { ferma(); }
    };
  }
};

/* ---------- la divisione: parti uguali ---------- */
// Le caramelle si danno a turno, una per piatto, finché finiscono: si vede che le parti vengono uguali.
const COLORI_CARAMELLE = ["#E0332B", "#2F6FD6", "#2E9E5B", "#F2A300", "#8E44AD", "#E4609B"];
function caramella(colore) {
  return s("g", { class: "sp-blocco" },
    s("path", { d: "M-21,-9 L-11,0 L-21,9 Z M21,-9 L11,0 L21,9 Z", fill: colore, stroke: INCHIOSTRO, "stroke-width": 1.5 }),
    s("circle", { r: 12, fill: colore, stroke: INCHIOSTRO, "stroke-width": 2 }),
    s("circle", { cx: -4, cy: -4, r: 3, fill: "#fff", "fill-opacity": 0.7 }));
}
const DIVISIONE = {
  passi: [
    "Dividere vuol dire fare parti uguali. Ci sono 12 caramelle e 3 bambini.",
    "Si danno le caramelle a turno: una a te, una a te, una a te… finché finiscono.",
    "Ognuno ha 4 caramelle: le parti sono tutte uguali. 12 diviso 3 fa 4: 12 : 3 = 4.",
    "Si può dividere anche così: 12 caramelle in sacchetti da 4. Quanti sacchetti servono? 3. Infatti 12 : 4 = 3.",
    "La divisione è il contrario della moltiplicazione: 3 file da 4 fanno 12, quindi 12 : 3 = 4 e 12 : 4 = 3.",
    "A volte qualcosa avanza. 13 caramelle tra 3 bambini: 4 a testa, e ne avanza 1. Quella che avanza si chiama resto.",
    "I nomi: 12 è il dividendo, 3 è il divisore, 4 è il quoziente. E quello che avanza è il resto."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const PX = [200, 400, 600];
    const piatti = s("g", { class: "sp-sfuma" }, PX.map(x => s("ellipse", { cx: x, cy: 285, rx: 90, ry: 26, fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 3 })));
    const bimbi = PX.map((x, i) => { const b = omino(COLORI_OMINI[i]); mettiA(b, x, 392); return b; });
    const caramelle = Array.from({ length: 13 }, (_, i) => caramella(COLORI_CARAMELLE[i % 6]));
    const mucchio = i => [310 + (i % 6) * 36, 60 + Math.floor(i / 6) * 34];
    const nelPiatto = i => [PX[i % 3] - 54 + Math.floor(i / 3) * 36, 281];
    const sacchetto = i => [162 + Math.floor(i / 4) * 220 + (i % 2) * 36, 212 + Math.floor((i % 4) / 2) * 38];
    const fila = i => [310 + (i % 4) * 60, 120 + Math.floor(i / 4) * 66];
    caramelle.forEach((c, i) => { mettiA(c, ...mucchio(i)); vedi(c, i < 12); });
    const sacchi = nascosto(s("g", {}, [0, 1, 2].map(k => s("rect", { x: 130 + k * 220, y: 178, width: 104, height: 112, rx: 24, fill: "none", stroke: "#8A6D00", "stroke-width": 4, "stroke-dasharray": "10 6" }))));
    const cerchioResto = nascosto(s("circle", { cx: 400, cy: 110, r: 30, fill: "none", stroke: "#C0282B", "stroke-width": 4, "stroke-dasharray": "8 6" }));
    const scritte = { 2: nascosto(etichetta(400, 170, "12 : 3 = 4", 40)), 3: nascosto(etichetta(400, 120, "12 : 4 = 3 sacchetti", 38)),
      4: nascosto(etichetta(400, 370, "3 × 4 = 12   →   12 : 3 = 4", 34)), 5: nascosto(etichetta(400, 195, "13 : 3 = 4   resto 1", 38)) };
    const grande = (x, t) => scritta(x, 250, t, { "font-size": 92, "font-weight": 800, fill: INCHIOSTRO });
    const nomi = nascosto(s("g", {}, grande(240, "12"), grande(330, ":"), grande(400, "3"), grande(470, "="), grande(550, "4"),
      etichetta(240, 330, "dividendo", 28), etichetta(400, 140, "divisore", 28), etichetta(550, 330, "quoziente", 28),
      s("path", { d: "M240,300 L240,272 M400,152 L400,170 M550,300 L550,272", stroke: "#C0282B", "stroke-width": 4, "stroke-linecap": "round" }),
      etichetta(400, 410, "e quello che avanza è il resto", 26)));
    svg.append(piatti, ...bimbi, sacchi, cerchioResto, ...caramelle, ...Object.values(scritte), nomi);
    return {
      vai(k) {
        const conPiatti = k <= 2 || k === 5;
        vedi(piatti, conPiatti);
        bimbi.forEach(b => vedi(b, conPiatti));
        vedi(sacchi, k === 3);
        vedi(cerchioResto, k === 5);
        caramelle.forEach((c, i) => {
          const ultima = i === 12;
          vedi(c, k < 6 && (!ultima || k === 5));
          // nei passi 1 e 5 partono una alla volta, a turno tra i piatti
          c.style.transitionDelay = (k === 1 || k === 5) && !ultima ? (i * 0.3) + "s" : "0s";
          mettiA(c, ...(k === 0 ? mucchio(i) : k === 3 ? sacchetto(i) : k === 4 ? fila(i) : ultima ? [400, 110] : nelPiatto(i)));
        });
        Object.entries(scritte).forEach(([n, t]) => vedi(t, Number(n) === k));
        vedi(nomi, k === 6);
      },
      ferma() {}
    };
  }
};

/* ---------- la divisione in colonna, con i blocchi ---------- */
// 72 : 3 tra tre amici: prima le decine (le barrette), poi la decina che avanza si cambia in 10 unità.
// A destra la colonna si scrive un passo alla volta, come sul quaderno.
const DIVISIONE_COLONNA = {
  passi: [
    "Facciamo 72 : 3 in colonna. Il 72 è fatto di 7 decine, le barrette, e di 2 unità, i cubetti. Lo dividiamo tra 3 amici.",
    "Si comincia dalle decine: 7 decine tra 3 amici. Ne toccano 2 a testa, perché 2 × 3 = 6. Ne avanza 1.",
    "La decina che avanza non si può dividere tra 3: si cambia in 10 unità.",
    "Ora le unità sono 10 + 2 = 12. Nella colonna si abbassa il 2 accanto all'1: viene 12.",
    "12 unità tra 3 amici: 4 a testa, perché 4 × 3 = 12. Non avanza niente: il resto è 0.",
    "Ognuno ha 2 decine e 4 unità: 24. Quindi 72 : 3 = 24. La prova: 24 × 3 = 72."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }), s("line", { x1: 485, x2: 485, y1: 20, y2: 430, stroke: "#DDD5C3", "stroke-width": 3 }));
    const L = 11, PX = [90, 240, 390];
    const piatti = PX.map(x => s("ellipse", { cx: x, cy: 405, rx: 66, ry: 18, fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 3 }));
    svg.append(...piatti, ...PX.map((x, i) => etichetta(x, 444, ["1° amico", "2° amico", "3° amico"][i], 18)));
    const barrette = Array.from({ length: 7 }, (_, i) => { const g = s("g", { class: "sp-blocco" }, barra(L, true)); mettiA(g, 40 + i * 22, 30); return g; });
    const cubetti = Array.from({ length: 12 }, (_, j) => { const g = s("g", { class: "sp-blocco" }, cubo(L)); return g; });
    // i primi 10 cubetti nascono dal cambio, gli ultimi 2 sono le unità del 72
    const sopra = j => (j < 10 ? [196 + (j % 2) * 15, 40 + Math.floor(j / 2) * 15] : [250 + (j - 10) * 16, 129]);
    const insieme = j => [250 + (j % 4) * 16, 60 + Math.floor(j / 4) * 16];
    const nelPiattoU = j => { const posto = Math.floor(j / 3); return [PX[j % 3] + 6 + (posto % 2) * 15, 360 + Math.floor(posto / 2) * 15]; };
    const nelPiattoD = i => [PX[i % 3] - 50 + Math.floor(i / 3) * 18, 285];
    cubetti.forEach((g, j) => { mettiA(g, ...sopra(j)); vedi(g, j >= 10); });
    const cornice = nascosto(s("rect", { x: 166, y: 24, width: 23, height: 122, rx: 4, fill: "none", stroke: "#C0282B", "stroke-width": 3 }));
    const dida = ["7 decine e 2 unità", "2 decine a testa, ne avanza 1", "1 decina = 10 unità", "10 + 2 = 12 unità", "4 unità a testa", "2 decine e 4 unità = 24"]
      .map(t => nascosto(etichetta(240, 220, t, 24)));
    // la colonna scritta
    const cif = (x, y, t, colore) => scritta(x, y, t, { "font-size": 44, "font-weight": 800, fill: colore || INCHIOSTRO });
    const luce = (x, y, w) => nascosto(s("rect", { x, y, width: w, height: 50, rx: 8, fill: "#FFE08A" }));
    const luce7 = luce(540, 52, 42), luce12 = luce(540, 165, 82);
    svg.append(luce7, luce12, cif(560, 90, "7"), cif(600, 90, "2"), s("line", { x1: 628, x2: 628, y1: 48, y2: 330, stroke: INCHIOSTRO, "stroke-width": 4 }),
      cif(670, 90, "3"), s("line", { x1: 628, x2: 770, y1: 104, y2: 104, stroke: INCHIOSTRO, "stroke-width": 4 }));
    const passo1 = nascosto(s("g", {}, cif(670, 150, "2", "#1E6B52"), cif(560, 150, "6"), s("line", { x1: 536, x2: 616, y1: 162, y2: 162, stroke: INCHIOSTRO, "stroke-width": 3 }), cif(560, 205, "1", "#C0282B")));
    const abbasso = nascosto(s("g", {}, cif(600, 205, "2", "#C0282B"), s("path", { d: "M600,102 L600,166 M592,156 L600,168 L608,156", fill: "none", stroke: "#C0282B", "stroke-width": 3, "stroke-dasharray": "6 5" })));
    const passo4 = nascosto(s("g", {}, cif(710, 150, "4", "#1E6B52"), cif(560, 260, "1"), cif(600, 260, "2"), s("line", { x1: 536, x2: 616, y1: 272, y2: 272, stroke: INCHIOSTRO, "stroke-width": 3 }), cif(600, 315, "0")));
    const fine = nascosto(s("g", {}, etichetta(640, 385, "72 : 3 = 24", 34), etichetta(640, 425, "prova: 24 × 3 = 72", 22)));
    svg.append(...barrette, ...cubetti, cornice, ...dida, passo1, abbasso, passo4, fine);
    return {
      vai(k) {
        barrette.forEach((g, i) => {
          // le prime 6 vanno nei piatti, 2 a testa; la settima avanza e poi diventa 10 cubetti
          g.style.transitionDelay = k === 1 && i < 6 ? (i * 0.3) + "s" : "0s";
          mettiA(g, ...(k >= 1 && i < 6 ? nelPiattoD(i) : [40 + i * 22, 30]));
          vedi(g, i < 6 || k <= 1);
        });
        cubetti.forEach((g, j) => {
          g.style.transitionDelay = k === 4 ? (j * 0.22) + "s" : k === 2 && j < 10 ? (0.3 + j * 0.05) + "s" : "0s";
          mettiA(g, ...(k <= 2 ? sopra(j) : k === 3 ? insieme(j) : nelPiattoU(j)));
          vedi(g, j >= 10 || k >= 2);
        });
        vedi(cornice, k === 1 || k === 2);
        dida.forEach((d, i) => vedi(d, i === k));
        vedi(luce7, k === 1);
        vedi(luce12, k === 3 || k === 4);
        vedi(passo1, k >= 1);
        vedi(abbasso, k >= 3);
        vedi(passo4, k >= 4);
        vedi(fine, k === 5);
      },
      ferma() {}
    };
  }
};

/* ---------- la moltiplicazione in colonna, con il modello ad area ---------- */
// 23 × 4: quattro file da 23 fatte di barrette e cubetti, che diventano un rettangolo diviso in due pezzi
// (4 × 20 e 4 × 3). A destra la colonna, con il riporto scritto piccolo.
const MOLTIPLICAZIONE_COLONNA = {
  passi: [
    "Facciamo 23 × 4. Vuol dire 4 volte 23: quattro file, e ogni fila ha 2 decine e 3 unità.",
    "Le file insieme fanno un rettangolo. Lo tagliamo in due pezzi: a sinistra le decine, 4 × 20; a destra le unità, 4 × 3.",
    "4 × 20 = 80 e 4 × 3 = 12. Insieme: 80 + 12 = 92.",
    "In colonna si comincia dalle unità: 4 × 3 = 12. Si scrive 2 e si riporta 1 decina, scritta piccola sopra il 2.",
    "Poi le decine: 4 × 2 = 8, più 1 di riporto, fa 9. Il risultato è 92: lo stesso del rettangolo."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }), s("line", { x1: 470, x2: 470, y1: 20, y2: 430, stroke: "#DDD5C3", "stroke-width": 3 }));
    const L = 13, Y = r => 90 + r * 62;
    const file = [0, 1, 2, 3].map(r => s("g", {}, [0, 1].map(k => { const b = barra(L); b.setAttribute("transform", "translate(" + (40 + k * 138) + "," + Y(r) + ")"); return b; }),
      [0, 1, 2].map(k => { const c = cubo(L); c.setAttribute("x", 330 + k * 20); c.setAttribute("y", Y(r)); return c; })));
    const pezzoD = nascosto(s("rect", { x: 30, y: 74, width: 288, height: 220, rx: 10, fill: "#9CC3F5", "fill-opacity": 0.35, stroke: "#2F6FD6", "stroke-width": 4 }));
    const pezzoU = nascosto(s("rect", { x: 322, y: 74, width: 78, height: 220, rx: 10, fill: "#A8DDB5", "fill-opacity": 0.45, stroke: "#2E9E5B", "stroke-width": 4 }));
    const lati = nascosto(s("g", {}, etichetta(174, 62, "20", 26), etichetta(361, 62, "3", 26), etichetta(16, 190, "4", 26)));
    const conti = nascosto(s("g", {}, etichetta(174, 330, "4 × 20 = 80", 26), etichetta(361, 330, "4 × 3 = 12", 22)));
    const somma = nascosto(etichetta(235, 395, "80 + 12 = 92", 34));
    const cif = (x, y, t, colore, misura) => scritta(x, y, t, { "font-size": misura || 54, "font-weight": 800, fill: colore || INCHIOSTRO });
    svg.append(cif(640, 130, "2"), cif(690, 130, "3"), cif(575, 200, "×"), cif(690, 200, "4"), s("line", { x1: 545, x2: 730, y1: 220, y2: 220, stroke: INCHIOSTRO, "stroke-width": 5 }));
    const unita = nascosto(s("g", {}, cif(690, 285, "2", "#1E6B52"), cif(640, 72, "1", "#C0282B", 30)));
    const decine = nascosto(cif(640, 285, "9", "#1E6B52"));
    const luceU = nascosto(s("rect", { x: 668, y: 82, width: 44, height: 128, rx: 10, fill: "#FFE08A" }));
    const luceD = nascosto(s("rect", { x: 618, y: 40, width: 44, height: 108, rx: 10, fill: "#FFE08A" }));
    const fine = nascosto(etichetta(640, 380, "23 × 4 = 92", 34));
    svg.insertBefore(luceU, svg.children[2]);
    svg.insertBefore(luceD, svg.children[2]);
    svg.append(pezzoD, pezzoU, ...file, lati, conti, somma, unita, decine, fine);
    return {
      vai(k) {
        vedi(pezzoD, k >= 1);
        vedi(pezzoU, k >= 1);
        vedi(lati, k >= 1);
        vedi(conti, k >= 2);
        vedi(somma, k >= 2);
        vedi(luceU, k === 3);
        vedi(luceD, k === 4);
        vedi(unita, k >= 3);
        vedi(decine, k >= 4);
        vedi(fine, k === 4);
      },
      ferma() {}
    };
  }
};

/* ---------- fare 10 con la ciliegina ---------- */
// 8 + 5: alla prima cornice mancano 2 pallini; il 5 si spezza in 2 e 3; i 2 riempiono la cornice: 10 + 3.
const FARE_10 = {
  passi: [
    "Facciamo 8 + 5. Nella prima cornice ci sono 8 pallini rossi, nella seconda 5 blu.",
    "All'8, quanto manca per fare 10? Mancano 2: sono i due posti vuoti.",
    "Allora il 5 lo pensiamo come 2 e 3: la ciliegina lo fa vedere.",
    "8 e 2 fanno 10: i 2 pallini blu riempiono la prima cornice.",
    "10 e 3 fanno 13. Quindi 8 + 5 = 13. Passando dal 10 è più facile!"
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const cornice = x0 => s("g", {}, s("rect", { x: x0, y: 60, width: 250, height: 100, fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 4 }),
      [1, 2, 3, 4].map(i => s("line", { x1: x0 + i * 50, x2: x0 + i * 50, y1: 60, y2: 160, stroke: INCHIOSTRO, "stroke-width": 2 })),
      s("line", { x1: x0, x2: x0 + 250, y1: 110, y2: 110, stroke: INCHIOSTRO, "stroke-width": 2 }));
    const posto = (c, i) => [(c ? 420 : 80) + (i % 5) * 50 + 25, 60 + Math.floor(i / 5) * 50 + 25];
    const mancano = nascosto(s("g", {}, [8, 9].map(i => { const [x, y] = posto(0, i); return s("circle", { cx: x, cy: y, r: 19, fill: "none", stroke: "#C0282B", "stroke-width": 3, "stroke-dasharray": "6 5" }); })));
    svg.append(cornice(80), cornice(420), mancano);
    const pallino = colore => s("g", { class: "sp-blocco" }, s("circle", { r: 18, fill: colore, stroke: INCHIOSTRO, "stroke-width": 2 }));
    const rossi = Array.from({ length: 8 }, (_, i) => { const p = pallino("#E0332B"); mettiA(p, ...posto(0, i)); return p; });
    const blu = Array.from({ length: 5 }, (_, i) => { const p = pallino("#2F6FD6"); mettiA(p, ...posto(1, i)); return p; });
    const cil = nascosto(s("g", {}, s("path", { d: "M545,262 L500,320 M545,262 L590,320", stroke: "#2E9E5B", "stroke-width": 6, fill: "none" }),
      ...[[545, 240, "5"], [500, 342, "2"], [590, 342, "3"]].map(([x, y, t]) => s("g", {}, s("circle", { cx: x, cy: y, r: 26, fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 3 }),
        scritta(x, y + 11, t, { "font-size": 32, "font-weight": 800, fill: INCHIOSTRO })))));
    const dieci = nascosto(etichetta(205, 210, "10", 40));
    const conto = nascosto(etichetta(400, 420, "8 + 2 = 10   →   10 + 3 = 13", 30));
    svg.append(cil, ...rossi, ...blu, dieci, conto);
    return {
      vai(k) {
        vedi(mancano, k === 1);
        vedi(cil, k >= 2);
        blu.forEach((p, i) => {
          p.style.transitionDelay = k === 3 && i < 2 ? (i * 0.4) + "s" : "0s";
          // i primi due vanno nei posti vuoti della prima cornice; gli altri tre si spostano all'inizio della seconda
          mettiA(p, ...(k >= 3 ? (i < 2 ? posto(0, 8 + i) : posto(1, i - 2)) : posto(1, i)));
        });
        vedi(dieci, k >= 3);
        vedi(conto, k === 4);
      },
      ferma() {}
    };
  }
};

/* ---------- la linea vuota ---------- */
// Si segnano solo i numeri che servono: 38 + 25 a salti (prima le decine, poi le unità);
// poi 52 − 37 contando in avanti, come chi dà il resto.
const LINEA_VUOTA = {
  passi: [
    "Sulla linea vuota si segnano solo i numeri che servono. Facciamo 38 + 25: si parte dal 38.",
    "Prima si salta delle decine, + 20: dal 38 si arriva a 58.",
    "Poi delle unità, + 5: dal 58 si arriva a 63. Quindi 38 + 25 = 63.",
    "Una sottrazione si può fare contando in avanti, come chi dà il resto: 52 − 37. Dal 37 al 40 mancano 3…",
    "…dal 40 al 50 ci sono 10, dal 50 al 52 ancora 2. In tutto 3 + 10 + 2 = 15. Quindi 52 − 37 = 15."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const tacca = (x, y, t, colore) => s("g", {}, s("line", { x1: x, x2: x, y1: y - 14, y2: y + 14, stroke: INCHIOSTRO, "stroke-width": 4 }),
      scritta(x, y + 44, t, { "font-size": 26, "font-weight": 800, fill: colore || INCHIOSTRO }));
    const arco = (x1, x2, y, t, alto) => nascosto(s("g", {}, s("path", { d: "M" + x1 + "," + (y - 8) + " Q" + (x1 + x2) / 2 + "," + (y - alto) + " " + x2 + "," + (y - 8), fill: "none", stroke: "#E0332B", "stroke-width": 4 }),
      scritta((x1 + x2) / 2, y - alto / 2 - 10, t, { "font-size": 24, "font-weight": 800, fill: "#C0282B" })));
    // la prima linea: l'addizione
    const A = v => 80 + (v - 34) * 20;
    const sopra = s("g", { class: "sp-sfuma" }, s("line", { x1: 40, x2: 760, y1: 200, y2: 200, stroke: INCHIOSTRO, "stroke-width": 5 }), tacca(A(38), 200, "38", "#1E6B52"));
    const t58 = nascosto(tacca(A(58), 200, "58")), t63 = nascosto(tacca(A(63), 200, "63", "#1E6B52"));
    const s1 = arco(A(38), A(58), 200, "+20", 150), s2 = arco(A(58), A(63), 200, "+5", 80);
    const r1 = nascosto(etichetta(400, 330, "38 + 25 = 63", 36));
    sopra.append(t58, t63, s1, s2, r1);
    // la seconda: contare in avanti
    const B = v => 80 + (v - 35) * 38;
    const sotto = nascosto(s("g", {}, s("line", { x1: 40, x2: 760, y1: 200, y2: 200, stroke: INCHIOSTRO, "stroke-width": 5 }), tacca(B(37), 200, "37", "#1E6B52")));
    const u40 = nascosto(tacca(B(40), 200, "40")), u50 = nascosto(tacca(B(50), 200, "50")), u52 = nascosto(tacca(B(52), 200, "52", "#1E6B52"));
    const d1 = arco(B(37), B(40), 200, "+3", 70), d2 = arco(B(40), B(50), 200, "+10", 150), d3 = arco(B(50), B(52), 200, "+2", 60);
    const r2 = nascosto(etichetta(400, 330, "3 + 10 + 2 = 15   →   52 − 37 = 15", 30));
    sotto.append(u40, u50, u52, d1, d2, d3, r2);
    svg.append(sopra, sotto);
    return {
      vai(k) {
        vedi(sopra, k <= 2);
        vedi(t58, k >= 1); vedi(s1, k >= 1);
        vedi(t63, k >= 2); vedi(s2, k >= 2); vedi(r1, k === 2);
        vedi(sotto, k >= 3);
        vedi(u40, k >= 3); vedi(d1, k >= 3);
        vedi(u50, k >= 4); vedi(d2, k >= 4); vedi(u52, k >= 4); vedi(d3, k >= 4); vedi(r2, k === 4);
      },
      ferma() {}
    };
  }
};

/* ---------- la moltiplicazione giapponese, con le linee ---------- */
// 12 × 13: le linee del 12 in un verso, quelle del 13 nell'altro; si contano gli incroci a gruppi.
// Gli incroci sono gli stessi pezzi del rettangolo: decine × decine, decine × unità, unità × unità.
const GIAPPONESE = {
  passi: [
    "In Giappone, a volte, si moltiplica con le linee. Facciamo 12 × 13.",
    "Il 12: una linea per la decina e, un po' più in là, due linee per le unità.",
    "Il 13: una linea e tre linee, nell'altro verso, che incrociano le prime.",
    "Ora si contano gli incroci, a gruppi: a sinistra 1, in mezzo 2 + 3 = 5, a destra 6.",
    "Si leggono i gruppi da sinistra: 1, 5, 6. Quindi 12 × 13 = 156. Gli incroci sono i pezzi del rettangolo: decine per decine, decine per unità, unità per unità."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const DX = 240;
    // linee del 12: y = (x − DX) + c; linee del 13: y = −(x − DX) + k
    const C = { decine: [120], unita: [-60, -95] }, K = { decine: [380], unita: [565, 600, 635] };
    const lineaA = c => s("line", { x1: DX + 40 - c, y1: 40, x2: DX + 420 - c, y2: 420, stroke: "#2F6FD6", "stroke-width": 5, "stroke-linecap": "round" });
    const lineaB = k => s("line", { x1: DX + k - 40, y1: 40, x2: DX + k - 420, y2: 420, stroke: "#E0332B", "stroke-width": 5, "stroke-linecap": "round" });
    const dodici = nascosto(s("g", {}, [...C.decine, ...C.unita].map(lineaA), etichetta(DX + 30 - 120, 60, "12", 30)));
    const tredici = nascosto(s("g", {}, [...K.decine, ...K.unita].map(lineaB), etichetta(DX + 700 - 40 - 200, 60, "13", 30)));
    const incrocio = (c, k) => [DX + (k - c) / 2, (k + c) / 2];
    const gruppi = [[C.decine, K.decine, "#8E44AD"], [C.decine, K.unita, "#F2A300"], [C.unita, K.decine, "#F2A300"], [C.unita, K.unita, "#2E9E5B"]];
    const punti = nascosto(s("g", {}, gruppi.flatMap(([cc, kk, colore]) => cc.flatMap(c => kk.map(k => {
      const [x, y] = incrocio(c, k);
      return s("circle", { cx: x, cy: y, r: 10, fill: colore, stroke: "#fff", "stroke-width": 3 });
    })))));
    const tondi = nascosto(s("g", {}, s("ellipse", { cx: DX + 130, cy: 250, rx: 40, ry: 40, fill: "none", stroke: "#8E44AD", "stroke-width": 3, "stroke-dasharray": "8 6" }),
      s("ellipse", { cx: DX + 232, cy: 258, rx: 42, ry: 140, fill: "none", stroke: "#F2A300", "stroke-width": 3, "stroke-dasharray": "8 6" }),
      s("ellipse", { cx: DX + 333, cy: 262, rx: 52, ry: 52, fill: "none", stroke: "#2E9E5B", "stroke-width": 3, "stroke-dasharray": "8 6" }),
      etichetta(DX + 130, 440, "1", 30), etichetta(DX + 232, 440, "5", 30), etichetta(DX + 333, 440, "6", 30)));
    const risultato = nascosto(etichetta(690, 250, "156", 56));
    svg.append(dodici, tredici, punti, tondi, risultato);
    return {
      vai(k) {
        vedi(dodici, k >= 1);
        vedi(tredici, k >= 2);
        vedi(punti, k >= 3);
        vedi(tondi, k >= 3);
        vedi(risultato, k === 4);
      },
      ferma() {}
    };
  }
};

/* ---------- togliere dal 10 ---------- */
// 13 − 5 come nei libri giapponesi: il 13 è 10 e 3; dal 10 si tolgono 5 e ne restano 5; 5 e 3 fanno 8.
const TOGLIERE_10 = {
  passi: [
    "Facciamo 13 − 5. Il 13 è una cornice piena, 10, e 3 pallini nella seconda.",
    "Il 13 lo pensiamo come 10 e 3: la ciliegina lo fa vedere.",
    "Dal 10 togliamo 5: nella prima cornice ne restano 5.",
    "Ora mettiamo insieme: 5 e 3 fanno 8. Quindi 13 − 5 = 8.",
    "Funziona sempre: per togliere 7, 8 o 9, si toglie dal 10 e poi si aggiungono le unità rimaste da parte."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const cornice = x0 => s("g", {}, s("rect", { x: x0, y: 60, width: 250, height: 100, fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 4 }),
      [1, 2, 3, 4].map(i => s("line", { x1: x0 + i * 50, x2: x0 + i * 50, y1: 60, y2: 160, stroke: INCHIOSTRO, "stroke-width": 2 })),
      s("line", { x1: x0, x2: x0 + 250, y1: 110, y2: 110, stroke: INCHIOSTRO, "stroke-width": 2 }));
    const posto = (c, i) => [(c ? 420 : 80) + (i % 5) * 50 + 25, 60 + Math.floor(i / 5) * 50 + 25];
    svg.append(cornice(80), cornice(420));
    const pallini = Array.from({ length: 13 }, (_, i) => s("circle", { cx: posto(i < 10 ? 0 : 1, i % 10)[0], cy: posto(i < 10 ? 0 : 1, i % 10)[1], r: 18, fill: "#E0332B", stroke: INCHIOSTRO, "stroke-width": 2, class: "sp-sfuma" }));
    const croci = nascosto(s("g", {}, [5, 6, 7, 8, 9].map(i => { const [x, y] = posto(0, i); return s("path", { d: "M" + (x - 14) + "," + (y - 14) + " L" + (x + 14) + "," + (y + 14) + " M" + (x + 14) + "," + (y - 14) + " L" + (x - 14) + "," + (y + 14), stroke: INCHIOSTRO, "stroke-width": 5 }); })));
    const cil = nascosto(s("g", {}, s("path", { d: "M400,262 L330,320 M400,262 L470,320", stroke: "#2E9E5B", "stroke-width": 6, fill: "none" }),
      ...[[400, 240, "13"], [330, 342, "10"], [470, 342, "3"]].map(([x, y, t]) => s("g", {}, s("circle", { cx: x, cy: y, r: 28, fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 3 }),
        scritta(x, y + 11, t, { "font-size": 30, "font-weight": 800, fill: INCHIOSTRO })))));
    const gruppo = nascosto(s("g", {}, s("rect", { x: 84, y: 64, width: 242, height: 42, rx: 12, fill: "none", stroke: "#2E9E5B", "stroke-width": 4 }),
      s("rect", { x: 424, y: 64, width: 142, height: 42, rx: 12, fill: "none", stroke: "#2E9E5B", "stroke-width": 4 })));
    const scritte = [null, null, nascosto(etichetta(205, 205, "10 − 5 = 5", 30)), nascosto(etichetta(400, 420, "10 − 5 = 5   →   5 + 3 = 8", 30)), null];
    svg.append(...pallini, croci, cil, gruppo, ...scritte.filter(Boolean));
    return {
      vai(k) {
        vedi(cil, k >= 1);
        vedi(croci, k >= 2);
        pallini.forEach((p, i) => p.style.opacity = k >= 2 && i >= 5 && i < 10 ? 0.25 : 1);
        vedi(gruppo, k >= 3);
        scritte.forEach((t, i) => t && vedi(t, i === k || (i === 3 && k === 4)));
      },
      ferma() {}
    };
  }
};

/* ---------- un viso disegnato che cambia emozione ---------- */
// Bocca, occhi e sopracciglia passano piano da un'emozione all'altra: si vede che cosa cambia nel viso.
const VISI = {
  calma:     { c: 0.25, a: 0,    w: 70, tilt: 0,    su: 0,    occhi: 1,    rosso: 0, verde: 0, lacrime: 0, sudore: 0 },
  gioia:     { c: 1,    a: 0.55, w: 78, tilt: 0,    su: 0.2,  occhi: 0.6,  rosso: 0, verde: 0, lacrime: 0, sudore: 0 },
  tristezza: { c: -0.8, a: 0,    w: 60, tilt: -0.8, su: 0.2,  occhi: 0.7,  rosso: 0, verde: 0, lacrime: 1, sudore: 0 },
  rabbia:    { c: -0.5, a: 0.15, w: 62, tilt: 1,    su: -0.4, occhi: 0.7,  rosso: 1, verde: 0, lacrime: 0, sudore: 0 },
  paura:     { c: -0.35, a: 0.7, w: 66, tilt: -0.6, su: 1,    occhi: 1.45, rosso: 0, verde: 0, lacrime: 0, sudore: 1 },
  sorpresa:  { c: 0,    a: 1,    w: 34, tilt: 0,    su: 1.2,  occhi: 1.45, rosso: 0, verde: 0, lacrime: 0, sudore: 0 },
  disgusto:  { c: -0.35, a: 0.12, w: 48, tilt: 0.15, su: 0,    occhi: 0.55, rosso: 0, verde: 1, lacrime: 0, sudore: 0 }
};
function viso(cx, cy, grande) {
  const g = s("g", { transform: "translate(" + cx + "," + cy + ") scale(" + grande + ")" });
  const testa = s("circle", { r: 120, fill: "#FFD45C", stroke: INCHIOSTRO, "stroke-width": 5 });
  const occhi = [-45, 45].map(x => s("ellipse", { cx: x, cy: -25, rx: 13, ry: 16, fill: INCHIOSTRO }));
  const ciglia = [-1, 1].map(() => s("path", { stroke: INCHIOSTRO, "stroke-width": 8, "stroke-linecap": "round", fill: "none" }));
  const bocca = s("path", { stroke: INCHIOSTRO, "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round", fill: "#8B1E2B" });
  const naso = s("path", { d: "M-9,12 a4,4 0 1 0 0.01 0 Z M9,12 a4,4 0 1 0 0.01 0 Z", stroke: INCHIOSTRO, "stroke-width": 3, fill: INCHIOSTRO, "stroke-linecap": "round" });
  const lacrime = [-48, 48].map(x => s("path", { d: "M" + x + ",-6 q-9,16 0,22 q9,-6 0,-22 Z", fill: "#4FA3E8", stroke: "#1F5E99", "stroke-width": 2 }));
  const sudore = s("path", { d: "M95,-70 q-10,18 0,25 q10,-7 0,-25 Z", fill: "#9CD3FF", stroke: "#1F5E99", "stroke-width": 2 });
  g.append(testa, ...lacrime, sudore, ...occhi, ...ciglia, naso, bocca);
  const ora = Object.assign({}, VISI.calma);
  let meta = VISI.calma, prima = 0;
  function disegna(v, tempo) {
    const r = Math.round(255 - v.verde * 60), gg = Math.round(212 - v.rosso * 90 + v.verde * 10), b = Math.round(92 - v.rosso * 40 + v.verde * 20);
    testa.setAttribute("fill", "rgb(" + r + "," + gg + "," + b + ")");
    occhi.forEach(o => { o.setAttribute("ry", (16 * v.occhi).toFixed(1)); o.setAttribute("rx", (11 + 3 * Math.min(v.occhi, 1.2)).toFixed(1)); });
    const base = -62 - v.su * 22;
    ciglia.forEach((c, i) => {
      const lato = i ? 1 : -1, dentro = base + v.tilt * 16, fuori = base - v.tilt * 8;
      c.setAttribute("d", "M" + (lato * 75) + "," + fuori.toFixed(1) + " L" + (lato * 22) + "," + dentro.toFixed(1));
    });
    const y = 62, fine = y - v.c * 14, w = v.w;
    const sopra = y + v.c * 34 - v.a * 22, sotto = y + v.c * 34 + v.a * 46;
    bocca.setAttribute("d", "M" + (-w) + "," + fine.toFixed(1) + " Q0," + sopra.toFixed(1) + " " + w + "," + fine.toFixed(1) +
      " Q0," + sotto.toFixed(1) + " " + (-w) + "," + fine.toFixed(1) + " Z");
    bocca.setAttribute("fill", v.a > 0.05 ? "#8B1E2B" : "none");
    naso.setAttribute("d", v.verde > 0.3 ? "M-20,-2 q10,-8 20,0 q10,-8 20,0 M-9,12 a4,4 0 1 0 0.01 0 Z M9,12 a4,4 0 1 0 0.01 0 Z" : "M-9,12 a4,4 0 1 0 0.01 0 Z M9,12 a4,4 0 1 0 0.01 0 Z");
    const cade = ((tempo || 0) / 1400) % 1;
    lacrime.forEach(l => { l.style.opacity = v.lacrime; l.setAttribute("transform", "translate(0," + (cade * 40).toFixed(1) + ")"); });
    sudore.style.opacity = v.sudore;
  }
  disegna(ora, 0);
  return {
    g,
    porta(nome) { meta = VISI[nome] || VISI.calma; if (movimentoRidotto()) { Object.assign(ora, meta); disegna(ora, 0); } },
    passo(tempo) {
      // circa un secondo per cambiare espressione, anche se lo schermo disegna pochi fotogrammi
      const dt = Math.min(1000, Math.max(0, tempo - (prima || tempo))); prima = tempo;
      const f = 1 - Math.exp(-dt / 280);
      for (const k in meta) ora[k] += (meta[k] - ora[k]) * f;
      disegna(ora, tempo);
    }
  };
}
// Spiegazione fatta di visi: regia.visi(k) dice in che emozione va ogni viso; crea/sopra/vai/anima disegnano il resto.
function scenaVisi(passi, posti, regia) {
  return {
    passi,
    crea(svg) {
      svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
      const v = posti.map(([x, y, gr]) => viso(x, y, gr));
      const sotto = regia.crea ? regia.crea(svg) : {};
      v.forEach(f => svg.append(f.g));
      const sopra = regia.sopra ? regia.sopra(svg) : {};
      const nome = etichetta(400, 435, "", 30);
      svg.append(nome);
      let k = 0;
      const ferma = ciclo(t => { v.forEach(f => f.passo(t)); if (regia.anima) regia.anima(k, t, v, sotto, sopra); });
      return {
        vai(n) {
          k = n;
          regia.visi(n).forEach((st, i) => v[i].porta(st));
          nome.textContent = regia.nome ? regia.nome(n) || "" : "";
          if (regia.vai) regia.vai(n, v, sotto, sopra);
          if (movimentoRidotto() && regia.anima) regia.anima(n, 0, v, sotto, sopra);
        },
        ferma
      };
    }
  };
}

const NOMI_FACCE = ["calma", "gioia", "tristezza", "rabbia", "paura", "sorpresa", "disgusto", "calma"];
const FACCE_EMOZIONI = scenaVisi([
  "Il viso ci dice come ci sentiamo. Guardiamo la bocca, gli occhi e le sopracciglia. Questo viso è calmo.",
  "Gioia: la bocca sorride, le guance salgono e gli occhi diventano piccoli.",
  "Tristezza: la bocca va giù, le sopracciglia si alzano nel mezzo, e a volte arrivano le lacrime.",
  "Rabbia: le sopracciglia si abbassano e si avvicinano, la bocca si stringe, il viso diventa rosso.",
  "Paura: gli occhi si spalancano, le sopracciglia vanno in alto, la bocca si apre e si tira.",
  "Sorpresa: occhi grandi, sopracciglia in alto, bocca aperta e tonda. La sorpresa dura poco.",
  "Disgusto: il naso si arriccia e la bocca si storce, come quando sentiamo un cattivo odore.",
  "Tutte le emozioni sono normali: arrivano e poi passano. Il viso torna calmo."
], [[400, 205, 1.3]], {
  visi: k => [NOMI_FACCE[k]],
  nome: k => NOMI_FACCE[k]
});

const CORPO_EMOZIONI = scenaVisi([
  "Le emozioni si sentono anche nel corpo. Quando siamo calmi il cuore batte piano.",
  "Con la paura il cuore batte forte e veloce, e le mani sudano.",
  "Con la rabbia il corpo si scalda e le mani si stringono a pugno.",
  "Con la tristezza il corpo è pesante, si ha voglia di stare fermi, e vengono le lacrime.",
  "Con la gioia il corpo è leggero e viene voglia di saltare.",
  "Se ascoltiamo il corpo, capiamo prima quale emozione sta arrivando."
], [[260, 210, 1.1]], {
  visi: k => [["calma", "paura", "rabbia", "tristezza", "gioia", "calma"][k]],
  nome: k => ["calma", "paura", "rabbia", "tristezza", "gioia", "ascolto il corpo"][k],
  crea(svg) {
    const gc = s("g", { transform: "translate(600,150)" },
      s("path", { d: "M0,30 C-60,-10 -40,-60 0,-30 C40,-60 60,-10 0,30 Z", fill: "#E0332B", stroke: INCHIOSTRO, "stroke-width": 4 }));
    const battito = etichetta(600, 240, "", 24);
    const pugno = nascosto(s("g", {}, s("rect", { x: 545, y: 290, width: 110, height: 80, rx: 30, fill: "#FFD45C", stroke: INCHIOSTRO, "stroke-width": 4 }),
      [0, 1, 2].map(i => s("line", { x1: 575 + i * 25, x2: 575 + i * 25, y1: 292, y2: 330, stroke: INCHIOSTRO, "stroke-width": 3 }))));
    const caldo = nascosto(s("g", {}, [-1, 0, 1].map(i => s("path", { d: "M" + (260 + i * 50) + ",70 q-12,-20 0,-40 q12,-20 0,-40", stroke: "#E0332B", "stroke-width": 5, fill: "none", "stroke-linecap": "round" }))));
    svg.append(gc, battito, pugno, caldo);
    return { gc, battito, pugno, caldo };
  },
  vai(k, v, o) {
    o.battito.textContent = ["batte piano", "batte veloce!", "batte forte", "batte piano", "batte allegro", ""][k];
    vedi(o.pugno, k === 2);
    vedi(o.caldo, k === 2);
  },
  anima(k, t, v, o) {
    const veloce = [0.9, 2.6, 2, 0.7, 1.4, 0.9][k];
    const b = Math.max(0, Math.sin(t / 1000 * Math.PI * 2 * veloce));
    o.gc.setAttribute("transform", "translate(600,150) scale(" + (1 + b * 0.18).toFixed(3) + ")");
    const salto = k === 4 ? Math.abs(Math.sin(t / 300)) * 30 : 0;
    v[0].g.setAttribute("transform", "translate(260," + (210 - salto).toFixed(1) + ") scale(1.1)");
  }
});

const CALMARSI = scenaVisi([
  "Quando un'emozione è troppo forte, ci sono modi per tornare calmi.",
  "Il respiro del quadrato: il pallino gira sul quadrato. Prendi aria contando 4, tieni 4, butta fuori 4, aspetta 4.",
  "Contare piano fino a 10, un numero per volta.",
  "Stringere forte i pugni, contare fino a 3, poi aprire piano le mani.",
  "Bere un po' d'acqua, oppure andare un momento in un angolo tranquillo.",
  "Se l'emozione resta grande, si chiede aiuto a un adulto. Piano piano il viso torna calmo."
], [[200, 215, 0.95]], {
  visi: k => [["rabbia", "rabbia", "tristezza", "calma", "calma", "gioia"][k]],
  nome: k => ["", "respiro del quadrato", "conto fino a 10", "pugni e mani aperte", "acqua e angolo tranquillo", "chiedo aiuto"][k],
  crea(svg) {
    const quadrato = nascosto(s("g", {}, s("rect", { x: 450, y: 100, width: 220, height: 220, fill: "none", stroke: "#2F6FD6", "stroke-width": 8, rx: 6 }),
      etichetta(560, 86, "prendi aria 4", 22), etichetta(730, 215, "tieni 4", 22), etichetta(560, 350, "butta fuori 4", 22), etichetta(560, 215, "aspetta 4", 20)));
    const pallino = s("circle", { r: 18, fill: "#E0332B", stroke: INCHIOSTRO, "stroke-width": 3 });
    quadrato.append(pallino);
    const numero = nascosto(scritta(560, 270, "", { "font-size": 160, "font-weight": 800, fill: "#2E9E5B" }));
    const mano = nascosto(s("g", { transform: "translate(560,230)" }));
    const dita = [-42, -14, 14, 42].map(x => s("rect", { x: x - 12, y: -40, width: 24, height: 10, rx: 12, fill: "#FFD45C", stroke: INCHIOSTRO, "stroke-width": 4 }));
    const palmo = s("rect", { x: -55, y: -30, width: 110, height: 100, rx: 34, fill: "#FFD45C", stroke: INCHIOSTRO, "stroke-width": 4 });
    mano.append(...dita, palmo);
    const acqua = nascosto(s("g", {}, s("path", { d: "M510,120 L610,120 L595,320 L525,320 Z", fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 5 }),
      s("path", { d: "M517,190 L603,190 L595,318 L525,318 Z", fill: "#9CD3FF" })));
    const adulto = viso(600, 250, 0.7);
    const aiuto = nascosto(s("g", {}, adulto.g,
      s("path", { d: "M410,60 h300 a16,16 0 0 1 16,16 v50 a16,16 0 0 1 -16,16 h-260 l-20,24 v-24 h-20 a16,16 0 0 1 -16,-16 v-50 a16,16 0 0 1 16,-16 Z", fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 3 }),
      etichetta(560, 112, "Mi aiuti, per favore?", 24)));
    svg.append(quadrato, numero, mano, acqua, aiuto);
    return { quadrato, pallino, numero, mano, dita, acqua, aiuto };
  },
  vai(k, v, o) {
    vedi(o.quadrato, k === 1); vedi(o.numero, k === 2); vedi(o.mano, k === 3); vedi(o.acqua, k === 4); vedi(o.aiuto, k === 5);
  },
  anima(k, t, v, o) {
    const sec = t / 1000;
    if (k === 1) {
      const f = (sec % 16) / 4, lato = Math.floor(f), q = f - lato;
      const [x, y] = [[450 + q * 220, 100], [670, 100 + q * 220], [670 - q * 220, 320], [450, 320 - q * 220]][lato];
      o.pallino.setAttribute("cx", x.toFixed(1)); o.pallino.setAttribute("cy", y.toFixed(1));
    }
    if (k === 2) o.numero.textContent = String(1 + Math.floor(sec % 10));
    if (k === 3) {
      const f = sec % 6, aperta = f < 3 ? 0 : Math.min(1, (f - 3) / 1.5);
      o.dita.forEach((d, i) => {
        const h = 14 + aperta * (i === 0 || i === 3 ? 60 : 78);
        d.setAttribute("height", h.toFixed(1)); d.setAttribute("y", (-26 - h).toFixed(1));
      });
    }
  }
});

const EMPATIA = scenaVisi([
  "Guardiamo il viso degli altri. Questo bambino è triste: è da solo e piange.",
  "Un compagno se ne accorge, si avvicina piano e chiede: «Come stai? Vuoi giocare con me?»",
  "Poi ascolta la risposta, senza ridere e senza fretta.",
  "Il bambino si sente meno solo e sorride. Anche il compagno è contento.",
  "Capire come si sentono gli altri e aiutarli si chiama empatia."
], [[230, 240, 0.85], [640, 240, 0.85]], {
  visi: k => [["tristezza", "calma"], ["tristezza", "calma"], ["tristezza", "calma"], ["gioia", "gioia"], ["gioia", "gioia"]][k],
  nome: k => ["", "", "ascolto", "", "empatia"][k],
  sopra(svg) {
    const fumetto = nascosto(s("g", {}, s("path", { d: "M330,20 h300 a16,16 0 0 1 16,16 v66 a16,16 0 0 1 -16,16 h-90 l20,26 l-50,-26 h-180 a16,16 0 0 1 -16,-16 v-66 a16,16 0 0 1 16,-16 Z", fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 3 }),
      etichetta(480, 60, "Come stai?", 26), etichetta(480, 96, "Vuoi giocare con me?", 22)));
    const puntini = nascosto(etichetta(350, 100, "…", 50));
    svg.append(fumetto, puntini);
    return { fumetto, puntini };
  },
  vai(k, v, o, so) { vedi(so.fumetto, k === 1); vedi(so.puntini, k === 2); },
  anima(k, t, v) {
    const x = k === 0 ? 640 : 480;
    const g = v[1].g, ora = Number(g.dataset.x || 640), nuovo = movimentoRidotto() ? x : ora + (x - ora) * 0.05;
    g.dataset.x = nuovo;
    g.setAttribute("transform", "translate(" + nuovo.toFixed(1) + ",240) scale(0.85)");
  }
});

/* ---------- i confini: lo spazio personale, il permesso, il corpo è mio ---------- */
function fumetto(x, y, w, testo, corpo, coda) {
  // coda: -1 a sinistra in basso, 1 a destra in basso
  const h = 64, cx = coda < 0 ? x + 40 : x + w - 40;
  return nascosto(s("g", {}, s("path", { d: "M" + (x + 16) + "," + y + " h" + (w - 32) + " a16,16 0 0 1 16,16 v" + (h - 32) + " a16,16 0 0 1 -16,16 H" + (cx + 14) +
    " l" + (-coda * 26) + ",26 l" + (coda * 6) + ",-26 H" + (x + 16) + " a16,16 0 0 1 -16,-16 v" + (-(h - 32)) + " a16,16 0 0 1 16,-16 Z", fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 3 }),
    etichetta(x + w / 2, y + h / 2 + 9, testo, corpo)));
}
const CONFINI = scenaVisi([
  "Intorno a ognuno di noi c'è uno spazio invisibile, come una bolla. Si chiama spazio personale.",
  "Se qualcuno entra nella bolla all'improvviso, senza chiedere, possiamo sentirci a disagio.",
  "Prima di abbracciare o toccare qualcuno, si chiede il permesso: «Posso abbracciarti?»",
  "Si può rispondere sì oppure no. Anche no va bene, e chi ha chiesto lo rispetta: fa un passo indietro.",
  "Il tuo corpo è tuo. Le parti coperte dal costume da bagno sono private: nessuno le tocca e nessuno chiede di vederle. Solo il dottore, per curarti, con la mamma o il papà vicino.",
  "Se qualcuno non rispetta i tuoi confini, dici NO, ti allontani e lo racconti a un adulto di cui ti fidi. Non è mai colpa tua."
], [[260, 250, 0.62], [640, 250, 0.62]], {
  visi: k => [["calma", "calma"], ["paura", "gioia"], ["calma", "gioia"], ["calma", "calma"], ["calma", "calma"], ["rabbia", "calma"]][k],
  nome: k => ["lo spazio personale", "troppo vicino", "chiedo il permesso", "anche no va bene", "il mio corpo è mio", "no, vado via, lo racconto"][k],
  crea(svg) {
    const bolla = s("circle", { cx: 260, cy: 250, r: 140, fill: "#DDEFFF", stroke: "#2F6FD6", "stroke-width": 5, "stroke-dasharray": "14 10" });
    svg.append(bolla);
    return { bolla };
  },
  sopra(svg) {
    const posso = fumetto(470, 40, 300, "Posso abbracciarti?", 24, -1);
    const no = fumetto(40, 40, 250, "No, grazie.", 26, 1);
    const via = fumetto(40, 40, 250, "NO! Smetti!", 28, 1);
    const scudo = nascosto(s("g", {}, s("rect", { x: 470, y: 120, width: 310, height: 130, rx: 20, fill: "#fff", stroke: "#2E9E5B", "stroke-width": 6 }),
      etichetta(625, 175, "IL MIO CORPO", 30), etichetta(625, 220, "È MIO", 34)));
    svg.append(posso, no, via, scudo);
    return { posso, no, via, scudo };
  },
  vai(k, v, so, o) {
    vedi(o.posso, k === 2); vedi(o.no, k === 3); vedi(o.via, k === 5); vedi(o.scudo, k === 4);
    vedi(v[1].g, k !== 4);
    so.bolla.setAttribute("fill", k === 1 || k === 5 ? "#FFE1DC" : "#DDEFFF");
    so.bolla.setAttribute("stroke", k === 1 || k === 5 ? "#E0332B" : "#2F6FD6");
  },
  anima(k, t, v) {
    const x = [640, 405, 450, 640, 640, 680][k];
    const g = v[1].g, ora = Number(g.dataset.x || 640), nuovo = movimentoRidotto() ? x : ora + (x - ora) * 0.05;
    g.dataset.x = nuovo;
    g.setAttribute("transform", "translate(" + nuovo.toFixed(1) + ",250) scale(0.62)");
  }
});

/* ---------- il termometro delle emozioni: piccole, medie, grandi ---------- */
const LIVELLI_TERMO = [0.12, 0.35, 0.62, 0.92, 0.6, 0.3, 0.12];
const TERMOMETRO_EMOZIONI = scenaVisi([
  "Le emozioni possono essere piccole, medie o grandi. Il termometro delle emozioni ci aiuta a misurarle.",
  "Un compagno mi prende la matita: sento un po' di fastidio. È un'emozione piccola.",
  "Me la prende ancora e non me la ridà: sono arrabbiato. È un'emozione media.",
  "Poi ride di me: la rabbia diventa grandissima, è furia. Quando il termometro è rosso, è difficile pensare.",
  "Mi fermo. Faccio respiri lenti e conto fino a 10: il termometro scende.",
  "Ora riesco a parlare: «Mi dai la matita, per favore? Non mi piace quando ridi di me.»",
  "Quando l'emozione è piccola è più facile trovare una soluzione. Se resta grande, chiedo aiuto a un adulto."
], [[230, 235, 0.9]], {
  visi: k => [["calma", "calma", "rabbia", "rabbia", "tristezza", "calma", "gioia"][k]],
  nome: k => ["", "fastidio", "rabbia", "furia", "mi fermo e respiro", "dico come mi sento", ""][k],
  crea(svg) {
    const g = s("g", {});
    g.append(s("rect", { x: 560, y: 40, width: 70, height: 320, rx: 35, fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 5 }),
      s("circle", { cx: 595, cy: 380, r: 50, fill: "#E0332B", stroke: INCHIOSTRO, "stroke-width": 5 }));
    const colonna = s("rect", { x: 575, width: 40, rx: 18, fill: "#E0332B" });
    g.append(colonna);
    [["furia", 90, "#E0332B"], ["rabbia", 190, "#F28C28"], ["fastidio", 290, "#E2B100"]].forEach(([t, y, c]) => {
      g.append(s("line", { x1: 630, x2: 660, y1: y, y2: y, stroke: INCHIOSTRO, "stroke-width": 4 }));
      const e = etichetta(720, y + 9, t, 26);
      e.setAttribute("fill", c);
      g.append(e);
    });
    svg.append(g);
    return { colonna, h: 0.1 };
  },
  anima(k, t, v, o) {
    const meta = LIVELLI_TERMO[k];
    o.h = movimentoRidotto() ? meta : o.h + (meta - o.h) * 0.04;
    const alto = 20 + o.h * 300;
    o.colonna.setAttribute("y", (360 - alto).toFixed(1));
    o.colonna.setAttribute("height", (alto + 20).toFixed(1));
    o.colonna.setAttribute("fill", o.h > 0.75 ? "#E0332B" : o.h > 0.45 ? "#F28C28" : "#E2B100");
  }
});

/* ---------- analisi grammaticale e analisi logica ---------- */
// La frase in riquadri; a ogni passo alcune parole (o gruppi) si colorano e ricevono il loro nome sotto.
function fraseAnalizzata(pezzi, colori) {
  return {
    crea(svg) {
      svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
      const pieno = pezzi.map(p => p.t.length * 24 + 34), spazio = 14;
      const scala = Math.min(1, (760 - spazio * (pezzi.length - 1)) / pieno.reduce((a, b) => a + b, 0));
      const largo = pieno.map(l => l * scala);
      let x = (800 - largo.reduce((a, b) => a + b, 0) - spazio * (pezzi.length - 1)) / 2;
      const box = pezzi.map((p, i) => {
        const r = s("rect", { x, y: 130, width: largo[i], height: 80, rx: 14, fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 3 });
        const g = s("g", {}, r, scritta(x + largo[i] / 2, 170 + 14 * scala, p.t, { "font-size": Math.round(40 * scala), "font-weight": 800, fill: INCHIOSTRO }));
        const nome = nascosto(etichetta(x + largo[i] / 2, 262, "", 24));
        const dom = nascosto(etichetta(x + largo[i] / 2, 110, "", 24));
        svg.append(g, nome, dom);
        x += largo[i] + spazio;
        return { r, nome, dom };
      });
      return {
        vai(k) {
          box.forEach((b, i) => {
            const v = pezzi[i].passi.find(q => q[0] <= k && (q[1] === undefined || k <= q[1]));
            b.r.setAttribute("fill", v ? colori[v[2]] : "#fff");
            b.nome.textContent = v ? v[2] : "";
            vedi(b.nome, !!v);
            b.dom.textContent = v && v[3] ? v[3] : "";
            vedi(b.dom, !!(v && v[3]));
          });
        },
        ferma() {}
      };
    }
  };
}
const COLORI_GRAMMATICA = { articolo: "#FFE08A", nome: "#9FD3FF", aggettivo: "#B8E6B0", verbo: "#FFB3A7" };
// [dal passo, al passo (facoltativo), nome, domanda]
const ANALISI_GRAMMATICALE = Object.assign(fraseAnalizzata([
  { t: "Il", passi: [[2, undefined, "articolo"]] },
  { t: "gatto", passi: [[1, undefined, "nome"]] },
  { t: "nero", passi: [[3, undefined, "aggettivo"]] },
  { t: "mangia", passi: [[4, undefined, "verbo"]] },
  { t: "la", passi: [[2, undefined, "articolo"]] },
  { t: "pappa", passi: [[1, undefined, "nome"]] }
], COLORI_GRAMMATICA), {
  passi: [
    "L'analisi grammaticale guarda le parole una per una e dice che tipo di parola è ciascuna.",
    "Il nome indica una persona, un animale o una cosa. Gatto e pappa sono nomi.",
    "L'articolo sta davanti al nome: il, lo, la, i, gli, le, un, uno, una. Qui gli articoli sono il e la.",
    "L'aggettivo dice com'è il nome. Nero dice com'è il gatto.",
    "Il verbo dice che cosa si fa o che cosa succede. Mangia è il verbo.",
    "Ogni parola ha il suo nome. Questa è l'analisi grammaticale."
  ]
});
const COLORI_LOGICA = { soggetto: "#9FD3FF", predicato: "#FFB3A7", "complemento oggetto": "#B8E6B0" };
const ANALISI_LOGICA = Object.assign(fraseAnalizzata([
  { t: "Il gatto nero", passi: [[2, undefined, "soggetto", "chi?"]] },
  { t: "mangia", passi: [[1, undefined, "predicato", "che cosa fa?"]] },
  { t: "la pappa", passi: [[3, undefined, "complemento oggetto", "che cosa?"]] }
], COLORI_LOGICA), {
  passi: [
    "L'analisi logica guarda i gruppi di parole e dice che compito ha ogni gruppo nella frase.",
    "Prima si cerca il verbo: mangia. È il predicato, dice che cosa fa il soggetto.",
    "Poi si chiede: chi mangia? Il gatto nero. Questo gruppo è il soggetto.",
    "Poi si chiede: mangia che cosa? La pappa. È il complemento oggetto.",
    "L'analisi grammaticale guarda le singole parole. L'analisi logica guarda i gruppi di parole e il loro compito."
  ]
});

/* ---------- maiuscolo e minuscolo ---------- */
// La stessa lettera in due modi: la maiuscola (grande) e la minuscola (piccola, quella dei libri).
const letteraGrande = (t, x, y, misura, colore) => s("text", { x, y, "text-anchor": "middle", "font-size": misura, "font-weight": 700,
  fill: colore || "#1D2329", "font-family": "Lettura, system-ui, sans-serif" }, t);
// una maiuscola e la sua minuscola, una accanto all'altra (dx = quanto stanno lontane dal centro)
const coppiaLettere = (M, m, x, y, misura, dx) => s("g", {},
  letteraGrande(M, x - (dx || 40), y, misura, "#1E6B52"), letteraGrande(m, x + (dx || 40), y, misura, "#E0332B"));

const MAIUSCOLO_MINUSCOLO = {
  passi: [
    "Ogni lettera si scrive in due modi: la maiuscola, grande, e la minuscola, piccola. Sono la stessa lettera.",
    "Nei libri le parole si scrivono quasi tutte con le minuscole. La maiuscola si usa all'inizio della frase e per i nomi di persone e di luoghi.",
    "Alcune minuscole sono uguali alla maiuscola, solo più piccole: la c, la o, la s, la u, la v, la w, la x, la z.",
    "Altre cambiano un po' la forma: la a, la e, la m, la n, la r, la t. Queste si imparano una per una.",
    "Altre lettere hanno un'asta che sale, come la b, la d, la f, la h, la k, la l. Altre hanno una coda che scende, come la g, la j, la p, la q, la y. La i ha il puntino.",
    "L'alfabeto italiano ha 21 lettere, in quest'ordine. La j, la k, la w, la x e la y si usano nelle parole straniere."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const g0 = nascosto(s("g", {}, letteraGrande("A", 250, 250, 200, "#1E6B52"), letteraGrande("=", 400, 240, 90),
      letteraGrande("a", 550, 250, 200, "#E0332B"), etichetta(400, 360, "la stessa lettera", 34)));
    const g1 = nascosto(s("g", {}, letteraGrande("A", 200, 240, 190, "#1E6B52"), etichetta(200, 330, "maiuscola", 32),
      letteraGrande("a", 600, 240, 190, "#E0332B"), etichetta(600, 330, "minuscola", 32),
      etichetta(400, 400, "nei libri quasi tutto è in minuscolo", 28)));
    const g2 = nascosto(s("g", {}, etichetta(400, 60, "uguali, solo più piccole", 32),
      [["C", "c"], ["O", "o"], ["S", "s"], ["U", "u"]].map(([M, m], i) => coppiaLettere(M, m, 120 + i * 190, 185, 130, 46)),
      [["V", "v"], ["W", "w"], ["X", "x"], ["Z", "z"]].map(([M, m], i) => coppiaLettere(M, m, 120 + i * 190, 355, 130, 46))));
    const g3 = nascosto(s("g", {}, etichetta(400, 60, "cambiano un po' la forma", 32),
      [["A", "a"], ["E", "e"], ["M", "m"]].map(([M, m], i) => coppiaLettere(M, m, 135 + i * 270, 200, 120, 58)),
      [["N", "n"], ["R", "r"], ["T", "t"]].map(([M, m], i) => coppiaLettere(M, m, 135 + i * 270, 350, 120, 58))));
    const g4 = nascosto(s("g", {}, etichetta(400, 70, "asta che sale", 30),
      ["b", "d", "f", "h", "k", "l"].map((t, i) => letteraGrande(t, 110 + i * 120, 190, 130)),
      ["g", "j", "p", "q", "y"].map((t, i) => letteraGrande(t, 150 + i * 130, 340, 130)),
      etichetta(400, 425, "coda che scende · la i ha il puntino", 28)));
    const g5 = nascosto(s("g", {}, etichetta(400, 60, "21 lettere italiane", 32),
      "a b c d e f g h i l m".split(" ").map((t, i) => letteraGrande(t, 70 + i * 66, 165, 80)),
      "n o p q r s t u v z".split(" ").map((t, i) => letteraGrande(t, 103 + i * 66, 290, 80)),
      "j k w x y".split(" ").map((t, i) => letteraGrande(t, 280 + i * 60, 385, 80, "#8A949B")),
      etichetta(400, 425, "j, k, w, x, y: parole straniere", 28)));
    const gruppi = [g0, g1, g2, g3, g4, g5];
    svg.append(...gruppi);
    return { vai(k) { gruppi.forEach((g, i) => vedi(g, i === k)); }, ferma() {} };
  }
};

/* ---------- le righe: la quadrilinea ---------- */
// Il foglio a quattro righe: le lettere con l'asta salgono alla prima, le piccole stanno nel mezzo, le code scendono alla quarta.
const QUADRILINEA = {
  passi: [
    "Per scrivere si usa un foglio a quattro righe: si chiama quadrilinea. Le righe si contano dall'alto in basso.",
    "La prima riga è la più alta. Qui arrivano le lettere con l'asta che sale, come la b, la d, la l.",
    "Tra la seconda e la terza riga stanno le lettere piccole, come la a, la e, la o: è la parte che conta di più.",
    "La terza riga è la base: le lettere piccole poggiano sopra di lei.",
    "La quarta riga è la più bassa. Qui scende la coda delle lettere come la g, la p, la q, la y."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const Y = { 1: 120, 2: 178, 3: 290, 4: 343 };
    const riga = (n, colore, spessore) => s("line", { x1: 60, x2: 740, y1: Y[n], y2: Y[n], stroke: colore || "#9AA7AE", "stroke-width": spessore || 3 });
    const numeri = [1, 2, 3, 4].map(n => scritta(28, Y[n] + 9, String(n), { "font-size": 26, "font-weight": 800, fill: "#4A5560" }));
    svg.append(s("g", {}, [1, 2, 3, 4].map(n => riga(n)), numeri));
    const lettere = (testi, xs) => testi.map((t, i) => letteraGrande(t, xs[i], 290, 230));
    const fascia = () => s("rect", { x: 60, y: Y[2], width: 680, height: Y[3] - Y[2], fill: "#1E6B52", opacity: 0.14 });
    const g0 = nascosto(etichetta(400, 75, "quadrilinea: quattro righe", 32));
    const g1 = nascosto(s("g", {}, riga(1, "#E0332B", 6), lettere(["b", "d", "l"], [160, 390, 620]),
      etichetta(400, 410, "la prima riga, la più alta", 28)));
    const g2 = nascosto(s("g", {}, fascia(), lettere(["a", "e", "o"], [160, 390, 620]),
      etichetta(400, 410, "tra la seconda e la terza riga", 28)));
    const g3 = nascosto(s("g", {}, fascia(), riga(3, "#2B7FC4", 6), lettere(["a", "e", "o"], [160, 390, 620]),
      etichetta(400, 410, "la terza riga: la base", 28)));
    const g4 = nascosto(s("g", {}, riga(4, "#E0332B", 6), lettere(["g", "p", "q", "y"], [120, 300, 480, 660]),
      etichetta(400, 410, "la quarta riga, la più bassa", 28)));
    const gruppi = [g0, g1, g2, g3, g4];
    svg.append(...gruppi);
    return { vai(k) { gruppi.forEach((g, i) => vedi(g, i === k)); }, ferma() {} };
  }
};

/* ---------- inglese: a o an, i pronomi, -ing ---------- */
const parolaEn = (x, y, testo, misura, colore) => s("text", { x, y, "text-anchor": "middle", "font-size": misura || 44, "font-weight": 800,
  fill: colore || "#1D2329", "font-family": "Lettura, system-ui, sans-serif" }, testo);
// una parola con l'inizio (o la fine) in rosso: «a» + cat, «an» + apple, read + «ing»
const dueColori = (x, y, nero, rosso, misura, rossoPrima) => s("text", { x, y, "text-anchor": "middle", "font-size": misura || 44, "font-weight": 800,
  "font-family": "Lettura, system-ui, sans-serif", fill: "#1D2329" },
  rossoPrima ? [s("tspan", { fill: "#E0332B" }, rosso), nero] : [nero, s("tspan", { fill: "#E0332B" }, rosso)]);
const scena3 = (voci, y) => voci.map(([id, testo, rosso, rossoPrima], i) => s("g", {},
  immagine(id, 95 + i * 230, y, 150), dueColori(170 + i * 230, y + 205, testo, rosso, 40, rossoPrima)));

const A_AN = {
  passi: [
    "In inglese «un» e «una» si dicono a oppure an. Quale si usa dipende dal suono con cui comincia la parola dopo.",
    "Si usa a davanti a una parola che comincia con il suono di una consonante: a cat, a dog, a banana.",
    "Si usa an davanti a una parola che comincia con il suono di una vocale: an apple, an egg, an owl.",
    "Conta il suono, non la lettera: an hour, perché la h non si pronuncia; a uniform, perché comincia con il suono «iu»."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const g0 = nascosto(s("g", {}, dueColori(260, 230, "", "a", 150, true), parolaEn(400, 215, "oppure", 36, "#4A5560"), dueColori(540, 230, "", "an", 150, true),
      etichetta(400, 340, "un, una", 34)));
    const g1 = nascosto(s("g", {}, scena3([[2406, " cat", "a ", true], [2517, " dog", "a ", true], [2530, " banana", "a ", true]], 70)));
    const g2 = nascosto(s("g", {}, scena3([[2462, "apple", "an ", true], [2427, "egg", "an ", true], [2671, "owl", "an ", true]], 70)));
    const g3 = nascosto(s("g", {}, dueColori(230, 200, "hour", "an ", 70, true), etichetta(230, 260, "la h non si sente", 26),
      dueColori(570, 200, "uniform", "a ", 70, true), etichetta(570, 260, "si sente «iu»", 26)));
    const gruppi = [g0, g1, g2, g3];
    svg.append(...gruppi);
    return { vai(k) { gruppi.forEach((g, i) => vedi(g, i === k)); }, ferma() {} };
  }
};

const PRONOMI_EN = {
  passi: [
    "Al posto del nome si possono usare parole brevi: I, you, he, she, it, we, they.",
    "He si usa per un maschio, she per una femmina: Tom diventa he, Anna diventa she.",
    "It si usa per un animale o una cosa: il gatto diventa it, la palla diventa it.",
    "They si usa per più persone, animali o cose: Tom e Anna diventano they. I vuol dire io, we vuol dire noi, you vuol dire tu oppure voi."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const freccia = (x, y) => parolaEn(x, y, "→", 54, "#4A5560");
    const g0 = nascosto(s("g", {}, ["I", "you", "he", "she", "it", "we", "they"].map((t, i) => parolaEn(90 + i * 104, 240, t, 56, i % 2 ? "#E0332B" : "#1E6B52"))));
    const g1 = nascosto(s("g", {}, parolaEn(190, 170, "Tom", 60), freccia(330, 170), parolaEn(450, 170, "he", 70, "#E0332B"),
      parolaEn(190, 330, "Anna", 60), freccia(330, 330), parolaEn(450, 330, "she", 70, "#E0332B")));
    const g2 = nascosto(s("g", {}, immagine(2406, 120, 70, 140), freccia(330, 150), parolaEn(450, 160, "it", 70, "#E0332B"),
      immagine(3241, 120, 240, 140), freccia(330, 320), parolaEn(450, 330, "it", 70, "#E0332B")));
    const g3 = nascosto(s("g", {}, parolaEn(250, 150, "Tom and Anna", 52), freccia(470, 150), parolaEn(580, 155, "they", 70, "#E0332B"),
      parolaEn(160, 320, "I = io", 44), parolaEn(400, 320, "we = noi", 44), parolaEn(640, 320, "you = tu, voi", 40)));
    const gruppi = [g0, g1, g2, g3];
    svg.append(...gruppi);
    return { vai(k) { gruppi.forEach((g, i) => vedi(g, i === k)); }, ferma() {} };
  }
};

const ING_EN = {
  passi: [
    "Per dire che cosa sta succedendo adesso, in inglese si usa am, is oppure are, e poi il verbo con -ing.",
    "A molti verbi si aggiunge solo -ing: read diventa reading, eat diventa eating, sing diventa singing.",
    "Così: I am eating, she is reading, they are singing.",
    "Attenzione: run diventa running e swim diventa swimming, con la consonante doppia; dance diventa dancing, senza la e."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const g0 = nascosto(s("g", {}, parolaEn(400, 160, "am · is · are", 60, "#1E6B52"), parolaEn(400, 240, "+", 60, "#4A5560"), dueColori(400, 330, "verbo", "-ing", 64)));
    const g1 = nascosto(s("g", {}, [["read", "reading"], ["eat", "eating"], ["sing", "singing"]].map(([a, b], i) => s("g", {},
      parolaEn(220, 140 + i * 110, a, 52), parolaEn(380, 140 + i * 110, "→", 50, "#4A5560"), dueColori(560, 140 + i * 110, b.slice(0, -3), "ing", 56)))));
    const g2 = nascosto(s("g", {}, [["I am eat", "ing."], ["She is read", "ing."], ["They are sing", "ing."]].map(([a, b], i) =>
      dueColori(400, 140 + i * 110, a, b, 56))));
    const g3 = nascosto(s("g", {}, immagine(2719, 40, 120, 160),
      dueColori(470, 140, "run", "ning", 52), dueColori(470, 240, "swim", "ming", 52), dueColori(470, 340, "danc", "ing", 52),
      etichetta(700, 140, "nn", 30), etichetta(700, 240, "mm", 30), etichetta(700, 340, "senza e", 26)));
    const gruppi = [g0, g1, g2, g3];
    svg.append(...gruppi);
    return { vai(k) { gruppi.forEach((g, i) => vedi(g, i === k)); }, ferma() {} };
  }
};

/* ---------- un'ottava di pianoforte: si tocca un tasto e compare il nome della nota ---------- */
// I tasti funzionano in tutti i passi, con il mouse e con il dito. Il suono è un'onda semplice con lo
// smorzamento, fatta dal browser: niente file da scaricare.
const NOTE_BIANCHE = [["do", 261.63], ["re", 293.66], ["mi", 329.63], ["fa", 349.23], ["sol", 392.0], ["la", 440.0], ["si", 493.88], ["do", 523.25]];
const NOTE_NERE = [[0, "do♯ / re♭", 277.18], [1, "re♯ / mi♭", 311.13], [3, "fa♯ / sol♭", 369.99], [4, "sol♯ / la♭", 415.3], [5, "la♯ / si♭", 466.16]];
let contestoAudio = null;
function suonaNota(freq) {
  // timbro da pianoforte semplice: la fondamentale più cinque armoniche, ognuna si spegne più in fretta
  // della precedente, e un filtro che chiude piano piano come le corde dopo il colpo del martelletto.
  try {
    contestoAudio = contestoAudio || new (window.AudioContext || window.webkitAudioContext)();
    const c = contestoAudio, t = c.currentTime;
    const uscita = c.createGain(), filtro = c.createBiquadFilter();
    filtro.type = "lowpass";
    filtro.frequency.setValueAtTime(Math.min(freq * 10, 9000), t);
    filtro.frequency.exponentialRampToValueAtTime(Math.max(freq * 2, 600), t + 1.2);
    uscita.gain.value = 0.32;
    filtro.connect(uscita); uscita.connect(c.destination);
    const armoniche = [[1, 1, 2.2], [2, 0.55, 1.4], [3, 0.3, 0.9], [4, 0.18, 0.6], [5, 0.1, 0.45], [6, 0.06, 0.35]];
    for (const [n, forza, durata] of armoniche) {
      const o = c.createOscillator(), g = c.createGain();
      o.type = "sine";
      o.frequency.value = freq * n * (1 + 0.0004 * n * n);   // le corde vere sono un filo «stirate» verso l'alto
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(forza, t + 0.004);
      g.gain.exponentialRampToValueAtTime(forza * 0.4, t + 0.12);
      g.gain.exponentialRampToValueAtTime(0.0001, t + durata);
      o.connect(g); g.connect(filtro);
      o.start(t); o.stop(t + durata + 0.05);
    }
  } catch (e) { /* senza audio si vede comunque il nome */ }
}
const TASTIERA = {
  passi: [
    "Questa è un'ottava del pianoforte: otto tasti bianchi, dal do al do più acuto. Tocca un tasto: compare il nome della nota.",
    "I tasti bianchi si chiamano do, re, mi, fa, sol, la, si. Poi si ricomincia con il do, più acuto.",
    "I tasti neri stanno a gruppi: due e poi tre. Il do è il tasto bianco subito prima dei due tasti neri.",
    "Andando verso destra i suoni diventano più acuti, verso sinistra più gravi. Ora prova tu: tocca i tasti e leggi le note."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const X0 = 80, L = 80, Y = 120, H = 270, LN = 50, HN = 170;
    const nome = scritta(400, 78, "", { "font-size": 56, "font-weight": 800, fill: "#1E6B52" });
    const bianchi = NOTE_BIANCHE.map(([n, f], i) => {
      const r = s("rect", { x: X0 + i * L, y: Y, width: L, height: H, rx: 6, fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 3, style: "cursor:pointer" });
      return { r, n, f, i };
    });
    const nomiBianchi = nascosto(s("g", {}, NOTE_BIANCHE.map(([n], i) => etichetta(X0 + i * L + L / 2, Y + H - 22, n, 24))));
    const neri = NOTE_NERE.map(([dopo, n, f]) => {
      const r = s("rect", { x: X0 + (dopo + 1) * L - LN / 2, y: Y, width: LN, height: HN, rx: 5, fill: INCHIOSTRO, style: "cursor:pointer" });
      return { r, n, f };
    });
    const gruppi = nascosto(s("g", {},
      s("rect", { x: X0 + L - LN / 2 - 8, y: Y - 14, width: L + LN + 16, height: 10, rx: 5, fill: "#2F6FD6" }),
      s("rect", { x: X0 + 4 * L - LN / 2 - 8, y: Y - 14, width: 2 * L + LN + 16, height: 10, rx: 5, fill: "#E0332B" }),
      etichetta(X0 + 1.5 * L, Y + H + 40, "2 neri", 22), etichetta(X0 + 5 * L, Y + H + 40, "3 neri", 22)));
    const freccia = nascosto(s("g", {},
      s("path", { d: `M${X0 + 20},${Y + H + 32} H${X0 + 8 * L - 20}`, stroke: "#1E6B52", "stroke-width": 5, fill: "none" }),
      s("path", { d: `M${X0 + 8 * L - 34},${Y + H + 20} L${X0 + 8 * L - 18},${Y + H + 32} L${X0 + 8 * L - 34},${Y + H + 44}`, stroke: "#1E6B52", "stroke-width": 5, fill: "none" }),
      etichetta(X0 + 70, Y + H + 62, "grave", 20), etichetta(X0 + 8 * L - 70, Y + H + 62, "acuto", 20)));
    svg.append(nome, ...bianchi.map(b => b.r), nomiBianchi, ...neri.map(n => n.r), gruppi, freccia);
    let spegni = null;
    function premi(tasto, colore) {
      nome.textContent = tasto.n;
      suonaNota(tasto.f);
      const prima = tasto.r.getAttribute("fill");
      tasto.r.setAttribute("fill", colore);
      clearTimeout(tasto.timer);
      tasto.timer = setTimeout(() => tasto.r.setAttribute("fill", prima), 350);
    }
    bianchi.forEach(b => b.r.addEventListener("pointerdown", e => { e.preventDefault(); premi(b, "#FFD23F"); }));
    neri.forEach(n => n.r.addEventListener("pointerdown", e => { e.preventDefault(); premi(n, "#2F6FD6"); }));
    svg.style.touchAction = "manipulation";
    return {
      vai(k) {
        if (spegni) { clearTimeout(spegni); spegni = null; }
        vedi(nomiBianchi, k === 1 || k === 2);
        vedi(gruppi, k === 2);
        vedi(freccia, k === 3);
        bianchi[0].r.setAttribute("fill", k === 2 ? "#FFE58A" : "#fff");
        bianchi[7].r.setAttribute("fill", k === 2 ? "#FFE58A" : "#fff");
        nome.textContent = k === 2 ? "do" : "";
      },
      ferma() { if (spegni) clearTimeout(spegni); }
    };
  }
};

/* ---------- suona con me: il tasto giusto si illumina, una nota alla volta ---------- */
// Melodie della tradizione, libere da diritti, tutte dentro un'ottava sui tasti bianchi
// (0 = do, 1 = re, 2 = mi, 3 = fa, 4 = sol, 5 = la, 6 = si, 7 = do acuto).
// Un tasto sbagliato suona lo stesso e non conta come errore: si aspetta il tasto illuminato.
const MELODIE = [
  ["Inno alla gioia", [2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 2, 1, 1, 2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 1, 0, 0]],
  ["Brilla brilla stellina", [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0, 4, 4, 3, 3, 2, 2, 1, 4, 4, 3, 3, 2, 2, 1, 0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0]],
  ["Jingle Bells", [2, 2, 2, 2, 2, 2, 2, 4, 0, 1, 2, 3, 3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 2, 1, 4, 2, 2, 2, 2, 2, 2, 2, 4, 0, 1, 2, 3, 3, 3, 3, 3, 2, 2, 2, 4, 4, 3, 1, 0]],
  ["Al chiaro di luna", [0, 0, 0, 1, 2, 1, 0, 2, 1, 1, 0, 0, 0, 0, 1, 2, 1, 0, 2, 1, 1, 0]],
  ["Maria aveva un agnellino", [2, 1, 0, 1, 2, 2, 2, 1, 1, 1, 2, 4, 4, 2, 1, 0, 1, 2, 2, 2, 2, 1, 1, 2, 1, 0]],
  ["Il ponte di Londra", [4, 5, 4, 3, 2, 3, 4, 1, 2, 3, 2, 3, 4, 4, 5, 4, 3, 2, 3, 4, 1, 4, 2, 0]]
];
const SUONA = {
  passi: [
    "Suoniamo insieme! Il tasto da premere si illumina di giallo e sopra compare il nome della nota. Prova: tocca il tasto illuminato.",
    "Inno alla gioia. Tocca il tasto giallo, una nota alla volta.",
    "Brilla brilla stellina. Tocca il tasto giallo, una nota alla volta.",
    "Jingle Bells. Tocca il tasto giallo, una nota alla volta.",
    "Al chiaro di luna. Tocca il tasto giallo, una nota alla volta.",
    "Maria aveva un agnellino. Tocca il tasto giallo, una nota alla volta.",
    "Il ponte di Londra. Tocca il tasto giallo, una nota alla volta."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const X0 = 80, L = 80, Y = 150, H = 250, LN = 50, HN = 155;
    const titolo = scritta(400, 50, "", { "font-size": 30, "font-weight": 800, fill: "#5B6670" });
    const nome = scritta(400, 112, "", { "font-size": 52, "font-weight": 800, fill: "#1E6B52" });
    const avanzamento = s("rect", { x: X0, y: Y + H + 22, width: 0, height: 10, rx: 5, fill: "#2E9E5B" });
    const binario = s("rect", { x: X0, y: Y + H + 22, width: 8 * L, height: 10, rx: 5, fill: "#E5DFD2" });
    const bianchi = NOTE_BIANCHE.map(([n, f], i) => ({ n, f, i, r: s("rect", { x: X0 + i * L, y: Y, width: L, height: H, rx: 6, fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 3, style: "cursor:pointer" }) }));
    const neri = NOTE_NERE.map(([dopo, n, f]) => ({ n, f, r: s("rect", { x: X0 + (dopo + 1) * L - LN / 2, y: Y, width: LN, height: HN, rx: 5, fill: INCHIOSTRO, style: "cursor:pointer" }) }));
    const nomiBianchi = s("g", {}, NOTE_BIANCHE.map(([n], i) => etichetta(X0 + i * L + L / 2, Y + H - 20, n, 22)));
    svg.append(titolo, nome, ...bianchi.map(b => b.r), nomiBianchi, ...neri.map(n => n.r), binario, avanzamento);
    svg.style.touchAction = "manipulation";
    let brano = null, pos = 0, finito = false;
    function colora() {
      bianchi.forEach(b => b.r.setAttribute("fill", "#fff"));
      if (!brano || finito) return;
      const k = brano[1][pos];
      bianchi[k].r.setAttribute("fill", "#FFD23F");
      nome.textContent = NOTE_BIANCHE[k][0];
      avanzamento.setAttribute("width", (8 * L * pos / brano[1].length).toFixed(1));
    }
    function lampo(tasto, colore, dopo) {
      tasto.r.setAttribute("fill", colore);
      clearTimeout(tasto.timer);
      tasto.timer = setTimeout(dopo, 220);
    }
    bianchi.forEach(b => b.r.addEventListener("pointerdown", e => {
      e.preventDefault();
      suonaNota(b.f);
      if (!brano) { lampo(b, "#FFD23F", colora); nome.textContent = b.n; return; }
      if (finito) { finito = false; pos = 0; colora(); return; }
      if (b.i !== brano[1][pos]) { lampo(b, "#F3C3BE", colora); return; }   // tasto diverso: suona, e si aspetta quello giallo
      pos++;
      if (pos >= brano[1].length) {
        finito = true;
        avanzamento.setAttribute("width", 8 * L);
        nome.textContent = "Bravo! Fine";
        lampo(b, "#9BE3B8", colora);
        return;
      }
      lampo(b, "#9BE3B8", colora);
    }));
    neri.forEach(n => n.r.addEventListener("pointerdown", e => {
      e.preventDefault();
      suonaNota(n.f);
      n.r.setAttribute("fill", "#2F6FD6");
      clearTimeout(n.timer);
      n.timer = setTimeout(() => n.r.setAttribute("fill", INCHIOSTRO), 220);
    }));
    return {
      vai(k) {
        brano = k === 0 ? null : MELODIE[k - 1];
        pos = 0; finito = false;
        titolo.textContent = brano ? brano[0] : "";
        nome.textContent = "";
        avanzamento.setAttribute("width", 0);
        vedi(binario, !!brano); vedi(avanzamento, !!brano);
        if (k === 0) {
          bianchi.forEach(b => b.r.setAttribute("fill", "#fff"));
          bianchi[0].r.setAttribute("fill", "#FFD23F");
          nome.textContent = "do";
        } else colora();
      },
      ferma() {}
    };
  }
};

/* ---------- moltiplicare e dividere: salti, raddoppi, per 10, a pezzi ---------- */
// un piccolo regista: passi a tempo che si possono fermare quando si cambia passo
function regista() {
  let t = [];
  return {
    dopo(ms, fn) { t.push(setTimeout(fn, movimentoRidotto() ? 0 : ms)); },
    pulisci() { t.forEach(clearTimeout); t = []; }
  };
}
const numeroGrande = (testo, misura, colore) => s("g", { class: "sp-blocco" },
  scritta(0, 0, testo, { "font-size": misura || 80, "font-weight": 800, fill: colore || INCHIOSTRO, "font-family": "Lettura, system-ui, sans-serif" }));

// La moltiplicazione come salti uguali sulla linea dei numeri, e la divisione come salti all'indietro.
const SALTI_NUMERI = {
  passi: [
    "Sulla linea dei numeri, la moltiplicazione è fatta di salti tutti uguali.",
    "3 × 4: si parte da 0 e si fanno 3 salti da 4. Si arriva a 12. Quindi 3 × 4 = 12.",
    "Dove atterra il canguro? Su 4, 8, 12: sono i numeri della tabellina del 4.",
    "La divisione va al contrario. 12 : 4: da 12 si torna allo 0 con salti da 4. I salti sono 3, quindi 12 : 4 = 3.",
    "Se non si arriva preciso allo 0, quello che avanza è il resto. 14 : 4: 3 salti da 4, e restano 2. 14 : 4 = 3 con resto 2."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const X = n => 60 + n * 42.5, Y = 300;
    svg.append(s("g", {}, s("line", { x1: 40, y1: Y, x2: 760, y2: Y, stroke: INCHIOSTRO, "stroke-width": 4 }),
      Array.from({ length: 17 }, (_, n) => s("g", {}, s("line", { x1: X(n), y1: Y - 10, x2: X(n), y2: Y + 10, stroke: INCHIOSTRO, "stroke-width": 3 }),
        scritta(X(n), Y + 40, String(n), { "font-size": 22, "font-weight": 700, fill: INCHIOSTRO })))));
    const arco = (a, b, colore) => s("path", { d: `M${X(a)} ${Y} Q ${(X(a) + X(b)) / 2} ${Y - 150} ${X(b)} ${Y}`, fill: "none", stroke: colore, "stroke-width": 5,
      "stroke-linecap": "round", pathLength: 1, class: "sp-traccia" });
    const salti = (lista, colore, segno) => lista.map(([a, b]) => ({ arco: arco(a, b, colore),
      scritta: nascosto(etichetta((X(a) + X(b)) / 2, Y - 88, segno, 24)) }));
    const avanti = salti([[0, 4], [4, 8], [8, 12]], "#2B7FC4", "+4");
    const indietro = salti([[12, 8], [8, 4], [4, 0]], "#E0332B", "−4");
    const resto = salti([[14, 10], [10, 6], [6, 2]], "#E0332B", "−4");
    const tutti = [...avanti, ...indietro, ...resto];
    tutti.forEach(x => svg.append(x.arco, x.scritta));
    const cerchi = nascosto(s("g", {}, [4, 8, 12].map(n => s("circle", { cx: X(n), cy: Y + 33, r: 20, fill: "none", stroke: "#2B7FC4", "stroke-width": 4 }))));
    const parentesi = nascosto(s("g", {}, s("path", { d: `M${X(0)} ${Y + 62} L${X(0)} ${Y + 74} L${X(2)} ${Y + 74} L${X(2)} ${Y + 62}`, fill: "none", stroke: "#1E8A4C", "stroke-width": 4 }),
      etichetta(X(1), Y + 104, "resto 2", 24)));
    const scritte = [nascosto(etichetta(400, 70, "salti tutti uguali", 34)), nascosto(etichetta(400, 70, "3 × 4 = 12", 40)), nascosto(etichetta(400, 70, "4, 8, 12…", 40)),
      nascosto(etichetta(400, 70, "12 : 4 = 3", 40)), nascosto(etichetta(400, 70, "14 : 4 = 3   resto 2", 40))];
    const canguro = s("g", { class: "sp-blocco" }, s("circle", { r: 16, fill: "#F2A300", stroke: INCHIOSTRO, "stroke-width": 3 }),
      s("circle", { cx: 5, cy: -4, r: 3, fill: INCHIOSTRO }));
    svg.append(cerchi, parentesi, ...scritte, canguro);
    const r = regista();
    const traccia = (x, si, ritardo) => { x.arco.style.transitionDelay = (ritardo || 0) + "s"; x.arco.style.strokeDashoffset = si ? 0 : 1; vedi(x.scritta, si); };
    return {
      vai(k) {
        r.pulisci();
        tutti.forEach(x => traccia(x, false));
        scritte.forEach((x, i) => vedi(x, i === k));
        vedi(cerchi, k === 2);
        vedi(parentesi, false);
        const fai = (lista, da, arrivi) => {
          mettiA(canguro, X(da), Y - 16);
          lista.forEach((x, i) => r.dopo(500 + i * 900, () => { traccia(x, true); mettiA(canguro, X(arrivi[i]), Y - 16); }));
        };
        if (k === 0) mettiA(canguro, X(0), Y - 16);
        if (k === 1) fai(avanti, 0, [4, 8, 12]);
        if (k === 2) { avanti.forEach(x => traccia(x, true)); mettiA(canguro, X(12), Y - 16); }
        if (k === 3) fai(indietro, 12, [8, 4, 0]);
        if (k === 4) { fai(resto, 14, [10, 6, 2]); r.dopo(3300, () => vedi(parentesi, true)); }
      },
      ferma() { r.pulisci(); }
    };
  }
};

// Le tabelline con i raddoppi: per 2 il doppio, per 4 il doppio del doppio, per 8 ancora, per 5 la metà di per 10.
const RADDOPPI = {
  passi: [
    "Alcune tabelline si ricavano da altre. Per 2 si fa il doppio: 2 × 7 è 7 + 7, cioè 14.",
    "Per 4 si fa il doppio del doppio: le 2 righe si copiano e diventano 4. 4 × 7 = 28, il doppio di 14.",
    "Per 8 si raddoppia ancora: 8 × 7 = 56, il doppio di 28.",
    "Per 5 si fa la metà di 10 volte. 10 × 7 = 70, e la metà di 70 è 35. Quindi 5 × 7 = 35."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const COLORI = ["#E0332B", "#E0332B", "#2B7FC4", "#2B7FC4", "#1E8A4C", "#1E8A4C", "#1E8A4C", "#1E8A4C", "#8E44AD", "#8E44AD"];
    const righe = COLORI.map(c => s("g", { class: "sp-blocco" }, Array.from({ length: 7 }, (_, j) =>
      s("circle", { cx: 140 + j * 32, cy: 0, r: 12, fill: c, stroke: INCHIOSTRO, "stroke-width": 2 }))));
    righe.forEach(g => { g.classList.add("sp-sfuma"); vedi(g, false); });
    const Yr = i => 70 + i * 32;
    const meta = nascosto(s("line", { x1: 110, x2: 400, y1: Yr(4) + 16, y2: Yr(4) + 16, stroke: INCHIOSTRO, "stroke-width": 4, "stroke-dasharray": "10 6" }));
    const scritte = [
      nascosto(s("g", {}, etichetta(600, 140, "2 × 7", 44), etichetta(600, 200, "7 + 7 = 14", 36))),
      nascosto(s("g", {}, etichetta(600, 140, "4 × 7 = 28", 44), etichetta(600, 200, "il doppio di 14", 30))),
      nascosto(s("g", {}, etichetta(600, 140, "8 × 7 = 56", 44), etichetta(600, 200, "il doppio di 28", 30))),
      nascosto(s("g", {}, etichetta(600, 140, "10 × 7 = 70", 40), etichetta(600, 210, "la metà:", 30), etichetta(600, 270, "5 × 7 = 35", 44)))];
    svg.append(...righe, meta, ...scritte);
    const r = regista();
    // le righe nuove partono sopra quelle che copiano e scendono al loro posto
    const copia = (da, a, quante) => {
      for (let i = da; i < a; i++) { righe[i].style.transition = "none"; mettiA(righe[i], 0, Yr(i - quante)); vedi(righe[i], false); }
      r.dopo(60, () => { for (let i = da; i < a; i++) { righe[i].style.transition = ""; vedi(righe[i], true); mettiA(righe[i], 0, Yr(i)); } });
    };
    return {
      vai(k) {
        r.pulisci();
        scritte.forEach((x, i) => vedi(x, i === k));
        vedi(meta, k === 3);
        righe.forEach((g, i) => { g.style.opacity = ""; g.querySelectorAll("circle").forEach(c => c.setAttribute("opacity", 1)); });
        const fino = [2, 4, 8, 10][k];
        righe.forEach((g, i) => { if (i < fino) { mettiA(g, 0, Yr(i)); vedi(g, true); } else vedi(g, false); });
        if (k === 1) copia(2, 4, 2);
        if (k === 2) copia(4, 8, 4);
        if (k === 3) { righe.forEach((g, i) => { g.style.transition = "none"; mettiA(g, 0, Yr(i)); }); r.dopo(40, () => righe.forEach(g => { g.style.transition = ""; }));
          r.dopo(1200, () => righe.forEach((g, i) => { if (i >= 5) g.querySelectorAll("circle").forEach(c => c.setAttribute("opacity", 0.25)); })); }
      },
      ferma() { r.pulisci(); }
    };
  }
};

// Per 10 e per 100 nella tabella delle posizioni: le cifre scivolano a sinistra (e a destra se si divide).
const PER_DIECI = {
  passi: [
    "Questa è la tabella delle posizioni: migliaia, centinaia, decine, unità. Il 23 ha 2 decine e 3 unità.",
    "Per 10 ogni cifra diventa 10 volte più grande: si sposta di un posto a sinistra. Nel posto delle unità, rimasto vuoto, si scrive 0. 23 × 10 = 230.",
    "Per 100 le cifre si spostano di due posti a sinistra, e gli zeri sono due. 23 × 100 = 2300.",
    "Dividere per 10 è il contrario: le cifre si spostano di un posto a destra. 230 : 10 = 23."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const X = [220, 340, 460, 580];
    const nomi = ["migliaia", "centinaia", "decine", "unità"];
    svg.append(s("g", {}, X.map((x, i) => s("g", {},
      s("rect", { x: x - 60, y: 110, width: 120, height: 220, fill: i % 2 ? "#FFF4C2" : "#E3F2EC", stroke: INCHIOSTRO, "stroke-width": 2 }),
      scritta(x, 145, nomi[i], { "font-size": 16, "font-weight": 800, fill: INCHIOSTRO })))));
    const due = numeroGrande("2", 96), tre = numeroGrande("3", 96);
    const zero1 = numeroGrande("0", 96, "#E0332B"), zero2 = numeroGrande("0", 96, "#E0332B");
    [zero1, zero2].forEach(z => { z.classList.add("sp-sfuma"); vedi(z, false); });
    const Yc = 275;
    const scritte = [nascosto(etichetta(400, 70, "23", 44)), nascosto(etichetta(400, 70, "23 × 10 = 230", 40)),
      nascosto(etichetta(400, 70, "23 × 100 = 2300", 40)), nascosto(etichetta(400, 70, "230 : 10 = 23", 40))];
    const freccia = (verso, testo) => nascosto(s("g", {}, etichetta(400, 395, (verso < 0 ? "← " : "") + testo + (verso > 0 ? " →" : ""), 30)));
    const frecce = [null, freccia(-1, "un posto a sinistra"), freccia(-1, "due posti a sinistra"), freccia(1, "un posto a destra")];
    svg.append(due, tre, zero1, zero2, ...scritte, ...frecce.filter(Boolean));
    const r = regista();
    const metti = (n, i, subito) => { if (subito) n.style.transition = "none"; mettiA(n, X[i], Yc); if (subito) r.dopo(30, () => { n.style.transition = ""; }); };
    return {
      vai(k) {
        r.pulisci();
        scritte.forEach((x, i) => vedi(x, i === k));
        frecce.forEach((x, i) => x && vedi(x, i === k));
        vedi(zero1, false); vedi(zero2, false);
        if (k === 0) { metti(due, 2, true); metti(tre, 3, true); }
        if (k === 1) { metti(due, 2, true); metti(tre, 3, true); r.dopo(600, () => { metti(due, 1); metti(tre, 2); });
          r.dopo(1600, () => { metti(zero1, 3, true); vedi(zero1, true); }); }
        if (k === 2) { metti(due, 2, true); metti(tre, 3, true); r.dopo(600, () => { metti(due, 0); metti(tre, 1); });
          r.dopo(1600, () => { metti(zero1, 2, true); metti(zero2, 3, true); vedi(zero1, true); vedi(zero2, true); }); }
        if (k === 3) { metti(due, 1, true); metti(tre, 2, true); metti(zero1, 3, true); vedi(zero1, true);
          r.dopo(800, () => vedi(zero1, false)); r.dopo(1300, () => { metti(due, 2); metti(tre, 3); }); }
      },
      ferma() { r.pulisci(); }
    };
  }
};

// La divisione a pezzi: si tolgono gruppi grandi (10 gruppi alla volta), poi quelli che restano.
const DIVISIONE_PEZZI = {
  passi: [
    "Una divisione grande si può fare a pezzi. 72 : 3 vuol dire: quanti gruppi da 3 ci sono in 72?",
    "Prendo subito 10 gruppi da 3: sono 30. Di 72 ne restano 42.",
    "Prendo altri 10 gruppi da 3: altri 30. Ne restano 12.",
    "12 sono 4 gruppi da 3, perché 4 × 3 = 12. Non resta niente.",
    "In tutto i gruppi sono 10 + 10 + 4 = 24. Quindi 72 : 3 = 24."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const U = 9, X0 = 76, Y0 = 190, H = 70;
    svg.append(s("rect", { x: X0, y: Y0, width: 72 * U, height: H, fill: "#fff", stroke: INCHIOSTRO, "stroke-width": 3, rx: 6 }),
      etichetta(X0 + 36 * U, Y0 - 24, "72", 34));
    const pezzo = (da, quanti, colore, testo, sotto) => {
      const g = s("g", { class: "sp-blocco" }, s("rect", { x: X0 + da * U, y: Y0, width: quanti * U, height: H, fill: colore, stroke: INCHIOSTRO, "stroke-width": 2 }),
        Array.from({ length: quanti / 3 - 1 }, (_, j) => s("line", { x1: X0 + (da + 3 * (j + 1)) * U, x2: X0 + (da + 3 * (j + 1)) * U, y1: Y0 + 8, y2: Y0 + H - 8, stroke: "#fff", "stroke-width": 2 })),
        etichetta(X0 + (da + quanti / 2) * U, Y0 + H + (sotto || 40), testo, 22));
      g.classList.add("sp-sfuma");
      return g;
    };
    const pezzi = [pezzo(0, 30, "#2B7FC4", "10 gruppi = 30"), pezzo(30, 30, "#1E8A4C", "10 gruppi = 30"), pezzo(60, 12, "#F2A300", "4 gruppi = 12", 72)];
    const restano = [null, "restano 42", "restano 12", "non resta niente"].map(t => t && nascosto(etichetta(400, 110, t, 34)));
    const finale = nascosto(s("g", {}, etichetta(400, 380, "10 + 10 + 4 = 24", 40), etichetta(400, 430, "72 : 3 = 24", 40)));
    svg.append(...pezzi, ...restano.filter(Boolean), finale);
    const r = regista();
    return {
      vai(k) {
        r.pulisci();
        pezzi.forEach((p, i) => {
          if (i + 1 < k || (k === 4)) { mettiA(p, 0, 0); vedi(p, true); }
          else if (i + 1 === k) { p.style.transition = "none"; mettiA(p, 0, -120); vedi(p, false);
            r.dopo(60, () => { p.style.transition = ""; vedi(p, true); mettiA(p, 0, 0); }); }
          else vedi(p, false);
        });
        restano.forEach((x, i) => x && vedi(x, i === k));
        vedi(finale, k === 4);
      },
      ferma() { r.pulisci(); }
    };
  }
};

/* ---------- scienze: le unità di misura e le equivalenze ---------- */
const MISURE = {
  passi: [
    "Misurare vuol dire confrontare con un'unità di misura: si conta quante volte ci sta.",
    "Se ognuno misura con il suo piede, le misure non tornano: un piede grande ci sta 4 volte, uno piccolo 6. Per questo si usano unità uguali per tutti.",
    "Ogni cosa si misura con la sua unità. La lunghezza in metri (m), il peso in chilogrammi (kg) e grammi (g), quanto liquido ci sta in un recipiente, la capacità, in litri (l).",
    "Il metro si divide in 10 decimetri (dm). Ogni decimetro si divide in 10 centimetri (cm), e ogni centimetro in 10 millimetri (mm).",
    "Per le distanze lunghe si usa il chilometro (km): un chilometro è lungo 1000 metri."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const r = regista();
    // 0: il righello-unità che salta lungo la matita
    const banco = s("rect", { x: 160, y: 210, width: 480, height: 40, rx: 8, fill: "#C99A5B", stroke: INCHIOSTRO, "stroke-width": 3 });
    const unita = s("g", { class: "sp-blocco" }, s("rect", { width: 96, height: 24, rx: 4, fill: "#2B7FC4", stroke: INCHIOSTRO, "stroke-width": 2 }));
    const conti = Array.from({ length: 5 }, (_, i) => nascosto(etichetta(208 + i * 96, 300, String(i + 1), 30)));
    const g0 = nascosto(s("g", {}, banco, unita, ...conti, etichetta(400, 380, "5 volte", 34)));
    // 1: due piedi diversi
    const piede = (x, y, l) => s("ellipse", { cx: x + l / 2, cy: y, rx: l / 2 - 3, ry: 16, fill: "#F4C7A1", stroke: INCHIOSTRO, "stroke-width": 2 });
    const g1 = nascosto(s("g", {}, s("rect", { x: 160, y: 200, width: 480, height: 30, rx: 6, fill: "#C99A5B", stroke: INCHIOSTRO, "stroke-width": 3 }),
      Array.from({ length: 4 }, (_, i) => piede(160 + i * 120, 140, 120)), etichetta(400, 100, "piede grande: 4", 28),
      Array.from({ length: 6 }, (_, i) => piede(160 + i * 80, 280, 80)), etichetta(400, 340, "piede piccolo: 6", 28), etichetta(400, 410, "misure diverse!", 32)));
    // 2: tre grandezze, tre strumenti
    const g2 = nascosto(s("g", {}, [[2913, "lunghezza", "metro (m)"], [36883, "peso", "chilogrammo (kg)"], [32466, "capacità", "litro (l)"]].map(([id, a, b], i) =>
      s("g", {}, immagine(id, 60 + i * 250, 70, 180), etichetta(150 + i * 250, 300, a, 30), etichetta(150 + i * 250, 345, b, 26)))));
    // 3: il metro diviso in 10 decimetri, un decimetro in 10 centimetri
    const dm = Array.from({ length: 10 }, (_, i) => s("rect", { x: 60 + i * 68, y: 110, width: 68, height: 50, fill: i % 2 ? "#FFD23F" : "#F2A300", stroke: INCHIOSTRO, "stroke-width": 2, class: "sp-sfuma" }));
    const cm = Array.from({ length: 10 }, (_, i) => s("rect", { x: 60 + i * 68, y: 290, width: 68, height: 40, fill: i % 2 ? "#BEE3F8" : "#2B7FC4", stroke: INCHIOSTRO, "stroke-width": 2, class: "sp-sfuma" }));
    const lente = nascosto(s("path", { d: "M60 160 L60 290 M128 160 L740 290", stroke: INCHIOSTRO, "stroke-width": 2, "stroke-dasharray": "8 6", fill: "none" }));
    const g3 = nascosto(s("g", {}, ...dm, etichetta(400, 80, "1 m = 10 dm", 32), lente, ...cm, nascosto(etichetta(400, 380, "1 dm = 10 cm", 32))));
    const scrittaCm = g3.lastChild;
    // 4: il chilometro
    const g4 = nascosto(s("g", {}, immagine(5946, 280, 60, 240), etichetta(400, 350, "1 km = 1000 m", 44)));
    const gruppi = [g0, g1, g2, g3, g4];
    svg.append(...gruppi);
    return {
      vai(k) {
        r.pulisci();
        gruppi.forEach((g, i) => vedi(g, i === k));
        if (k === 0) { conti.forEach(c => vedi(c, false)); unita.style.transition = "none"; mettiA(unita, 160, 186);
          for (let i = 0; i < 5; i++) r.dopo(500 + i * 800, () => { unita.style.transition = ""; mettiA(unita, 160 + i * 96, 186); vedi(conti[i], true); }); }
        if (k === 3) { [...dm, ...cm].forEach(x => vedi(x, false)); vedi(lente, false); vedi(scrittaCm, false);
          dm.forEach((x, i) => r.dopo(300 + i * 160, () => vedi(x, true)));
          r.dopo(2200, () => vedi(lente, true)); cm.forEach((x, i) => r.dopo(2600 + i * 160, () => vedi(x, true))); r.dopo(4300, () => vedi(scrittaCm, true)); }
      },
      ferma() { r.pulisci(); }
    };
  }
};

// Le equivalenze: la scala delle unità. Scendendo si moltiplica per 10 a ogni gradino, salendo si divide per 10.
const EQUIVALENZE = {
  passi: [
    "Le unità della lunghezza stanno in fila, come i gradini di una scala: km, hm, dam, m, dm, cm, mm.",
    "Ogni gradino è 10 volte più piccolo di quello sopra. Scendendo di un gradino si moltiplica per 10; salendo si divide per 10.",
    "3 m quanti centimetri sono? Si scende: 3 m sono 30 dm, che sono 300 cm. Quindi 3 m = 300 cm.",
    "500 cm quanti metri sono? Si sale: 500 cm sono 50 dm, che sono 5 m. Quindi 500 cm = 5 m.",
    "Si può usare anche la tabella: si scrive 4 sotto i metri, poi si aggiunge uno 0 per ogni colonna fino ai centimetri. 4 m = 400 cm.",
    "Funziona allo stesso modo per la capacità, con il litro, e per il peso, con il grammo."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    const UN = ["km", "hm", "dam", "m", "dm", "cm", "mm"];
    const GX = i => 60 + i * 100, GY = i => 90 + i * 45;
    const scala = s("g", {}, UN.map((u, i) => s("g", {},
      s("rect", { x: GX(i), y: GY(i), width: 100, height: 360 - GY(i) + 60, fill: i === 3 ? "#FFD23F" : "#E3F2EC", stroke: INCHIOSTRO, "stroke-width": 2 }),
      scritta(GX(i) + 50, GY(i) + 32, u, { "font-size": 26, "font-weight": 800, fill: INCHIOSTRO }))));
    const per10 = nascosto(s("g", {}, UN.slice(0, 6).map((_, i) => etichetta(GX(i) + 100, GY(i) + 4, "×10", 18))));
    const palla = s("g", { class: "sp-blocco" }, s("circle", { r: 26, fill: "#E0332B", stroke: INCHIOSTRO, "stroke-width": 3 }));
    const valore = scritta(0, 8, "", { "font-size": 20, "font-weight": 800, fill: "#fff" });
    palla.append(valore);
    const scritte = [null, null, nascosto(etichetta(560, 70, "3 m = 300 cm", 36)), nascosto(etichetta(560, 70, "500 cm = 5 m", 36))];
    const g03 = s("g", {}, scala, per10, palla, ...scritte.filter(Boolean));
    // la tabella
    const TX = i => 85 + i * 90;
    const cifre = ["4", "0", "0"].map((c, i) => { const n = numeroGrande(c, 64, i ? "#E0332B" : INCHIOSTRO); n.classList.add("sp-sfuma"); mettiA(n, TX(3 + i), 250); return n; });
    const g4 = nascosto(s("g", {}, UN.map((u, i) => s("g", {}, s("rect", { x: TX(i) - 45, y: 120, width: 90, height: 170, fill: i === 3 ? "#FFF4C2" : "#fff", stroke: INCHIOSTRO, "stroke-width": 2 }),
      scritta(TX(i), 155, u, { "font-size": 26, "font-weight": 800, fill: INCHIOSTRO }))), ...cifre, etichetta(400, 370, "4 m = 400 cm", 40)));
    // le tre scale
    const righe = [["lunghezza", "km hm dam m dm cm mm"], ["capacità", "kl hl dal l dl cl ml"], ["peso", "kg hg dag g dg cg mg"]];
    const g5 = nascosto(s("g", {}, righe.map(([n, l], i) => s("g", { class: "sp-sfuma" }, etichetta(110, 130 + i * 110, n, 26),
      l.split(" ").map((u, j) => scritta(240 + j * 80, 132 + i * 110, u, { "font-size": 28, "font-weight": 800, fill: j === 3 ? "#E0332B" : INCHIOSTRO }))))));
    svg.append(g03, g4, g5);
    const r = regista();
    const vai = (i, testo, subito) => { if (subito) palla.style.transition = "none"; mettiA(palla, GX(i) + 50, GY(i) - 28); valore.textContent = testo;
      if (subito) r.dopo(30, () => { palla.style.transition = ""; }); };
    return {
      vai(k) {
        r.pulisci();
        vedi(g03, k <= 3); vedi(g4, k === 4); vedi(g5, k === 5);
        vedi(per10, k >= 1 && k <= 3);
        scritte.forEach((x, i) => x && vedi(x, i === k));
        vedi(palla, k >= 2);
        if (k === 2) { vai(3, "3", true); r.dopo(1000, () => vai(4, "30")); r.dopo(2000, () => vai(5, "300")); }
        if (k === 3) { vai(5, "500", true); r.dopo(1000, () => vai(4, "50")); r.dopo(2000, () => vai(3, "5")); }
        if (k === 4) { vedi(cifre[0], true); vedi(cifre[1], false); vedi(cifre[2], false); r.dopo(900, () => vedi(cifre[1], true)); r.dopo(1700, () => vedi(cifre[2], true)); }
        if (k === 5) g5.querySelectorAll(":scope > g").forEach((x, i) => { vedi(x, false); r.dopo(300 + i * 700, () => vedi(x, true)); });
      },
      ferma() { r.pulisci(); }
    };
  }
};

/* ---------- la moltiplicazione in colonna con due cifre per due cifre ---------- */
// 27 × 14: il 14 si spezza in 4 e 10. Prima riga 27 × 4 = 108, seconda riga 27 × 10 = 270 (con lo 0 nelle unità), poi si somma.
// A sinistra il rettangolo diviso in quattro pezzi mostra perché funziona: 200 + 70 + 80 + 28 = 378.
const MOLTIPLICAZIONE_DUE_CIFRE = {
  passi: [
    "Facciamo 27 × 14. Il 14 è fatto di 1 decina e 4 unità: moltiplichiamo 27 prima per 4, poi per 10, e alla fine sommiamo.",
    "Prima riga: 27 × 4. Si comincia dalle unità: 4 × 7 = 28. Si scrive 8 e si riporta 2, scritto piccolo sopra il 2.",
    "Poi 4 × 2 = 8, più 2 di riporto, fa 10. La prima riga è 108: è 27 × 4.",
    "Seconda riga: 27 × 10, perché l'1 del 14 vale 1 decina. Il risultato sono decine: nelle unità si scrive 0. Poi 1 × 7 = 7 e 1 × 2 = 2. La seconda riga è 270.",
    "Ora si sommano le due righe: 8 + 0 = 8, 0 + 7 = 7, 1 + 2 = 3. Il risultato è 378.",
    "Il rettangolo dice lo stesso: i quattro pezzi sono 200, 70, 80 e 28. Insieme fanno 378. Quindi 27 × 14 = 378."
  ],
  crea(svg) {
    svg.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
    // il rettangolo: 27 di base (20 + 7), 14 di altezza (10 + 4)
    const X0 = 70, Y0 = 85, A = 11, B = 15;   // pixel per unità in larghezza e in altezza
    const pezzo = (x, y, w, h, colore, testo, misura) => {
      const g = s("g", { class: "sp-sfuma" },
        s("rect", { x: X0 + x * A, y: Y0 + y * B, width: w * A, height: h * B, fill: colore, stroke: INCHIOSTRO, "stroke-width": 2 }),
        scritta(X0 + (x + w / 2) * A, Y0 + (y + h / 2) * B + 8, testo, { "font-size": misura || 22, "font-weight": 800, fill: INCHIOSTRO }));
      return g;
    };
    const p200 = pezzo(0, 0, 20, 10, "#BEE3F8", "20 × 10 = 200");
    const p70 = pezzo(20, 0, 7, 10, "#C6F0C2", "70", 24);
    const p80 = pezzo(0, 10, 20, 4, "#FFE0A3", "20 × 4 = 80", 20);
    const p28 = pezzo(20, 10, 7, 4, "#FFC2BD", "28", 22);
    const pezzi = [p200, p70, p80, p28];
    svg.append(...pezzi,
      etichetta(X0 + 10 * A, Y0 - 14, "20", 22), etichetta(X0 + 23.5 * A, Y0 - 14, "7", 22),
      etichetta(X0 - 24, Y0 + 5 * B + 8, "10", 22), etichetta(X0 - 24, Y0 + 12 * B + 8, "4", 22),
      etichetta(X0 + 13.5 * A, Y0 + 14 * B + 40, "27 × 14", 26));
    const nota7 = nascosto(etichetta(X0 + 23.5 * A, Y0 + 5 * B - 22, "7 × 10", 18));
    svg.append(nota7);
    // la colonna scritta
    const CX = [560, 620, 680], R = { a: 130, b: 190, r1: 262, r2: 318, ris: 400 };
    svg.append(s("rect", { x: 495, y: 70, width: 240, height: 350, rx: 16, fill: "#fff", stroke: "#DDD5C3", "stroke-width": 3 }),
      cifraScritta(CX[1], R.a, "2"), cifraScritta(CX[2], R.a, "7"),
      cifraScritta(CX[0] - 10, R.b, "×"), cifraScritta(CX[1], R.b, "1"), cifraScritta(CX[2], R.b, "4"),
      s("line", { x1: 515, x2: 715, y1: 210, y2: 210, stroke: INCHIOSTRO, "stroke-width": 4 }));
    const cifra = (i, y, t, colore) => nascosto(cifraScritta(CX[i], y, t, 52, colore || "#1E6B52"));
    const r1 = [cifra(0, R.r1, "1"), cifra(1, R.r1, "0"), cifra(2, R.r1, "8")];
    const r2 = [cifra(0, R.r2, "2"), cifra(1, R.r2, "7"), cifra(2, R.r2, "0", "#C0282B")];
    const ris = [cifra(0, R.ris, "3", "#1D2329"), cifra(1, R.ris, "7", "#1D2329"), cifra(2, R.ris, "8", "#1D2329")];
    const piu = nascosto(cifraScritta(CX[0] - 50, R.r2, "+", 44));
    const linea2 = nascosto(s("line", { x1: 515, x2: 715, y1: 342, y2: 342, stroke: INCHIOSTRO, "stroke-width": 4 }));
    const riporto = nascosto(cifraScritta(CX[1], 88, "2", 28, "#C0282B"));
    const freccia4 = nascosto(s("circle", { cx: CX[2], cy: R.b - 18, r: 30, fill: "none", stroke: "#E0332B", "stroke-width": 4 }));
    const freccia1 = nascosto(s("circle", { cx: CX[1], cy: R.b - 18, r: 30, fill: "none", stroke: "#2B7FC4", "stroke-width": 4 }));
    svg.append(...r1, ...r2, ...ris, piu, linea2, riporto, freccia4, freccia1);
    const somma = nascosto(etichetta(X0 + 13.5 * A, 435, "200 + 70 + 80 + 28 = 378", 26));
    svg.append(somma);
    const r = regista();
    const accendi = lista => pezzi.forEach(p => vedi(p, true) || (p.style.opacity = lista.includes(p) ? 1 : 0.22));
    return {
      vai(k) {
        r.pulisci();
        [...r1, ...r2, ...ris].forEach(c => vedi(c, false));
        [piu, linea2, riporto, freccia4, freccia1, somma, nota7].forEach(c => vedi(c, false));
        if (k === 0) accendi(pezzi);
        if (k === 1) { accendi([p28]); vedi(freccia4, true); r.dopo(900, () => vedi(r1[2], true)); r.dopo(1600, () => vedi(riporto, true)); }
        if (k === 2) { accendi([p80, p28]); vedi(freccia4, true); vedi(riporto, true); vedi(r1[2], true);
          r.dopo(900, () => { vedi(r1[1], true); vedi(r1[0], true); }); }
        if (k >= 3) r1.forEach(c => vedi(c, true));
        if (k === 3) { accendi([p200, p70]); vedi(freccia1, true); vedi(nota7, true); vedi(piu, true);
          r.dopo(800, () => vedi(r2[2], true)); r.dopo(1700, () => vedi(r2[1], true)); r.dopo(2400, () => vedi(r2[0], true)); }
        if (k >= 4) { r2.forEach(c => vedi(c, true)); vedi(piu, true); vedi(linea2, true); }
        if (k === 4) { accendi(pezzi); [2, 1, 0].forEach((i, n) => r.dopo(700 + n * 900, () => vedi(ris[i], true))); }
        if (k === 5) { accendi(pezzi); ris.forEach(c => vedi(c, true)); r.dopo(500, () => vedi(somma, true)); }
      },
      ferma() { r.pulisci(); }
    };
  }
};

const SPIEGAZIONI = { "stati-materia": STATI, "moltiplicazione-due-cifre": MOLTIPLICAZIONE_DUE_CIFRE, cambio: CAMBIO, "salti-numeri": SALTI_NUMERI, raddoppi: RADDOPPI, "per-10": PER_DIECI, "divisione-pezzi": DIVISIONE_PEZZI, misure: MISURE, equivalenze: EQUIVALENZE, tastiera: TASTIERA, suona: SUONA, "a-an": A_AN, "pronomi-inglese": PRONOMI_EN, "ing-inglese": ING_EN, "maiuscolo-minuscolo": MAIUSCOLO_MINUSCOLO, quadrilinea: QUADRILINEA, "togliere-10": TOGLIERE_10, "moltiplicazione-colonna": MOLTIPLICAZIONE_COLONNA, "fare-10": FARE_10, "linea-vuota": LINEA_VUOTA, "moltiplicazione-giapponese": GIAPPONESE, divisione: DIVISIONE, "divisione-colonna": DIVISIONE_COLONNA, emozioni: EMOZIONI, "analisi-grammaticale": ANALISI_GRAMMATICALE, "facce-emozioni": FACCE_EMOZIONI, "corpo-emozioni": CORPO_EMOZIONI, calmarsi: CALMARSI, empatia: EMPATIA, confini: CONFINI, "termometro-emozioni": TERMOMETRO_EMOZIONI, "analisi-logica": ANALISI_LOGICA, barre: BARRE, "linee-rette": LINEE_RETTE, angoli: ANGOLI, simmetria: SIMMETRIA, perimetro: PERIMETRO, "valore-posizionale": VALORE, frazioni: FRAZIONI, "pari-dispari": PARI, "retta-numeri": RETTA, riporto: RIPORTO, prestito: PRESTITO, "tavola-pitagorica": TAVOLA,
  moltiplicazione: MOLTIPLICAZIONE, tabelline: insieme(MOLTIPLICAZIONE, TAVOLA), "ciclo-acqua": ACQUA, pianta: PIANTA, "sistema-solare": SISTEMA, universo: UNIVERSO, vita: VITA, dinosauri: DINOSAURI, "paleolitico-neolitico": PALEOLITICO,
  fonti: FONTI, "linea-del-tempo": LINEA, "punti-cardinali": PUNTI, carte: CARTE,
  "proprieta-addizione": insieme(COMMUTATIVA_ADD, ASSOCIATIVA_ADD, DISSOCIATIVA_ADD), "proprieta-sottrazione": INVARIANTIVA,
  "proprieta-moltiplicazione": insieme(COMMUTATIVA_MOLT, ASSOCIATIVA_MOLT, DISSOCIATIVA_MOLT, DISTRIBUTIVA) };

Object.assign(SPIEGAZIONI, animazioniTerza({ s, scritta, etichetta, vedi, figura, picto, regista, dado, ciclo, cellula }));
Object.assign(SPIEGAZIONI, animazioniScienza({ s, scritta, vedi, ciclo, dado, movimentoRidotto }));

// Un video libero dell'archivio Wikimedia Commons: niente pubblicità. Si carica solo quando qualcuno lo chiede,
// e accanto c'è il link alla sua pagina, dove ci sono autore e licenza.
function videoLibero(nome) {
  const pagina = "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(nome);
  const box = el("div", { class: "sp-carica" },
    el("button", { type: "button", class: "pulsante", text: "▶ Carica il video", on: { click: () => {
      box.replaceChildren(el("video", { src: "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(nome),
        controls: true, autoplay: true, playsinline: true, preload: "metadata" }));
    } } }),
    el("small", {}, "Video libero, senza pubblicità, dall'archivio Wikimedia Commons. ",
      el("a", { href: pagina, target: "_blank", rel: "noopener", text: "Autore e licenza" })));
  return box;
}

// YouTube solo come seconda scelta: si carica al tocco, e si dice chiaro che può mostrare pubblicità.
function videoYoutube(id) {
  const box = el("div", { class: "sp-carica" },
    el("button", { type: "button", class: "pulsante", text: "▶ Carica il video", on: { click: () => {
      box.replaceChildren(el("iframe", { src: "https://www.youtube-nocookie.com/embed/" + id + "?rel=0", title: "Video",
        allow: "autoplay; encrypted-media; picture-in-picture", allowfullscreen: true, referrerpolicy: "strict-origin-when-cross-origin" }));
    } } }),
    el("small", { text: "Il video arriva da YouTube, che può mostrare pubblicità e riceve i dati della connessione. " +
      "Per non vedere la pubblicità si può usare un browser che la blocca, come Brave." }));
  return box;
}

// scopri: { animazione, commons, youtube }; fine: si chiama quando si passa all'esercizio.
export function spiegazione(scopri, fine) {
  const a = SPIEGAZIONI[scopri.animazione] || null;
  const passi = a ? a.passi.map(p => (typeof p === "string" ? { t: p } : p)) : [];
  if (scopri.commons) passi.push({ t: "Guarda anche questo video.", commons: scopri.commons });
  if (scopri.youtube) passi.push({ t: scopri.commons ? "E guarda anche questo." : "Guarda anche questo video.", youtube: scopri.youtube });
  const svg = s("svg", { viewBox: "0 0 800 450", class: "sp-svg", role: "img", "aria-label": ANIMAZIONI[scopri.animazione] || "Video" });
  const ctrl = a ? a.crea(svg) : { vai() {}, ferma() {} };
  const scena = el("div", { class: "sp-scena" }, svg);
  const testo = el("p", { class: "sp-testo", "aria-live": "polite" });
  const punti = el("div", { class: "punti", "aria-hidden": "true" }, passi.map(() => el("span")));
  let i = -1, extra = null;
  const indietro = el("button", { type: "button", class: "tasto", text: "◀", "aria-label": "Indietro", on: { click: () => vai(i - 1) } });
  const avanti = el("button", { type: "button", class: "pulsante", on: { click: () => (i < passi.length - 1 ? vai(i + 1) : chiudi()) } });

  function vai(k) {
    if (k < 0 || k >= passi.length) return;
    const prima = i;
    i = k;
    const p = passi[k];
    if (extra) { extra.remove(); extra = null; }
    svg.style.display = p.video || p.commons || p.youtube ? "none" : "";
    if (p.video) {
      extra = el("video", { src: "video/" + p.video, autoplay: true, loop: true, playsinline: true, "aria-hidden": "true" });
      extra.muted = true;
      scena.append(extra);
    } else if (p.commons) {
      extra = videoLibero(p.commons);
      scena.append(extra);
    } else if (p.youtube) {
      extra = videoYoutube(p.youtube);
      scena.append(extra);
    }
    ctrl.vai(k, prima);
    chiudiParola();
    testo.replaceChildren(...frasePerBambini(p.t, scopri.animazione));
    Array.from(punti.children).forEach((x, j) => { x.className = j < k ? "fatto" : j === k ? "ora" : ""; });
    indietro.disabled = k === 0;
    avanti.textContent = k === passi.length - 1 ? "Inizia l'esercizio ▶" : "Avanti ▶";
    if (impostazioni.voce) parla(p.t, "it");
  }
  function ferma() {
    chiudiParola();
    ctrl.ferma();
    zitto();
    if (extra) extra.remove();
  }
  function chiudi() {
    ferma();
    fine();
  }
  return {
    el: el("div", { class: "spiegazione" }, scena, testo,
      el("div", { class: "sp-comandi" }, indietro, pulsanteVoce(() => (passi[i] ? passi[i].t : ""), "Ascolta", "it"), avanti),
      punti,
      el("button", { type: "button", class: "tasto-piccolo", text: "Salta la spiegazione ▶▶", on: { click: chiudi } })),
    parti: () => vai(0),
    ferma
  };
}
