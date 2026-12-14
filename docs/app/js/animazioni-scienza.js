// Spiegazioni animate di scienze e informatica (12/12/2026): lo zoom dall'uomo all'universo, lo zoom dalla mano ai quark,
// la meccanica quantistica per bambini, il computer, il codice binario, l'algoritmo.
// Lo zoom: ogni livello è disegnato a schermo intero e sa dove sta, dentro di lui, il livello più piccolo (il «riquadro»).

export function animazioniScienza({ s, scritta, vedi, ciclo, dado, movimentoRidotto }) {
  const NERO = "#1D2329", GIALLO = "#FFD23F", ROSSO = "#D7302A", BLU = "#2B7FC4", VERDE = "#1E8A4C";
  const testo = (x, y, t, misura, colore, altro) => scritta(x, y, t, Object.assign({ "font-size": misura, "font-weight": 800, fill: colore || NERO }, altro || {}));
  const cartello = (x, y, t, misura, scuro) => {
    const w = t.length * misura * 0.6 + 28;
    return s("g", {}, s("rect", { x: x - w / 2, y: y - misura - 4, width: w, height: misura + 18, rx: 10, fill: scuro ? "rgba(11,16,32,.75)" : "rgba(255,255,255,.88)" }),
      testo(x, y + 4, t, misura, scuro ? "#fff" : NERO));
  };
  const ease = u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  const cielo = (g, seme, n) => {
    const r = dado(seme);
    g.append(s("rect", { width: 800, height: 450, fill: "#0B1020" }));
    for (let i = 0; i < n; i++) g.append(s("circle", { cx: (r() * 800).toFixed(1), cy: (r() * 450).toFixed(1), r: (0.4 + r() * 1.1).toFixed(2), fill: "#fff", opacity: (0.3 + r() * .6).toFixed(2) }));
  };
  const riquadro = (g, [cx, cy, w]) => g.append(s("rect", { x: cx - w / 2, y: cy - w * 450 / 1600, width: w, height: w * 450 / 800, fill: "none", stroke: GIALLO, "stroke-width": Math.max(2, w / 40), rx: 3 }));

  /* ---------- lo zoom ---------- */
  // livelli: [{ disegna(g), box: [cx, cy, w] dove sta il livello vicino più piccolo }]; fuori = true: i livelli vanno dal piccolo al grande
  function zoom(passi, livelli, fuori, riepilogo) {
    return {
      passi,
      crea(svg) {
        const gruppi = livelli.map(l => { const g = s("g", {}); l.disegna(g); if (l.box) riquadro(g, l.box); vedi(g, false); svg.append(g); return g; });
        const fine = riepilogo ? s("g", {}) : null;
        if (fine) { riepilogo(fine); vedi(fine, false); svg.append(fine); }
        let k = 0, da = 0, t0 = -1;
        const metti = (g, sc, tx, ty, op) => { g.setAttribute("transform", `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${sc.toFixed(5)})`); g.style.opacity = op; };
        // c = 0: si vede il piccolo a schermo intero; c = 1: si vede il grande a schermo intero
        function disegna(grande, piccolo, c) {
          const [cx, cy, w] = livelli[grande].box, S = 800 / w;
          const sc = Math.pow(S, 1 - c), pesa = (S - sc) / (S - 1);
          const px = 400 + (cx - 400) * pesa, py = 225 + (cy - 225) * pesa;
          const tx = px - sc * cx, ty = py - sc * cy;
          gruppi.forEach((g, i) => { if (i !== grande && i !== piccolo) vedi(g, false); });
          metti(gruppi[grande], sc, tx, ty, Math.min(1, .35 + c * 2));
          const a = w / 800;
          metti(gruppi[piccolo], sc * a, tx + sc * (cx - 400 * a), ty + sc * (cy - 225 * a), Math.max(0, Math.min(1, (1 - c) / .35)));
        }
        function solo(i) { gruppi.forEach((g, j) => { if (j === i) metti(g, 1, 0, 0, 1); else vedi(g, false); }); }
        const ferma = ciclo(t => {
          if (t0 < 0) t0 = t;
          if (k >= livelli.length) return;
          const u = movimentoRidotto() ? 1 : Math.min(1, (t - t0) / 2200);
          if (Math.abs(k - da) !== 1 || u >= 1) { solo(k); return; }
          const avanti = k > da, e = ease(u);
          // fuori: il livello alto contiene il basso; dentro: il basso contiene l'alto
          if (fuori) disegna(Math.max(k, da), Math.min(k, da), avanti ? e : 1 - e);
          else disegna(Math.min(k, da), Math.max(k, da), avanti ? 1 - e : e);
        });
        return {
          vai(n) {
            da = k; k = n; t0 = -1;
            if (fine) vedi(fine, n >= livelli.length);
            if (n >= livelli.length) gruppi.forEach(g => vedi(g, false));
            else if (movimentoRidotto() || Math.abs(k - da) !== 1) solo(n);
          },
          ferma
        };
      }
    };
  }
  const elenco = (titolo, voci, scuro) => g => {
    g.append(s("rect", { width: 800, height: 450, fill: scuro ? "#0B1020" : "#FBF8F1" }), testo(400, 52, titolo, 30, scuro ? GIALLO : BLU));
    const h = Math.min(46, 360 / voci.length);
    voci.forEach((v, i) => g.append(testo(400, 100 + i * h, (i ? "↓  " : "") + v, Math.min(28, h * .62), scuro ? "#fff" : NERO)));
  };

  // ----- dall'uomo all'universo -----
  const r1 = dado(7);
  function bambino(g, x, y, k) {
    g.append(s("g", { transform: `translate(${x} ${y}) scale(${k})` },
      s("rect", { x: -40, y: -10, width: 80, height: 120, rx: 30, fill: "#2B7FC4", stroke: NERO, "stroke-width": 5 }),
      s("rect", { x: -34, y: 100, width: 26, height: 90, rx: 12, fill: "#3C4A57", stroke: NERO, "stroke-width": 5 }),
      s("rect", { x: 8, y: 100, width: 26, height: 90, rx: 12, fill: "#3C4A57", stroke: NERO, "stroke-width": 5 }),
      s("circle", { cy: -55, r: 48, fill: "#F2C79B", stroke: NERO, "stroke-width": 5 }),
      s("circle", { cx: -16, cy: -60, r: 5, fill: NERO }), s("circle", { cx: 16, cy: -60, r: 5, fill: NERO }),
      s("path", { d: "M-16,-38 q16,14 32,0", fill: "none", stroke: NERO, "stroke-width": 4, "stroke-linecap": "round" })));
  }
  function spirale(g, cx, cy, R, n, seme, schiaccia) {
    const r = dado(seme);
    g.append(s("ellipse", { cx, cy, rx: R * .22, ry: R * .22 * schiaccia, fill: "#FFE9B0", opacity: .9 }));
    for (let i = 0; i < n; i++) {
      const u = r(), th = u * 3.4 + (i % 4) * Math.PI / 2, rr = R * (.18 + .82 * u), sp = R * .1 * (.6 + u);
      g.append(s("circle", { cx: (cx + Math.cos(th) * rr + (r() - .5) * sp).toFixed(1), cy: (cy + (Math.sin(th) * rr + (r() - .5) * sp) * schiaccia).toFixed(1),
        r: (0.5 + r() * R / 200).toFixed(2), fill: ["#fff", "#CFE3FF", "#FFF2C8"][i % 3], opacity: (0.45 + r() * .55).toFixed(2) }));
    }
  }
  const FUORI = [
    { disegna(g) { g.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }), s("rect", { y: 380, width: 800, height: 70, fill: "#D9CFB8" })); bambino(g, 400, 220, 1); g.append(cartello(400, 430, "TU: circa 1 metro e 30", 26)); } },
    { box: [400, 262, 90], disegna(g) {
      g.append(s("rect", { width: 800, height: 450, fill: "#BFE3A8" }));
      [[0, 300, 800, 26], [380, 0, 26, 450], [0, 120, 800, 22], [640, 0, 22, 450], [150, 0, 22, 450]].forEach(([x, y, w, h]) => g.append(s("rect", { x, y, width: w, height: h, fill: "#9AA3AA" })));
      for (let i = 0; i < 26; i++) {
        const x = 20 + (i % 9) * 88 + r1() * 20, y = 20 + Math.floor(i / 9) * 150 + r1() * 30;
        if (Math.abs(x - 400) < 90 && y > 150 && y < 330) continue;
        g.append(s("rect", { x, y: y + 22, width: 44, height: 40, fill: ["#F4B183", "#FFE699", "#DDEBF7"][i % 3], stroke: NERO, "stroke-width": 2 }),
          s("path", { d: `M${x - 4},${y + 24} L${x + 22},${y} L${x + 48},${y + 24} Z`, fill: ROSSO, stroke: NERO, "stroke-width": 2 }));
      }
      g.append(s("rect", { x: 300, y: 170, width: 200, height: 120, fill: "#FFF2CC", stroke: NERO, "stroke-width": 3 }), testo(400, 200, "SCUOLA", 20));
      bambino(g, 400, 262, .1); g.append(cartello(400, 430, "LA TUA CITTÀ: qualche chilometro", 24)); } },
    { box: [452, 190, 36], disegna(g) {
      cielo(g, 3, 120);
      g.append(s("circle", { cx: 400, cy: 225, r: 190, fill: "#2A6FBF" }));
      const r = dado(11);
      [[452, 190, 70, 45], [330, 150, 60, 80], [380, 300, 90, 50], [520, 290, 40, 60], [300, 260, 40, 30]].forEach(([x, y, a, b]) =>
        g.append(s("ellipse", { cx: x, cy: y, rx: a, ry: b, fill: "#5BA35B", transform: `rotate(${(r() * 60 - 30).toFixed(0)} ${x} ${y})` })));
      g.append(s("circle", { cx: 400, cy: 225, r: 190, fill: "none", stroke: "#9CD3FF", "stroke-width": 6 }), cartello(400, 438, "LA TERRA: larga quasi 13.000 chilometri", 22, true)); } },
    { box: [548, 225, 36], disegna(g) {
      cielo(g, 5, 90);
      g.append(s("circle", { cx: 400, cy: 225, r: 34, fill: "#FFC83D" }));
      [70, 105, 148, 190, 250, 300, 345, 385].forEach((rx, i) => {
        g.append(s("ellipse", { cx: 400, cy: 225, rx, ry: rx * .42, fill: "none", stroke: "#53627A", "stroke-width": 1.5 }));
        const a = [2.2, 4, 0, 1.2, 3.4, 5.2, 2.7, 4.5][i];
        g.append(s("circle", { cx: (400 + Math.cos(a) * rx).toFixed(1), cy: (225 + Math.sin(a) * rx * .42).toFixed(1), r: [4, 6, 6, 5, 14, 12, 9, 9][i], fill: ["#B5B5B5", "#E8C27A", "#3D8BFD", "#D0603B", "#D8B38C", "#E5D29A", "#9FE0E8", "#4E73E0"][i] }));
      });
      g.append(cartello(400, 438, "IL SISTEMA SOLARE: dal Sole alla Terra 150 milioni di chilometri", 18, true)); } },
    { box: [470, 270, 30], disegna(g) {
      cielo(g, 13, 60); spirale(g, 400, 225, 210, 1400, 42, .6);
      g.append(cartello(400, 438, "LA VIA LATTEA: la luce la attraversa in circa 100.000 anni", 19, true)); } },
    { box: [230, 270, 150], disegna(g) {
      cielo(g, 17, 70); spirale(g, 230, 270, 60, 300, 5, .6);
      const a = s("g", { transform: "rotate(-30 570 170)" }); spirale(a, 570, 170, 90, 420, 9, .32); g.append(a);
      spirale(g, 650, 340, 25, 90, 21, .7);
      g.append(s("line", { x1: 300, y1: 250, x2: 500, y2: 190, stroke: GIALLO, "stroke-width": 2, "stroke-dasharray": "6 6" }),
        testo(400, 205, "2,5 milioni di anni luce", 16, "#fff"), testo(570, 255, "ANDROMEDA", 18, "#fff"),
        cartello(400, 438, "IL GRUPPO LOCALE: più di 80 galassie", 22, true)); } },
    { box: [300, 300, 60], disegna(g) {
      cielo(g, 19, 40);
      const r = dado(23);
      for (let f = 0; f < 22; f++) {
        const a = f / 22 * 6.283 + r() * .2, R = 170 + r() * 70, x0 = 400 + Math.cos(a) * R * 1.55, y0 = 225 + Math.sin(a) * R * .82;
        const qx = 400 + Math.cos(a + .7) * R * .8, qy = 225 + Math.sin(a + .7) * R * .45;
        for (let i = 0; i < 40; i++) {
          const t = i / 40, u = 1 - t;
          g.append(s("circle", { cx: (u * u * x0 + 2 * u * t * qx + t * t * 400 + (r() - .5) * 14).toFixed(1), cy: (u * u * y0 + 2 * u * t * qy + t * t * 225 + (r() - .5) * 10).toFixed(1), r: (0.7 + r() * 1.5).toFixed(2), fill: i % 3 ? "#BFD4FF" : "#FFF2C8", opacity: (0.4 + r() * .5).toFixed(2) }));
        }
      }
      g.append(cartello(400, 438, "LANIAKEA: circa 100.000 galassie", 22, true)); } },
    { box: [420, 210, 46], disegna(g) {
      g.append(s("rect", { width: 800, height: 450, fill: "#05070F" }));
      const r = dado(31), nodi = Array.from({ length: 34 }, () => [40 + r() * 720, 30 + r() * 370]);
      nodi.forEach(([x, y], i) => nodi.slice(i + 1).filter(([a, b]) => Math.hypot(a - x, b - y) < 150).forEach(([a, b]) => {
        for (let k = 0; k < 18; k++) { const t = k / 18; g.append(s("circle", { cx: (x + (a - x) * t + (r() - .5) * 8).toFixed(1), cy: (y + (b - y) * t + (r() - .5) * 8).toFixed(1), r: (0.5 + r()).toFixed(2), fill: "#AFC6FF", opacity: .55 })); }
      }));
      nodi.forEach(([x, y]) => g.append(s("circle", { cx: x, cy: y, r: 3 + r() * 3, fill: "#FFF2C8", opacity: .9 })));
      g.append(cartello(400, 438, "L'UNIVERSO: centinaia di miliardi di galassie", 21, true)); } }
  ];
  const ZOOM_FUORI = zoom([
    "Partiamo da qui: questo sei tu. Sei alto più o meno un metro e trenta.",
    "Allontaniamoci. Tu sei a scuola, nella tua città. Una città è larga qualche chilometro.",
    "Ancora più lontano: la città è sulla Terra, il nostro pianeta. La Terra è una palla larga quasi 13.000 chilometri.",
    "La Terra gira intorno al Sole, insieme ad altri sette pianeti: è il SISTEMA SOLARE. Dal Sole alla Terra ci sono 150 milioni di chilometri.",
    "Il Sole è una stella della VIA LATTEA, la nostra galassia, insieme a centinaia di miliardi di altre stelle. La luce, che è la cosa più veloce che esiste, per attraversarla ci mette circa 100.000 anni: diciamo che è larga 100.000 anni luce.",
    "La Via Lattea fa parte del GRUPPO LOCALE, più di 80 galassie. La galassia grande più vicina è Andromeda, a 2 milioni e mezzo di anni luce.",
    "Il Gruppo Locale sta ai margini di LANIAKEA, un superammasso di circa centomila galassie, largo circa 500 milioni di anni luce.",
    "E Laniakea è solo un pezzetto dell'UNIVERSO che possiamo osservare: centinaia di miliardi di galassie, disposte in fili come una ragnatela. È largo circa 93 miliardi di anni luce.",
    "Ecco il nostro indirizzo completo, dal più piccolo al più grande."
  ], FUORI, true, elenco("Il nostro indirizzo nell'universo", ["Tu", "la tua città", "la Terra", "il Sistema solare", "la Via Lattea", "il Gruppo Locale", "Laniakea", "l'Universo"], true));

  // ----- dalla mano ai quark -----
  const sfera = (g, x, y, r, colore, segno) => g.append(s("circle", { cx: x, cy: y, r, fill: colore, stroke: NERO, "stroke-width": Math.max(1.5, r / 9) }),
    segno ? testo(x, y + r * .35, segno, r, "#fff") : s("g", {}));
  const DENTRO = [
    { box: [400, 250, 110], disegna(g) {
      g.append(s("rect", { width: 800, height: 450, fill: "#FBF8F1" }));
      const pelle = { fill: "#F2C79B", stroke: NERO, "stroke-width": 5 };
      [[300, 60, 150], [355, 30, 175], [410, 35, 170], [465, 60, 150]].forEach(([x, y, h]) => g.append(s("rect", Object.assign({ x, y, width: 50, height: h, rx: 25 }, pelle))));
      g.append(s("rect", Object.assign({ x: 290, y: 160, width: 230, height: 220, rx: 70 }, pelle)),
        s("rect", Object.assign({ x: 500, y: 200, width: 120, height: 48, rx: 24, transform: "rotate(-35 500 224)" }, pelle)),
        cartello(400, 430, "LA TUA MANO", 26)); } },
    { box: [400, 225, 130], disegna(g) {
      g.append(s("rect", { width: 800, height: 450, fill: "#F6D2C2" }));
      const r = dado(3);
      for (let y = -40; y < 500; y += 104) for (let x = -40; x < 860; x += 120) {
        const ox = x + ((y / 104) % 2 ? 60 : 0), p = [0, 1, 2, 3, 4, 5].map(i => [ox + Math.cos(i * 1.047 + .52) * 62 + (r() - .5) * 8, y + Math.sin(i * 1.047 + .52) * 56 + (r() - .5) * 8]);
        g.append(s("path", { d: "M" + p.map(q => q.map(v => v.toFixed(1)).join(",")).join(" L") + " Z", fill: "#FBE3D6", stroke: "#B5655A", "stroke-width": 3 }),
          s("circle", { cx: ox, cy: y, r: 14, fill: "#B07AA8" }));
      }
      g.append(cartello(400, 430, "LE CELLULE: in 1 millimetro ce ne stanno decine", 22)); } },
    { box: [560, 300, 90], disegna(g) {
      g.append(s("rect", { width: 800, height: 450, fill: "#F6D2C2" }),
        s("ellipse", { cx: 400, cy: 225, rx: 330, ry: 190, fill: "#FBE3D6", stroke: "#B5655A", "stroke-width": 8 }),
        s("circle", { cx: 360, cy: 200, r: 80, fill: "#C89BC2", stroke: "#7B4D78", "stroke-width": 5 }), testo(360, 208, "nucleo", 24, "#fff"));
      const r = dado(9);
      for (let i = 0; i < 60; i++) { const x = 140 + r() * 520, y = 90 + r() * 270; if (Math.hypot(x - 360, y - 200) > 95) g.append(s("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 3, fill: "#5DA9E9", opacity: .7 })); }
      g.append(testo(560, 365, "tante molecole d'acqua", 18), cartello(400, 438, "UNA CELLULA: dentro ci sono le molecole", 22)); } },
    { box: [400, 200, 230], disegna(g) {
      g.append(s("rect", { width: 800, height: 450, fill: "#EAF4FB" }));
      g.append(s("line", { x1: 400, y1: 200, x2: 260, y2: 320, stroke: "#888", "stroke-width": 16 }), s("line", { x1: 400, y1: 200, x2: 540, y2: 320, stroke: "#888", "stroke-width": 16 }));
      sfera(g, 260, 320, 55, "#F2F2F2"); sfera(g, 540, 320, 55, "#F2F2F2"); sfera(g, 400, 200, 95, ROSSO);
      g.append(testo(400, 215, "O", 60, "#fff"), testo(260, 337, "H", 46), testo(540, 337, "H", 46),
        cartello(400, 438, "UNA MOLECOLA D'ACQUA: H₂O, 2 atomi di idrogeno e 1 di ossigeno", 18)); } },
    { box: [400, 225, 60], disegna(g) {
      g.append(s("rect", { width: 800, height: 450, fill: "#0E1428" }));
      const r = dado(5);
      for (let i = 0; i < 900; i++) {
        const a = r() * 6.283, d = Math.abs((r() + r() + r() - 1.5)) * 150 + 18;
        g.append(s("circle", { cx: (400 + Math.cos(a) * d * 1.3).toFixed(1), cy: (225 + Math.sin(a) * d).toFixed(1), r: 1.6, fill: "#7FD3FF", opacity: .5 }));
      }
      sfera(g, 400, 225, 10, ROSSO);
      g.append(testo(640, 80, "nuvola di elettroni", 20, "#7FD3FF"), testo(400, 262, "nucleo", 18, "#FFB3A7"),
        cartello(400, 438, "UN ATOMO: 10 milioni in fila fanno 1 millimetro", 21, true)); } },
    { box: [372, 218, 70], disegna(g) {
      g.append(s("rect", { width: 800, height: 450, fill: "#1A1420" }));
      const r = dado(2), pos = [];
      for (let i = 0; i < 16; i++) { const a = i * 2.4, d = 30 * Math.sqrt(i); pos.push([400 + Math.cos(a) * d * 1.6, 225 + Math.sin(a) * d * 1.6]); }
      pos.sort((p, q) => Math.hypot(q[0] - 400, q[1] - 225) - Math.hypot(p[0] - 400, p[1] - 225));
      pos.forEach(([x, y], i) => sfera(g, x, y, 34, i % 2 ? ROSSO : "#9AA3AA", i % 2 ? "+" : ""));
      g.append(testo(640, 90, "+ protone", 24, "#FF8A80"), testo(640, 125, "neutrone", 24, "#C9D0D6"),
        cartello(400, 438, "IL NUCLEO: protoni e neutroni (qui, dell'ossigeno)", 20, true));
      r(); } },
    { disegna(g) {
      g.append(s("rect", { width: 800, height: 450, fill: "#1A1420" }), s("circle", { cx: 400, cy: 215, r: 190, fill: "rgba(215,48,42,.25)", stroke: "#FF8A80", "stroke-width": 5 }));
      const q = [[400, 120, "#E0332B", "u"], [310, 280, "#2E9E5B", "u"], [490, 280, "#2F6FD6", "d"]];
      q.forEach(([x, y], i) => { const [a, b] = q[(i + 1) % 3]; g.append(s("path", { d: `M${x},${y} Q${(x + a) / 2 + 20},${(y + b) / 2 - 20} ${a},${b}`, fill: "none", stroke: GIALLO, "stroke-width": 5, "stroke-dasharray": "8 6" })); });
      q.forEach(([x, y, c, t]) => { sfera(g, x, y, 40, c); g.append(testo(x, y + 12, t, 36, "#fff")); });
      g.append(testo(640, 70, "colla: i gluoni", 20, GIALLO), cartello(400, 438, "UN PROTONE: 3 quark, due «su» (u) e uno «giù» (d)", 20, true)); } }
  ];
  const ZOOM_DENTRO = zoom([
    "Guardiamo la tua mano. Sembra liscia e tutta intera, ma avviciniamoci sempre di più.",
    "Con il microscopio vediamo che la pelle è fatta di CELLULE, come mattoncini. In un millimetro ce ne stanno decine.",
    "Dentro una cellula c'è il nucleo, e tutto intorno tantissime MOLECOLE, soprattutto d'acqua.",
    "Una MOLECOLA è un gruppetto di atomi legati insieme. La molecola dell'acqua ha 2 atomi di idrogeno e 1 di ossigeno: si scrive H₂O.",
    "Un ATOMO è piccolissimo: 10 milioni di atomi in fila fanno appena un millimetro. Al centro c'è il nucleo; intorno gli elettroni formano come una nuvola. Il disegno non è in scala: se l'atomo fosse grande come uno stadio, il nucleo sarebbe un chicco di riso in mezzo al campo.",
    "Il NUCLEO è fatto di protoni, con la carica positiva, e di neutroni, senza carica. L'ossigeno ne ha 8 e 8.",
    "Anche protoni e neutroni hanno dei pezzi: i QUARK, tre per ciascuno, tenuti insieme da una colla fortissima, i gluoni. Quark ed elettroni, per quello che sappiamo oggi, non sono fatti di pezzi più piccoli: sono particelle elementari.",
    "Ecco il viaggio dentro la materia, dal più grande al più piccolo."
  ], DENTRO, false, elenco("Dentro la materia", ["la mano", "le cellule", "le molecole", "gli atomi", "il nucleo: protoni e neutroni", "i quark (e gli elettroni)"]));

  /* ---------- scene a passi: ogni pezzo dice in quali passi si vede ---------- */
  function scene(svg, pezzi) {
    pezzi.forEach(([n]) => { n.classList.add("sp-sfuma"); vedi(n, false); svg.append(n); });
    return k => pezzi.forEach(([n, passi]) => vedi(n, passi.includes(k)));
  }

  // ----- la meccanica quantistica per bambini -----
  const QUANTI = {
    passi: [
      "Le cose piccolissime, come gli atomi e gli elettroni, non si comportano come le cose di tutti i giorni. La scienza che le studia si chiama MECCANICA QUANTISTICA.",
      "Prima scoperta: l'energia arriva a pacchetti, che si chiamano QUANTI. È come una scala: puoi stare su un gradino o su quello dopo, ma non a metà. Una rampa invece ti lascia fermare dove vuoi.",
      "Nell'atomo l'elettrone può stare solo su certi «gradini» di energia. Quando salta giù da un gradino a uno più basso, manda fuori un lampo di luce, sempre dello stesso colore.",
      "La luce è fatta di pacchetti, i FOTONI. Ma la luce si comporta anche come un'onda, come le onde dell'acqua. È tutte e due le cose insieme!",
      "L'elettrone non è un pallino che fa una strada precisa. È come una nuvola: possiamo solo dire dove è più probabile trovarlo. Dove la nuvola è più fitta, è più facile che sia lì.",
      "Sembra strano, ma è utile: grazie alla meccanica quantistica abbiamo i LED, i laser, i computer e i telefoni."
    ],
    crea(svg) {
      svg.append(s("rect", { width: 800, height: 450, fill: "#F3F1FA" }));
      const titolo = testo(400, 225, "MECCANICA QUANTISTICA", 44, "#5B3FA0");
      const sotto = testo(400, 285, "la scienza delle cose piccolissime", 26);
      // scala e rampa
      const scala = s("g", {}, s("path", { d: "M60,380 L60,330 L130,330 L130,280 L200,280 L200,230 L270,230 L270,180 L340,180 L340,380 Z", fill: "#C9B8F0", stroke: NERO, "stroke-width": 4 }), testo(200, 420, "gradini: solo certi posti", 20));
      const rampa = s("g", {}, s("path", { d: "M460,380 L740,180 L740,380 Z", fill: "#BFE3F5", stroke: NERO, "stroke-width": 4 }), testo(600, 420, "rampa: ovunque", 20));
      const pa = s("circle", { r: 16, fill: ROSSO, stroke: NERO, "stroke-width": 3 }), pb = s("circle", { r: 16, fill: ROSSO, stroke: NERO, "stroke-width": 3 });
      const g1 = s("g", {}, scala, rampa, pa, pb);
      // gradini dell'atomo
      const livelli = s("g", {}, ...[340, 250, 160].map((y, i) => s("g", {}, s("line", { x1: 200, x2: 520, y1: y, y2: y, stroke: "#5B3FA0", "stroke-width": 6 }), testo(160, y + 8, "gradino " + (i + 1), 20))));
      const el = s("circle", { cx: 360, r: 16, fill: BLU, stroke: NERO, "stroke-width": 3 });
      const lampo = s("path", { fill: "none", stroke: "#E0332B", "stroke-width": 5 });
      const g2 = s("g", {}, livelli, el, lampo, testo(660, 110, "elettrone", 22, BLU), testo(660, 140, "lampo di luce", 22, "#E0332B"));
      // onda e fotoni
      const onda = s("path", { fill: "none", stroke: "#E8A100", "stroke-width": 6 });
      const fotoni = [0, 1, 2, 3].map(() => s("circle", { r: 10, fill: GIALLO, stroke: NERO, "stroke-width": 2 }));
      const g3 = s("g", {}, s("circle", { cx: 70, cy: 225, r: 40, fill: GIALLO, stroke: NERO, "stroke-width": 4 }), onda, ...fotoni, testo(450, 120, "un'onda… e tanti pacchetti", 26));
      // la nuvola
      const nuvola = s("g", {});
      const punti = Array.from({ length: 160 }, () => s("circle", { r: 3, fill: BLU, opacity: .55 }));
      nuvola.append(...punti, s("circle", { cx: 400, cy: 225, r: 9, fill: ROSSO }), testo(400, 420, "dove è più fitta, è più probabile trovarlo", 22));
      // usi
      const carte = s("g", {}, ...[["LED", 130], ["LASER", 310], ["COMPUTER", 490], ["TELEFONO", 670]].map(([t, x]) => s("g", {},
        s("rect", { x: x - 80, y: 150, width: 160, height: 150, rx: 18, fill: "#fff", stroke: "#5B3FA0", "stroke-width": 4 }), testo(x, 238, t, 24, "#5B3FA0"))));
      const vai = scene(svg, [[titolo, [0]], [sotto, [0]], [g1, [1]], [g2, [2]], [g3, [3]], [nuvola, [4]], [carte, [5]]]);
      const r = dado(77);
      let k = 0, ultimo = 0;
      const ferma = ciclo(t => {
        const sec = t / 1000;
        if (k === 1) {
          const f = (sec % 4) / 4, gr = Math.min(3, Math.floor(f * 5));
          pa.setAttribute("cx", 95 + gr * 70); pa.setAttribute("cy", 314 - gr * 50);
          pb.setAttribute("cx", (470 + f * 260).toFixed(1)); pb.setAttribute("cy", (360 - f * 186).toFixed(1));
        }
        if (k === 2) {
          const f = sec % 3, y = f < 1.5 ? 144 : 324;
          el.setAttribute("cy", y);
          lampo.setAttribute("d", f >= 1.5 && f < 2.6 ? `M380,${310} ` + Array.from({ length: 12 }, (_, i) => `L${400 + i * 22 + (f - 1.5) * 150},${(310 + Math.sin(i * 1.6) * 12).toFixed(1)}`).join(" ") : "");
        }
        if (k === 3) {
          onda.setAttribute("d", "M110,225 " + Array.from({ length: 70 }, (_, i) => `L${110 + i * 9.5},${(225 + Math.sin(i * .45 - sec * 4) * 50).toFixed(1)}`).join(" "));
          fotoni.forEach((p, i) => { const x = 110 + ((sec * 120 + i * 165) % 660); p.setAttribute("cx", x.toFixed(1)); p.setAttribute("cy", (225 + Math.sin((x - 110) / 9.5 * .45 - sec * 4) * 50).toFixed(1)); });
        }
        if (k === 4 && t - ultimo > 220) {
          ultimo = t;
          punti.forEach(p => { const a = r() * 6.283, d = Math.abs(r() + r() + r() - 1.5) * 130; p.setAttribute("cx", (400 + Math.cos(a) * d * 1.4).toFixed(1)); p.setAttribute("cy", (225 + Math.sin(a) * d).toFixed(1)); });
        }
      });
      return { vai(n) { k = n; vai(n); }, ferma };
    }
  };

  // ----- com'è fatto un computer -----
  const COMPUTER = {
    passi: [
      "Un computer fa tre cose: riceve dati, li lavora e dà un risultato. E intanto li può ricordare nella memoria.",
      "INGRESSO: i dati entrano dalla tastiera, dal mouse, dal microfono, dalla fotocamera, dallo schermo che si tocca.",
      "ELABORAZIONE: il processore, la CPU, è il cervello del computer. Fa miliardi di calcoli piccolissimi ogni secondo.",
      "MEMORIA: la memoria ricorda i dati. La RAM li tiene mentre lavori; il disco li conserva anche quando spegni.",
      "USCITA: il risultato esce dallo schermo, dalla stampante, dalle casse e dalle cuffie.",
      "Un esempio: premo la lettera A sulla tastiera, il processore la riconosce, e la A compare sullo schermo."
    ],
    crea(svg) {
      svg.append(s("rect", { width: 800, height: 450, fill: "#EEF4F8" }));
      const scatola = (x, y, w, t, c, sotto) => s("g", {}, s("rect", { x, y, width: w, height: 110, rx: 18, fill: "#fff", stroke: c, "stroke-width": 5 }),
        testo(x + w / 2, y + 48, t, 24, c), testo(x + w / 2, y + 84, sotto, 16, "#4A5560"));
      const B = [scatola(30, 90, 210, "INGRESSO", VERDE, "tastiera, mouse…"), scatola(295, 90, 210, "PROCESSORE", ROSSO, "la CPU: fa i calcoli"),
        scatola(560, 90, 210, "USCITA", BLU, "schermo, casse…"), scatola(295, 290, 210, "MEMORIA", "#8A5A00", "RAM e disco")];
      const freccia = (d) => s("path", { d, fill: "none", stroke: NERO, "stroke-width": 5, "marker-end": "" });
      svg.append(...B, freccia("M240,145 L290,145"), freccia("M505,145 L555,145"), freccia("M390,200 L390,285"), freccia("M410,285 L410,200"),
        s("path", { d: "M278,137 L292,145 L278,153 M543,137 L557,145 L543,153 M382,272 L390,286 L398,272 M402,213 L410,199 L418,213", fill: "none", stroke: NERO, "stroke-width": 5 }));
      const dato = s("g", {}, s("rect", { x: -26, y: -26, width: 52, height: 52, rx: 10, fill: GIALLO, stroke: NERO, "stroke-width": 3 }), testo(0, 12, "A", 32));
      svg.append(dato);
      let k = 0;
      const ferma = ciclo(t => {
        const f = ((t / 1000) % 4) / 4;
        const [x, y] = f < .33 ? [135 + f / .33 * 265, 145] : f < .66 ? [400, 145 + Math.sin((f - .33) / .33 * Math.PI) * 200] : [400 + (f - .66) / .34 * 265, 145];
        dato.setAttribute("transform", `translate(${x.toFixed(1)} ${(y - 60).toFixed(1)})`);
        dato.style.opacity = k === 0 || k === 5 ? 1 : 0;
      });
      return {
        vai(n) { k = n; B.forEach((b, i) => { b.style.opacity = n === 0 || n === 5 || [1, 2, 4, 3][i] === n ? 1 : .25; }); },
        ferma
      };
    }
  };

  // ----- il codice binario -----
  const BINARIO = {
    passi: [
      "Dentro il computer passano solo due segnali: corrente sì o corrente no. Come una lampadina: accesa o spenta.",
      "Acceso si scrive 1, spento si scrive 0. Uno 0 oppure un 1 si chiama BIT.",
      "Con più lampadine si contano i numeri. Ogni lampadina vale il doppio di quella alla sua destra: 1, 2, 4, 8.",
      "Il numero 5: accendo il 4 e l'1. 4 + 1 = 5. In binario si scrive 0101.",
      "Il numero 13: accendo l'8, il 4 e l'1. 8 + 4 + 1 = 13. In binario: 1101.",
      "Otto bit insieme fanno un BYTE. Con un byte il computer scrive anche le lettere: la A maiuscola è 01000001."
    ],
    crea(svg) {
      svg.append(s("rect", { width: 800, height: 450, fill: "#14202B" }));
      const lamp = (x, y, r) => {
        const vetro = s("circle", { cx: x, cy: y, r, stroke: "#fff", "stroke-width": 4 });
        const cifra = testo(x, y + r + 50, "0", 40, "#fff");
        return { g: s("g", {}, vetro, s("rect", { x: x - r * .45, y: y + r - 4, width: r * .9, height: r * .5, rx: 4, fill: "#9AA3AA" }), cifra), vetro, cifra,
          metti(on) { vetro.setAttribute("fill", on ? GIALLO : "#3A4652"); cifra.textContent = on ? "1" : "0"; } };
      };
      const una = lamp(400, 170, 70);
      const quattro = [8, 4, 2, 1].map((v, i) => { const l = lamp(160 + i * 160, 170, 55); l.g.append(testo(160 + i * 160, 75, "vale " + v, 24, "#9CD3FF")); return l; });
      const otto = Array.from({ length: 8 }, (_, i) => lamp(85 + i * 90, 170, 34));
      const g4 = s("g", {}, ...quattro.map(l => l.g));
      const somma = testo(400, 405, "", 32, GIALLO);
      const g8 = s("g", {}, ...otto.map(l => l.g), testo(400, 405, "01000001 = A", 34, GIALLO), testo(400, 70, "1 byte = 8 bit", 28, "#9CD3FF"));
      const vai = scene(svg, [[una.g, [0, 1]], [g4, [2, 3, 4]], [somma, [3, 4]], [g8, [5]]]);
      const nomeBit = testo(400, 405, "bit", 34, GIALLO);
      svg.append(nomeBit);
      "01000001".split("").forEach((c, i) => otto[i].metti(c === "1"));
      let k = 0;
      const ferma = ciclo(t => {
        if (k === 0 || k === 1) una.metti(Math.floor(t / 900) % 2 === 0);
        if (k === 2) { const n = Math.floor(t / 1100) % 16; quattro.forEach((l, i) => l.metti((n >> (3 - i)) & 1)); somma.textContent = ""; }
      });
      return {
        vai(n) {
          k = n; vai(n); vedi(nomeBit, n === 1);
          const num = n === 3 ? 5 : n === 4 ? 13 : null;
          if (num !== null) { quattro.forEach((l, i) => l.metti((num >> (3 - i)) & 1)); somma.textContent = n === 3 ? "4 + 1 = 5" : "8 + 4 + 1 = 13"; }
        },
        ferma
      };
    }
  };

  // ----- l'algoritmo: il robot sulla griglia -----
  const ALGORITMO = {
    passi: [
      "Un ALGORITMO è una lista di istruzioni precise, una dopo l'altra, per arrivare a un risultato. Il robot deve arrivare alla stella.",
      "Seguiamo le istruzioni in ordine: avanti, avanti, gira a destra, avanti, avanti. Il robot arriva alla stella!",
      "Ma se un'istruzione è sbagliata, il robot sbaglia: qui «gira a sinistra» al posto di «gira a destra». Un errore nel programma si chiama BUG.",
      "Cerchiamo il bug e lo correggiamo: ora funziona. Correggere gli errori si chiama DEBUG.",
      "Quando scriviamo le istruzioni in un linguaggio che il computer capisce, facciamo un PROGRAMMA. Scrivere programmi si chiama programmare, o fare coding."
    ],
    crea(svg) {
      svg.append(s("rect", { width: 800, height: 450, fill: "#F4F1E8" }));
      const X = 330, Y = 60, L = 80;
      for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) svg.append(s("rect", { x: X + i * L, y: Y + j * L, width: L, height: L, fill: (i + j) % 2 ? "#fff" : "#EDE7D6", stroke: "#C9BFA6" }));
      svg.append(s("path", { d: "M0,-26 L7,-8 L26,-8 L11,4 L17,23 L0,12 L-17,23 L-11,4 L-26,-8 L-7,-8 Z", fill: GIALLO, stroke: NERO, "stroke-width": 3, transform: `translate(${X + 4.5 * L} ${Y + 1.5 * L})` }));
      const robot = s("g", {}, s("rect", { x: -26, y: -26, width: 52, height: 52, rx: 10, fill: "#7FA7D9", stroke: NERO, "stroke-width": 4 }),
        s("circle", { cx: 12, cy: -8, r: 6, fill: NERO }), s("circle", { cx: 12, cy: 8, r: 6, fill: NERO }), s("rect", { x: 24, y: -6, width: 10, height: 12, fill: NERO }));
      svg.append(robot);
      const lista = s("g", {});
      svg.append(lista);
      const GIUSTO = ["avanti", "avanti", "gira a destra", "avanti", "avanti"];
      const SBAGLIATO = ["avanti", "avanti", "gira a sinistra", "avanti", "avanti"];
      // il robot parte in basso a sinistra (colonna 2, riga 3) e guarda in su; destra = verso est
      const esegui = (istr, n) => {
        let c = 2.5, r = 3.5, dir = 3; // 0 est, 1 sud, 2 ovest, 3 nord
        for (let i = 0; i < n; i++) {
          const x = istr[i];
          if (x === "avanti") { c += [1, 0, -1, 0][dir]; r += [0, 1, 0, -1][dir]; }
          if (x === "gira a destra") dir = (dir + 1) % 4;
          if (x === "gira a sinistra") dir = (dir + 3) % 4;
        }
        return [c, r, dir];
      };
      const scrivi = (istr, attiva, rossa) => {
        lista.replaceChildren(testo(160, 70, "ISTRUZIONI", 24, BLU),
          ...istr.map((t, i) => s("g", {}, s("rect", { x: 30, y: 95 + i * 56, width: 260, height: 44, rx: 10, fill: i === attiva ? GIALLO : "#fff", stroke: i === rossa ? ROSSO : "#9AA3AA", "stroke-width": i === rossa ? 5 : 2 }),
            testo(160, 125 + i * 56, (i + 1) + ". " + t, 22, i === rossa ? ROSSO : NERO))));
      };
      const codice = s("g", {}, s("rect", { x: 30, y: 370, width: 740, height: 60, rx: 12, fill: "#1D2329" }), testo(400, 410, "programma = algoritmo scritto per il computer", 24, "#9CFF9C"));
      svg.append(codice);
      let k = 0;
      const ferma = ciclo(t => {
        const istr = k === 2 ? SBAGLIATO : GIUSTO;
        const n = k === 0 ? 0 : k === 4 ? 5 : Math.min(5, Math.floor((t / 1000) % 8));
        const [c, r, dir] = esegui(istr, n);
        robot.setAttribute("transform", `translate(${X + c * L} ${Y + r * L}) rotate(${dir * 90})`);
        if (k !== 4) scrivi(istr, n - 1, k === 2 ? 2 : -1);
      });
      return { vai(n) { k = n; vedi(codice, n === 4); if (n === 4) scrivi(GIUSTO, -1, -1); }, ferma };
    }
  };


  // ----- la bussola: la calamita, la storia, come si usa, come costruirne una -----
  const BUSSOLA = {
    passi: [
      "La BUSSOLA è uno strumento che ci dice dov'è il nord. Ha un ago che si gira da solo e una scatola con scritti i punti cardinali.",
      "Tutto comincia da una pietra speciale, la MAGNETITE: è una calamita naturale e attira il ferro. In Cina la conoscevano già più di duemila anni fa.",
      "Se strofino un ago di ferro sulla calamita, l'ago diventa anche lui una piccola calamita. Se lo lascio girare libero, per esempio su un sughero nell'acqua, si mette sempre nella stessa direzione: verso nord. Il primo a scriverlo chiaramente fu lo scienziato cinese Shen Kuo, nel 1088.",
      "I marinai cinesi usavano l'ago calamitato per navigare intorno all'anno 1100. Poco dopo arrivò anche nel Mediterraneo: in Europa se ne scrive intorno al 1190. I marinai chiusero l'ago in una scatoletta, il «bossolo»: da qui il nome BUSSOLA. Ad Amalfi si racconta di un inventore, Flavio Gioia, ma è solo una leggenda.",
      "Perché l'ago indica il nord? Perché la Terra stessa è come una grande calamita! L'ago punta verso il polo nord magnetico, che è vicino al Polo Nord, ma non proprio nello stesso posto.",
      "Come si usa: tengo la bussola piatta sulla mano, lontana da oggetti di ferro, calamite e telefoni, che ingannano l'ago. Aspetto che l'ago stia fermo.",
      "Poi giro piano la scatola finché la N è sotto la punta colorata dell'ago. Ora so dove sono il nord, l'est, il sud e l'ovest.",
      "Proviamo a costruirne una in classe: strofino un ago sulla calamita, sempre nello stesso verso, una ventina di volte. Lo appoggio su un tappo di sughero che galleggia in una ciotola d'acqua. Quando si ferma, l'ago indica il nord!"
    ],
    crea(svg) {
      svg.append(s("rect", { width: 800, height: 450, fill: "#F5F0E4" }));
      const CX = 250, CY = 225, R = 150;
      // la bussola: scatola, quadrante che gira, ago
      const quadrante = s("g", {});
      quadrante.append(s("circle", { r: R - 16, fill: "#FFFDF6", stroke: NERO, "stroke-width": 3 }));
      for (let i = 0; i < 36; i++) { const a = i * Math.PI / 18, l = i % 9 === 0 ? 22 : i % 3 === 0 ? 14 : 8;
        quadrante.append(s("line", { x1: Math.sin(a) * (R - 18), y1: -Math.cos(a) * (R - 18), x2: Math.sin(a) * (R - 18 - l), y2: -Math.cos(a) * (R - 18 - l), stroke: NERO, "stroke-width": i % 9 ? 2 : 4 })); }
      [["N", 0, ROSSO], ["E", 90, NERO], ["S", 180, NERO], ["O", 270, NERO]].forEach(([l, g, c]) => {
        const a = g * Math.PI / 180; quadrante.append(testo(Math.sin(a) * (R - 62), -Math.cos(a) * (R - 62) + 13, l, 38, c)); });
      const ago = s("g", {}, s("path", { d: "M0,-112 L16,0 L-16,0 Z", fill: ROSSO, stroke: NERO, "stroke-width": 3 }),
        s("path", { d: "M0,112 L16,0 L-16,0 Z", fill: "#fff", stroke: NERO, "stroke-width": 3 }), s("circle", { r: 9, fill: GIALLO, stroke: NERO, "stroke-width": 3 }));
      const bussola = s("g", { transform: `translate(${CX} ${CY})` }, s("circle", { r: R + 8, fill: "#B8862F", stroke: NERO, "stroke-width": 5 }), s("circle", { r: R - 6, fill: "#D9B26A" }), quadrante, ago);
      const nordVero = s("g", {}, s("path", { d: `M${CX},${CY - R - 60} l-14,26 h28 Z`, fill: BLU }), testo(CX + 70, CY - R - 34, "nord", 22, BLU));
      const titolo = s("g", {}, testo(590, 170, "LA BUSSOLA", 46, BLU), testo(590, 220, "indica il nord", 28), testo(590, 300, "ago + scatola", 24, "#6B5A3A"));
      const consigli = s("g", {}, testo(590, 130, "piatta sulla mano", 26, VERDE), testo(590, 190, "lontana da ferro,", 24, ROSSO), testo(590, 222, "calamite e telefoni", 24, ROSSO), testo(590, 290, "aspetto che si fermi", 26, VERDE));
      const allinea = s("g", {}, testo(590, 160, "giro la scatola:", 28), testo(590, 205, "la N sotto la punta", 28, ROSSO), testo(590, 240, "colorata dell'ago", 28, ROSSO));
      // la magnetite con i chiodi
      const pietra = s("g", {}, s("path", { d: "M300,250 C300,170 420,150 480,190 C560,200 560,300 500,320 C430,350 320,330 300,250 Z", fill: "#4A4A52", stroke: NERO, "stroke-width": 5 }),
        ...[[310, 220, -60], [380, 175, -15], [470, 185, 20], [540, 250, 75], [470, 325, 150], [360, 315, -150]].map(([x, y, r]) =>
          s("g", { transform: `translate(${x} ${y}) rotate(${r})` }, s("rect", { x: -4, y: -70, width: 8, height: 70, fill: "#A8AFB6", stroke: NERO, "stroke-width": 2 }), s("rect", { x: -11, y: -76, width: 22, height: 8, rx: 2, fill: "#A8AFB6", stroke: NERO, "stroke-width": 2 }))),
        testo(420, 432, "magnetite: una calamita naturale", 28), testo(650, 90, "attira il ferro", 24, ROSSO));
      // l'ago sul sughero nell'acqua (passi 2 e 7)
      const agoAcqua = s("g", { transform: "rotate(0)" }, s("rect", { x: -120, y: -5, width: 240, height: 10, rx: 5, fill: "#A8AFB6", stroke: NERO, "stroke-width": 2 }), s("path", { d: "M120,-5 L136,0 L120,5 Z", fill: ROSSO }));
      const sughero = s("g", { transform: "translate(400 215)" }, s("circle", { r: 40, fill: "#C8925A", stroke: NERO, "stroke-width": 4 }), agoAcqua);
      const ciotola = s("g", {}, s("ellipse", { cx: 400, cy: 215, rx: 230, ry: 150, fill: "#BFE3F5", stroke: NERO, "stroke-width": 6 }), sughero,
        s("path", { d: "M720,90 l-14,26 h28 Z", fill: BLU }), testo(720, 145, "nord", 22, BLU), testo(400, 420, "ago calamitato su un tappo di sughero", 26));
      // il viaggio dalla Cina al Mediterraneo
      const nave = (x, y, c) => s("g", { transform: `translate(${x} ${y})` }, s("path", { d: "M-60,0 L60,0 L42,26 L-42,26 Z", fill: "#8A5A2B", stroke: NERO, "stroke-width": 3 }),
        s("line", { x1: 0, y1: 0, x2: 0, y2: -80, stroke: NERO, "stroke-width": 4 }), s("path", { d: "M4,-76 L52,-14 L4,-14 Z", fill: c, stroke: NERO, "stroke-width": 3 }));
      const viaggio = s("g", {}, s("rect", { y: 300, width: 800, height: 150, fill: "#9FCDEB" }), nave(630, 310, "#E9C46A"), nave(170, 310, "#fff"),
        testo(630, 120, "CINA", 34, ROSSO), testo(630, 160, "verso il 1100", 24), testo(170, 120, "MEDITERRANEO", 30, BLU), testo(170, 160, "verso il 1190", 24),
        s("path", { d: "M540,200 C450,150 350,150 260,200", fill: "none", stroke: NERO, "stroke-width": 4, "stroke-dasharray": "10 8" }), s("path", { d: "M276,184 L258,202 L283,206", fill: "none", stroke: NERO, "stroke-width": 4 }),
        testo(400, 420, "bossolo = scatoletta → BUSSOLA", 28, NERO));
      // la Terra calamita
      const linee = s("g", {});
      [60, 110, 160].forEach(w => [-1, 1].forEach(lato => linee.append(s("path", { d: `M400,95 C${400 + lato * (w * 2.2)},40 ${400 + lato * (w * 2.2)},410 400,355`, fill: "none", stroke: "#E07A5F", "stroke-width": 3, "stroke-dasharray": "6 6" }))));
      const piccoli = [[180, 225], [620, 225], [300, 70], [500, 70], [300, 380], [500, 380]].map(([x, y]) => s("g", { transform: `translate(${x} ${y})` },
        s("path", { d: "M0,-22 L7,0 L-7,0 Z", fill: ROSSO }), s("path", { d: "M0,22 L7,0 L-7,0 Z", fill: "#fff", stroke: NERO, "stroke-width": 1 })));
      const terra = s("g", {}, linee, s("circle", { cx: 400, cy: 225, r: 130, fill: "#2A6FBF", stroke: NERO, "stroke-width": 4 }),
        s("ellipse", { cx: 370, cy: 190, rx: 60, ry: 40, fill: "#5BA35B" }), s("ellipse", { cx: 450, cy: 280, rx: 40, ry: 55, fill: "#5BA35B" }),
        s("circle", { cx: 386, cy: 100, r: 7, fill: ROSSO }), testo(300, 30, "polo nord magnetico", 20, ROSSO), s("line", { x1: 330, y1: 38, x2: 382, y2: 94, stroke: ROSSO, "stroke-width": 2 }),
        s("circle", { cx: 400, cy: 95, r: 6, fill: BLU }), testo(520, 30, "Polo Nord", 20, BLU), s("line", { x1: 500, y1: 38, x2: 405, y2: 92, stroke: BLU, "stroke-width": 2 }),
        ...piccoli, testo(400, 440, "la Terra è come una grande calamita", 24));
      const vai = scene(svg, [[bussola, [0, 5, 6]], [nordVero, [0, 5, 6]], [titolo, [0]], [consigli, [5]], [allinea, [6]], [pietra, [1]], [ciotola, [2, 7]], [viaggio, [3]], [terra, [4]]]);
      // l'ago oscilla e si ferma verso il nord vero (in alto); il quadrante gira solo al passo 6
      let k = 0, a = 70, v = 0, d = 0, dVerso = 0, ult = -1, aw = 80, vw = 0;
      const ferma = ciclo(t => {
        const dt = ult < 0 ? 0 : Math.min(.05, (t - ult) / 1000); ult = t;
        if (movimentoRidotto()) { a = 0; aw = 0; d = dVerso; }
        v += (-a * 9 - v * 1.6) * dt; a += v * dt;
        vw += (-aw * 4 - vw * 2.4) * dt; aw += vw * dt;
        d += (dVerso - d) * Math.min(1, dt * 1.5);
        ago.setAttribute("transform", `rotate(${a.toFixed(2)})`);
        quadrante.setAttribute("transform", `rotate(${d.toFixed(2)})`);
        agoAcqua.setAttribute("transform", `rotate(${(aw - 90).toFixed(2)})`);
      });
      return {
        vai(n) {
          k = n; vai(n);
          if (n === 0 || n === 5) { a = 75; v = 0; }
          if (n === 2 || n === 7) { aw = 80; vw = 0; }
          dVerso = n === 5 ? 50 : 0;
          if (n === 6) d = 50;
          if (n === 5) d = 50;
        },
        ferma
      };
    }
  };

  return { bussola: BUSSOLA, "zoom-universo": ZOOM_FUORI, "zoom-materia": ZOOM_DENTRO, quanti: QUANTI, computer: COMPUTER, binario: BINARIO, algoritmo: ALGORITMO };
}
