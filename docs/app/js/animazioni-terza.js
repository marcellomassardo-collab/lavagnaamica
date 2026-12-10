// Spiegazioni animate per la terza: scienziato, metodo scientifico, miscugli, storico, fossili, mito, tempi del verbo,
// la lettera H, le doppie, confrontare i numeri, risolvere un problema. I ferri del mestiere arrivano da animazioni.js.

export function animazioniTerza({ s, scritta, etichetta, vedi, figura, picto, regista, dado, ciclo, cellula }) {
  const NERO = "#1D2329", ROSSO = "#C0282B", BLU = "#2B7FC4", VERDE = "#1E8A4C";
  const fondo = (svg, colore) => svg.append(s("rect", { width: 800, height: 450, fill: colore }));
  const testo = (x, y, t, misura, colore, altro) => scritta(x, y, t, Object.assign({ "font-size": misura, "font-weight": 800, fill: colore || NERO }, altro || {}));
  // gruppi: [[nodo, [passi in cui si vede]], …]
  function scena(svg, gruppi) {
    gruppi.forEach(([n]) => { n.classList.add("sp-sfuma"); vedi(n, false); svg.append(n); });
    return k => gruppi.forEach(([n, passi]) => vedi(n, passi.includes(k)));
  }
  // una carta bianca con una figura e una scritta sotto
  function carta(x, y, w, h, href, righe, misura) {
    const alto = righe.length ? righe.length * 28 + 10 : 0;
    return s("g", {}, s("rect", { x, y, width: w, height: h, rx: 16, fill: "#fff", stroke: "#DDD5C3", "stroke-width": 3 }),
      href ? figura(href, x + 10, y + 10, w - 20, h - 20 - alto) : null,
      righe.map((r, i) => testo(x + w / 2, y + h - alto + 18 + i * 28, r, i ? Math.min(misura, 22) : misura, i ? "#4A5560" : NERO)));
  }

  // un bicchiere con l'acqua: il livello scende quando evapora
  let contatore = 0;
  function bicchiere(x, y, w, h) {
    const id = "sp-bic-" + (++contatore), k = w * .12;
    const dentro = s("g", { "clip-path": `url(#${id})` });
    const acqua = s("rect", { x, y: y + h * .3, width: w, height: h * .7, fill: "#BFE3F5" });
    acqua.style.cssText = "transform-box:fill-box;transform-origin:50% 100%;transition:transform 4s ease-in-out";
    dentro.append(acqua);
    const g = s("g", {}, s("defs", {}, s("clipPath", { id }, s("path", { d: `M${x} ${y} L${x + k} ${y + h} L${x + w - k} ${y + h} L${x + w} ${y} Z` }))), dentro,
      s("path", { d: `M${x} ${y} L${x + k} ${y + h} L${x + w - k} ${y + h} L${x + w} ${y}`, fill: "none", stroke: "#4A5560", "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round" }));
    return { g, dentro, acqua, livello: q => { acqua.style.transform = `scaleY(${q})`; } };
  }
  // granelli che cadono sul fondo del bicchiere
  function granelli(seme, n, x, w, yAlto, yFondo, spessore, colore, bordo) {
    const r = dado(seme);
    const lista = Array.from({ length: n }, () => {
      const c = s("circle", { cx: (x + w * (.2 + r() * .6)).toFixed(1), cy: (yFondo - r() * spessore).toFixed(1), r: 4, fill: colore, stroke: bordo, "stroke-width": 1 });
      c.style.transition = `transform ${(1.2 + r() * .9).toFixed(2)}s ease-in, opacity 1.5s`;
      return c;
    });
    const stato = (mossa, op) => lista.forEach(c => { c.style.transform = mossa; c.style.opacity = op; });
    return { lista, su: () => stato(`translateY(${yAlto - yFondo}px)`, 0), giu: () => stato("none", 1), svaniti: () => stato("none", 0) };
  }
  const vaporeSu = (x, y) => s("g", {}, [0, 40, 80].map((d, i) => s("g", { transform: `translate(${x + d} ${y})` },
    s("path", { d: "M0 0 q-12 -14 0 -28 q12 -14 0 -28", fill: "none", stroke: "#9AA8B4", "stroke-width": 5, "stroke-linecap": "round", class: "sp-sale", style: `animation-delay:${i * .7}s` }))));

  /* ---------- chi è lo scienziato ---------- */
  const SCIENZIATO = {
    passi: [
      "Lo scienziato studia la natura. Si fa delle domande e cerca le risposte con delle prove.",
      "Gli scienziati sono tanti. Il botanico studia le piante. Lo zoologo studia gli animali.",
      "Il chimico studia di che cosa sono fatte le sostanze. L'astronomo studia le stelle e i pianeti.",
      "Lo scienziato usa degli strumenti. Con il microscopio guarda le cose piccolissime, che da soli i nostri occhi non vedono.",
      "Altri strumenti servono per misurare. La bilancia misura il peso, il termometro misura la temperatura.",
      "Il cilindro graduato misura i liquidi: si guarda a quale tacca arriva l'acqua."
    ],
    crea(svg) {
      fondo(svg, "#EEF6F1");
      const domande = s("g", {}, [["Perché il ghiaccio si scioglie?", 110], ["Come cresce una pianta?", 210], ["Perché la Luna cambia forma?", 310]].map(([t, y]) =>
        s("g", {}, s("rect", { x: 365, y: y - 34, width: 390, height: 56, rx: 28, fill: "#fff", stroke: BLU, "stroke-width": 3 }), testo(560, y + 2, t, 20, BLU))));
      const chi = s("g", {}, figura(picto(8076), 40, 70, 280, 320));
      const c1 = s("g", {}, carta(90, 50, 290, 350, picto(3143), ["IL BOTANICO", "studia le piante"], 26), carta(420, 50, 290, 350, picto(8025), ["LO ZOOLOGO", "studia gli animali"], 26));
      const c2 = s("g", {}, carta(90, 50, 290, 350, picto(8076), ["IL CHIMICO", "studia le sostanze"], 26), carta(420, 50, 290, 350, picto(15339), ["L'ASTRONOMO", "studia le stelle"], 26));
      const r = dado(17);
      const vive = s("g", {}, Array.from({ length: 9 }, (_, i) => s("g", { class: "sp-pulsa", style: `animation-delay:-${(i * .3).toFixed(1)}s` },
        cellula(468 + (i % 3) * 85 + r() * 14, 137 + Math.floor(i / 3) * 80 + r() * 14, 28, i % 2 ? "#BFE3D0" : "#7FD1AE"))));
      const micro = s("g", { class: "sp-va" }, figura("foto/microscopio.jpg", 60, 30, 260, 350), testo(190, 420, "MICROSCOPIO", 26),
        s("circle", { cx: 560, cy: 218, r: 165, fill: "#F5FBF8", stroke: NERO, "stroke-width": 8 }), vive, testo(560, 425, "CELLULE INGRANDITE", 24));
      const mis = s("g", {}, carta(70, 50, 360, 350, "foto/bilancia.jpg", ["BILANCIA", "il peso"], 26), carta(470, 50, 260, 350, "foto/termometro.png", ["TERMOMETRO", "la temperatura"], 26));
      const cil = s("g", {}, carta(230, 30, 340, 390, "foto/cilindro-graduato.jpg", ["CILINDRO GRADUATO", "i liquidi"], 26));
      return { vai: scena(svg, [[chi, [0]], [domande, [0]], [c1, [1]], [c2, [2]], [micro, [3]], [mis, [4]], [cil, [5]]]), ferma() {} };
    }
  };

  /* ---------- il metodo scientifico: acqua e sale ---------- */
  const METODO = {
    passi: [
      "Lo scienziato segue sempre un ordine preciso: è il metodo scientifico. Proviamolo con l'acqua e il sale.",
      "Prima c'è l'OSSERVAZIONE. Metto il sale nell'acqua e mescolo. Il sale non si vede più! Dov'è finito?",
      "Poi c'è l'IPOTESI, cioè una risposta da provare. Forse il sale è ancora nell'acqua, sciolto.",
      "Poi c'è l'ESPERIMENTO. Per scoprire se l'ipotesi è giusta, lascio evaporare tutta l'acqua.",
      "Alla fine c'è la CONCLUSIONE. Sul fondo c'è il sale: l'ipotesi era giusta. Il sale era sciolto nell'acqua.",
      "E se l'ipotesi è sbagliata? Non importa: anche così ho imparato qualcosa. Faccio un'altra ipotesi e riprovo."
    ],
    crea(svg) {
      fondo(svg, "#EEF4F8");
      const tappe = ["OSSERVAZIONE", "IPOTESI", "ESPERIMENTO", "CONCLUSIONE"].map((n, i) => {
        const ret = s("rect", { x: 30, y: 45 + i * 95, width: 290, height: 72, rx: 18, fill: "#fff", stroke: "#B8C4CE", "stroke-width": 4 });
        svg.append(ret, s("circle", { cx: 70, cy: 81 + i * 95, r: 22, fill: NERO }), testo(70, 89 + i * 95, String(i + 1), 24, "#fff"), testo(205, 89 + i * 95, n, 23));
        return ret;
      });
      const b = bicchiere(440, 120, 230, 260);
      const sale = granelli(5, 60, 440, 230, 90, 370, 22, "#fff", "#8FA3B5");
      b.g.append(...sale.lista);
      svg.append(b.g);
      const dubbio = s("g", {}, testo(730, 150, "?", 90, ROSSO));
      const idea = s("g", {}, s("ellipse", { cx: 555, cy: 62, rx: 205, ry: 46, fill: "#fff", stroke: BLU, "stroke-width": 4 }), testo(555, 70, "Forse è sciolto nell'acqua…", 23, BLU));
      const vapore = vaporeSu(515, 215);
      const giusto = s("g", {}, testo(555, 80, "✔ Il sale c'era!", 32, VERDE));
      const giro = s("g", {}, s("path", { d: "M332 270 Q 385 222 334 180 M352 183 L330 175 L328 198", fill: "none", stroke: ROSSO, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }));
      const mostra = scena(svg, [[dubbio, [1]], [idea, [2]], [vapore, [3]], [giusto, [4]], [giro, [5]]]);
      const r = regista();
      return {
        vai(k) {
          r.pulisci();
          mostra(k);
          tappe.forEach((t, i) => { const ora = i + 1 === k; t.setAttribute("stroke", ora ? "#F2B705" : "#B8C4CE"); t.setAttribute("stroke-width", ora ? 8 : 4); t.setAttribute("fill", ora ? "#FFF4C2" : i + 1 < k ? "#E2F6EA" : "#fff"); });
          b.livello(k === 3 || k === 4 ? 0 : 1);
          if (k === 0) sale.su();
          if (k === 1) { vedi(dubbio, false); sale.su(); r.dopo(500, sale.giu); r.dopo(3400, sale.svaniti); r.dopo(4600, () => vedi(dubbio, true)); }
          if (k === 2 || k === 5) sale.svaniti();
          if (k === 3) { sale.svaniti(); r.dopo(3600, sale.giu); }
          if (k === 4) sale.giu();
        },
        ferma() { r.pulisci(); }
      };
    }
  };

  /* ---------- i miscugli ---------- */
  const MISCUGLI = {
    passi: [
      "Quando mettiamo insieme due o più sostanze, facciamo un miscuglio.",
      "Acqua e sabbia. La sabbia va sul fondo: vedo bene le parti diverse. È un miscuglio ETEROGENEO.",
      "Acqua e olio. L'olio resta sopra e non si scioglie: vedo le parti diverse. Anche questo è ETEROGENEO.",
      "Acqua e zucchero. Mescolo, e non vedo più le parti diverse. È un miscuglio OMOGENEO. Si chiama anche soluzione.",
      "Lo zucchero non è sparito! Si è diviso in particelle così piccole che non si vedono. Infatti l'acqua è dolce.",
      "I miscugli si possono separare. Il filtro ferma la sabbia e lascia passare l'acqua.",
      "Con l'acqua e il sale il filtro non basta, perché passa anche il sale sciolto. Bisogna far evaporare l'acqua: il sale resta."
    ],
    crea(svg) {
      fondo(svg, "#F4F1E8");
      const due = s("g", {}, testo(400, 80, "UNA SOSTANZA + UN'ALTRA SOSTANZA", 30), testo(400, 400, "= UN MISCUGLIO", 40, VERDE),
        s("circle", { cx: 280, cy: 220, r: 95, fill: "#BFE3F5", stroke: BLU, "stroke-width": 5 }), testo(280, 230, "ACQUA", 28), testo(400, 242, "+", 64),
        s("circle", { cx: 520, cy: 220, r: 95, fill: "#E9CF9A", stroke: "#B7793F", "stroke-width": 5 }), testo(520, 230, "SABBIA", 28));
      const nome = (a, b, sotto, colore) => s("g", {}, testo(215, 170, a, 36), testo(215, 218, b, 36), testo(215, 310, sotto, 36, colore));
      const bs = bicchiere(460, 90, 260, 290), sabbia = granelli(9, 190, 460, 260, 60, 372, 55, "#C99A4B", "#8A6D33");
      bs.g.append(...sabbia.lista);
      const gs = s("g", {}, bs.g, nome("ACQUA", "e SABBIA", "ETEROGENEO", ROSSO));
      // l'olio sta sopra l'acqua: non si scioglie, e le gocce che restano sotto risalgono
      const bo = bicchiere(430, 90, 260, 290);
      bo.dentro.append(s("rect", { x: 430, y: 177, width: 260, height: 73, fill: "#E8C23A" }), s("line", { x1: 430, x2: 690, y1: 250, y2: 250, stroke: "#A88A1A", "stroke-width": 3 }),
        ...[510, 560, 610].map((x, i) => s("circle", { cx: x, cy: 345, r: 8, fill: "#E8C23A", stroke: "#A88A1A", "stroke-width": 2, class: "sp-goccia", style: `animation-delay:${i * .8}s` })));
      const go = s("g", {}, bo.g, testo(740, 220, "OLIO", 20), testo(735, 320, "ACQUA", 20), nome("ACQUA", "e OLIO", "ETEROGENEO", ROSSO));
      const bz = bicchiere(460, 90, 260, 290), zucchero = granelli(12, 80, 460, 260, 60, 372, 30, "#fff", "#B8C4CE");
      bz.g.append(...zucchero.lista);
      const gz = s("g", {}, bz.g, nome("ACQUA", "e ZUCCHERO", "OMOGENEO", VERDE));
      // la lente che mostra le particelle: azzurre d'acqua e bianche di zucchero, mescolate
      const r = dado(23);
      const part = Array.from({ length: 46 }, (_, i) => {
        const a = r() * 6.28, d = Math.sqrt(r()) * 132;
        return { x: 590 + Math.cos(a) * d, y: 205 + Math.sin(a) * d, vx: (r() - .5) * 1.4, vy: (r() - .5) * 1.4,
          n: s("circle", { r: i % 4 ? 11 : 15, fill: i % 4 ? "#6FB7E0" : "#fff", stroke: i % 4 ? BLU : "#8FA3B5", "stroke-width": 2 }) };
      });
      const bp = bicchiere(60, 110, 210, 240);
      const lente = s("g", {}, bp.g, s("circle", { cx: 165, cy: 270, r: 22, fill: "none", stroke: NERO, "stroke-width": 4 }),
        s("path", { d: "M182 256 L455 110 M182 284 L455 300", stroke: NERO, "stroke-width": 3 }),
        s("circle", { cx: 590, cy: 205, r: 160, fill: "#EAF6FC", stroke: NERO, "stroke-width": 8 }), part.map(p => p.n),
        s("circle", { cx: 465, cy: 413, r: 11, fill: "#6FB7E0", stroke: BLU, "stroke-width": 2 }), testo(520, 420, "acqua", 22),
        s("circle", { cx: 600, cy: 413, r: 14, fill: "#fff", stroke: "#8FA3B5", "stroke-width": 2 }), testo(670, 420, "zucchero", 22));
      const muovi = () => part.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        const dx = p.x - 590, dy = p.y - 205, d = Math.hypot(dx, dy);
        if (d > 137) { p.x = 590 + dx / d * 136; p.y = 205 + dy / d * 136; const c = (p.vx * dx + p.vy * dy) / (d * d); p.vx -= 2 * c * dx; p.vy -= 2 * c * dy; }
        p.n.setAttribute("cx", p.x.toFixed(1)); p.n.setAttribute("cy", p.y.toFixed(1));
      });
      muovi();
      // l'imbuto con il filtro: la sabbia bagnata resta nella punta, le gocce passano
      const bf = bicchiere(310, 290, 180, 145), q = dado(31);
      const filtro = s("g", {}, bf.g, s("path", { d: "M270 60 L530 60 L412 210 L412 262 L388 262 L388 210 Z", fill: "#fff", stroke: "#4A5560", "stroke-width": 6, "stroke-linejoin": "round" }),
        s("path", { d: "M300 80 L500 80 L400 203 Z", fill: "#F4E9D2", stroke: "#B7793F", "stroke-width": 3, "stroke-dasharray": "7 5" }),
        Array.from({ length: 70 }, () => { const yy = 135 + q() * 56, mezzo = (200 - yy) * .74; return s("circle", { cx: (400 + (q() * 2 - 1) * mezzo).toFixed(1), cy: yy.toFixed(1), r: 4, fill: "#C99A4B", stroke: "#8A6D33", "stroke-width": 1 }); }),
        [0, 1, 2].map(i => s("path", { d: "M400 264 q-8 14 0 20 q8 -6 0 -20", fill: BLU, class: "sp-goccia-giu", style: `animation-delay:${i * .5}s` })),
        testo(650, 130, "IL FILTRO", 26), testo(650, 164, "FERMA LA SABBIA", 22), testo(640, 360, "L'ACQUA PASSA", 24, BLU));
      const be = bicchiere(250, 120, 220, 250), sale = granelli(5, 60, 250, 220, 90, 362, 22, "#fff", "#8FA3B5");
      be.g.append(...sale.lista);
      const evap = s("g", {}, be.g, vaporeSu(320, 200), testo(630, 170, "L'ACQUA EVAPORA", 26, BLU), testo(630, 350, "IL SALE RESTA", 28));
      const mostra = scena(svg, [[due, [0]], [gs, [1]], [go, [2]], [gz, [3]], [lente, [4]], [filtro, [5]], [evap, [6]]]);
      const reg = regista();
      let fermaCiclo = null;
      const basta = () => { reg.pulisci(); if (fermaCiclo) { fermaCiclo(); fermaCiclo = null; } };
      return {
        vai(k) {
          basta();
          mostra(k);
          sabbia.su(); zucchero.su(); sale.svaniti(); be.livello(1); bf.livello(0);
          if (k === 1) reg.dopo(500, sabbia.giu);
          if (k === 3) { reg.dopo(500, zucchero.giu); reg.dopo(3400, zucchero.svaniti); }
          if (k === 4) fermaCiclo = ciclo(muovi);
          if (k === 5) reg.dopo(400, () => bf.livello(.9));
          if (k === 6) { reg.dopo(400, () => be.livello(0)); reg.dopo(3800, sale.giu); }
        },
        ferma: basta
      };
    }
  };

  /* ---------- lo storico e i suoi strumenti ---------- */
  const STORICO = {
    passi: [
      "Lo storico studia il passato. Non può tornare indietro nel tempo: allora cerca le tracce, cioè le fonti.",
      "Dove trova le fonti? Negli archivi e nelle biblioteche ci sono i documenti e i libri. Nei musei ci sono i reperti.",
      "Poi mette i fatti in ordine sulla linea del tempo: che cosa è successo prima e che cosa è successo dopo.",
      "Con la carta geostorica vede dove sono successi i fatti.",
      "Lo storico non lavora da solo. L'archeologo scava e trova gli oggetti. Il paleontologo studia i fossili.",
      "Il geologo studia le rocce. L'antropologo studia l'essere umano e il suo modo di vivere.",
      "Alla fine lo storico confronta tutte le fonti e racconta che cosa è successo."
    ],
    crea(svg) {
      fondo(svg, "#FFF8EC");
      const uno = s("g", {}, figura(picto(9191), 40, 70, 250, 310), carta(330, 35, 200, 180, "foto/tavoletta-cuneiforme.jpg", [], 18), carta(560, 35, 200, 180, "foto/anfora-greca.jpg", [], 18),
        carta(330, 235, 200, 180, "foto/pittura-rupestre.jpg", [], 18), carta(560, 235, 200, 180, "foto/trilobite.jpg", [], 18));
      const dove = s("g", {}, carta(60, 50, 320, 350, picto(6063), ["ARCHIVI E BIBLIOTECHE", "documenti e libri"], 23), carta(420, 50, 320, 350, picto(32406), ["MUSEI", "reperti"], 26));
      const X = [130, 310, 490, 670];
      const linea = s("g", {}, s("path", { d: "M40 300 L750 300 M735 285 L755 300 L735 315", fill: "none", stroke: NERO, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }),
        testo(80, 355, "PRIMA", 26), testo(720, 355, "DOPO", 26));
      const fatti = [["foto/terra-primitiva.jpg", "TERRA DI MAGMA"], ["foto/vita-nel-mare.jpg", "VITA NEL MARE"], ["foto/ominide.jpg", "PRIMI OMINIDI"], ["foto/piramidi.jpg", "PIRAMIDI"]].map(([f, n], i) =>
        s("g", {}, s("line", { x1: X[i], x2: X[i], y1: 265, y2: 300, stroke: NERO, "stroke-width": 4 }), s("circle", { cx: X[i], cy: 300, r: 11, fill: "#F2B705", stroke: NERO, "stroke-width": 3 }),
          figura(f, X[i] - 82, 70, 164, 150), testo(X[i], 252, n, 18)));
      const mappa = s("g", {}, figura(picto(24161), 170, 30, 460, 340), testo(400, 425, "DOVE È SUCCESSO?", 32));
      const a1 = s("g", {}, carta(70, 50, 310, 350, picto(32095), ["L'ARCHEOLOGO", "scava e trova gli oggetti"], 25), carta(420, 50, 310, 350, picto(34254), ["IL PALEONTOLOGO", "studia i fossili"], 25));
      const strati = ["#B7793F", "#D9A66B", "#8C6A48", "#C9B08A"].map((c, i) => s("path", { d: `M110 ${130 + i * 45} q60 -22 115 0 t115 0 v45 q-60 -22 -115 0 t-115 0 Z`, fill: c, stroke: "#5B4530", "stroke-width": 2 }));
      const a2 = s("g", {}, carta(70, 50, 310, 350, null, ["IL GEOLOGO", "studia le rocce"], 25), strati, carta(420, 50, 310, 350, "foto/ominide.jpg", ["L'ANTROPOLOGO", "studia l'essere umano"], 25));
      const fine = s("g", {}, figura(picto(9191), 40, 70, 250, 310), s("rect", { x: 320, y: 80, width: 430, height: 280, rx: 26, fill: "#fff", stroke: NERO, "stroke-width": 4 }),
        testo(535, 145, "FONTI", 30, BLU), testo(535, 200, "+ LINEA DEL TEMPO", 30, BLU), testo(535, 255, "+ CARTE", 30, BLU), testo(535, 325, "= LA STORIA", 38, VERDE));
      const mostra = scena(svg, [[uno, [0]], [dove, [1]], [linea, [2]], ...fatti.map(f => [f, []]), [mappa, [3]], [a1, [4]], [a2, [5]], [fine, [6]]]);
      const r = regista();
      return {
        vai(k) { r.pulisci(); mostra(k); if (k === 2) fatti.forEach((f, i) => r.dopo(500 + i * 900, () => vedi(f, true))); },
        ferma() { r.pulisci(); }
      };
    }
  };

  /* ---------- come nasce un fossile ---------- */
  const FOSSILI = {
    passi: [
      "Tantissimo tempo fa, nel mare, viveva un trilobite. Aveva un guscio duro.",
      "Il trilobite muore e resta sul fondo del mare.",
      "Le parti morbide spariscono. Resta la parte dura: il guscio.",
      "Fango e sabbia lo coprono: sono i sedimenti. Si posano uno sull'altro e formano tanti strati.",
      "Passano milioni di anni. I sedimenti diventano roccia. I minerali portati dall'acqua prendono il posto del guscio: il guscio diventa pietra.",
      "Il mare si ritira e la terra si solleva. La pioggia e il vento consumano la roccia: il fossile torna in superficie.",
      "Il paleontologo lo trova, lo pulisce e lo studia. Ecco un fossile vero di trilobite!"
    ],
    crea(svg) {
      svg.append(s("rect", { width: 800, height: 450, fill: "#D8ECF5" }));
      const mare = s("g", {}, s("rect", { width: 800, height: 450, fill: "#4F9BC9" }), s("path", { d: "M0 40 q50 -20 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V0 H0 Z", fill: "#D8ECF5" }));
      mare.style.transition = "opacity 2s";
      svg.append(mare, s("rect", { y: 370, width: 800, height: 80, fill: "#8C6A48" }), s("path", { d: "M0 372 q100 -12 200 0 t200 0 t200 0 t200 0", fill: "none", stroke: "#6E5236", "stroke-width": 6 }));
      const strati = ["#C9A878", "#B08A5A", "#D6BE93", "#A67B4C"].map((c, i) => {
        const g = s("rect", { x: 0, y: 306 - i * 50, width: 800, height: 64 + (i ? -10 : 0), fill: c });
        g.style.cssText = "transition:transform 1.6s ease-in, opacity .8s";
        svg.append(g);
        return g;
      });
      const collina = s("g", {}, s("path", { d: "M0 450 L0 330 Q140 250 260 300 L330 385 L480 385 L540 300 Q670 250 800 330 L800 450 Z", fill: "#B08A5A", stroke: "#6E5236", "stroke-width": 5 }),
        s("path", { d: "M0 385 Q140 305 285 350 M515 350 Q670 305 800 385", fill: "none", stroke: "#8C6A48", "stroke-width": 8 }));
      const pioggia = s("g", {}, Array.from({ length: 14 }, (_, i) => s("line", { x1: 40 + i * 55, x2: 30 + i * 55, y1: 90, y2: 120, stroke: BLU, "stroke-width": 4, "stroke-linecap": "round", class: "sp-cade", style: `animation-delay:${((i * .17) % 1.1).toFixed(2)}s` })),
        [[130, 80], [400, 60], [670, 85]].map(([x, y]) => s("ellipse", { cx: x, cy: y, rx: 95, ry: 28, fill: "#8FA3B5" })));
      // il trilobite visto dall'alto: capo con gli occhi, torace a segmenti, coda
      const corpo = s("g", {}, s("ellipse", { rx: 78, ry: 42, fill: "#6B7F4A", stroke: "#39482A", "stroke-width": 4 }),
        s("path", { d: "M-78 0 Q-78 -42 -30 -38 L-30 38 Q-78 42 -78 0 Z", fill: "#82985A", stroke: "#39482A", "stroke-width": 4 }),
        [-14, 2, 18, 34, 50].map(x => s("line", { x1: x, x2: x, y1: -40 + Math.abs(x) * .26, y2: 40 - Math.abs(x) * .26, stroke: "#39482A", "stroke-width": 3 })),
        s("path", { d: "M-30 -14 L72 -8 M-30 14 L72 8", stroke: "#39482A", "stroke-width": 3 }), s("circle", { cx: -52, cy: -16, r: 6, fill: NERO }), s("circle", { cx: -52, cy: 16, r: 6, fill: NERO }));
      const molli = s("g", {}, s("path", { d: "M-76 -8 q-30 -26 -52 -20 M-76 8 q-30 26 -52 20", fill: "none", stroke: "#C9733A", "stroke-width": 5, "stroke-linecap": "round" }),
        [-30, -8, 14, 36].map(x => s("path", { d: `M${x} -38 l-8 -20 M${x} 38 l-8 20`, stroke: "#C9733A", "stroke-width": 5, "stroke-linecap": "round" })));
      molli.style.transition = "opacity 2.5s";
      corpo.style.transition = "filter 2s";
      const tri = s("g", {}, molli, corpo);
      const nomi = [["IL GUSCIO È LA PARTE DURA", 2], ["I SEDIMENTI", 3], ["MILIONI DI ANNI", 4], ["IL FOSSILE TORNA IN SUPERFICIE", 5]].map(([t, k]) => [s("g", {}, etichetta(400, 40, t, 28)), [k]]);
      const vero = s("g", {}, s("rect", { width: 800, height: 450, fill: "#FFF8EC" }), figura("foto/trilobite.jpg", 60, 30, 330, 370), figura(picto(34254), 440, 60, 300, 290),
        testo(225, 432, "FOSSILE VERO", 24), testo(590, 400, "IL PALEONTOLOGO", 26));
      const mostra = scena(svg, [[collina, [5]], [pioggia, [5]], [tri, [0, 1, 2, 3, 4, 5]], ...nomi, [vero, [6]]]);
      const r = regista();
      return {
        vai(k, prima) {
          r.pulisci();
          mostra(k);
          // tornando indietro non si deve vedere il trilobite che «risale»
          tri.style.transition = prima >= 0 && prima < k ? "transform 2.6s ease-in, opacity .8s" : "none";
          tri.style.transform = k === 0 ? "translate(400px,190px)" : k <= 4 ? "translate(400px,335px)" : "translate(405px,360px)";
          if (k === 3 || k === 4) tri.style.opacity = .8;
          mare.style.opacity = k <= 4 ? 1 : 0;
          molli.style.opacity = k >= 2 ? 0 : 1;
          corpo.style.filter = k >= 4 ? "grayscale(1) brightness(1.25)" : "none";
          const posati = () => strati.forEach(g => { g.style.transform = "none"; g.style.opacity = 1; });
          strati.forEach(g => { g.style.transform = "translateY(-320px)"; g.style.opacity = 0; });
          if (k === 4) posati();
          if (k === 3) strati.forEach((g, i) => r.dopo(400 + i * 1100, () => { g.style.transform = "none"; g.style.opacity = 1; }));
        },
        ferma() { r.pulisci(); }
      };
    }
  };

  /* ---------- il mito ---------- */
  const MITO = {
    passi: [
      "Il mito è un racconto antichissimo. Prima di essere scritto, si raccontava a voce.",
      "Gli uomini antichi si facevano grandi domande. Perché c'è l'inverno? Da dove viene il fulmine? Com'è nato il mondo?",
      "Non avevano ancora la scienza per rispondere. Allora inventavano un racconto di fantasia, che spiegava l'origine delle cose.",
      "Nei miti ci sono dèi, eroi e mostri, con poteri straordinari.",
      "Ecco un mito greco. Persefone deve stare una parte dell'anno sotto terra, con Ade. Sua mamma Demetra, la dea del grano, è triste: ecco l'inverno.",
      "Poi Persefone torna dalla mamma. Demetra è felice, i campi fioriscono: ecco la primavera.",
      "Il mito non è una favola. Nella favola gli animali parlano e c'è una morale. Il mito spiega l'origine di una cosa."
    ],
    crea(svg) {
      fondo(svg, "#FFF8EC");
      const uno = s("g", {}, figura(picto(23718), 70, 90, 270, 290), s("path", { d: "M410 110 h280 a30 30 0 0 1 30 30 v110 a30 30 0 0 1 -30 30 h-220 l-70 40 l20 -60 a30 30 0 0 1 -40 -30 v-90 a30 30 0 0 1 30 -30 Z", fill: "#fff", stroke: NERO, "stroke-width": 4 }), testo(550, 185, "Tanto, tanto", 32), testo(550, 230, "tempo fa…", 32));
      const due = s("g", {}, carta(40, 60, 220, 320, picto(5493), ["PERCHÉ C'È", "L'INVERNO?"], 22), carta(290, 60, 220, 320, picto(34545), ["DA DOVE VIENE", "IL FULMINE?"], 22), carta(540, 60, 220, 320, picto(30015), ["COM'È NATO", "IL MONDO?"], 22));
      const tre = s("g", {}, testo(180, 150, "UNA DOMANDA", 30, BLU), testo(180, 250, "?", 100, ROSSO), s("path", { d: "M320 210 h150 M450 190 l24 20 l-24 20", fill: "none", stroke: NERO, "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round" }),
        testo(630, 190, "UN RACCONTO", 30, VERDE), testo(630, 235, "DI FANTASIA", 30, VERDE), testo(400, 370, "Il mito spiega l'ORIGINE di una cosa", 32));
      const quattro = s("g", {}, carta(50, 50, 340, 360, "foto/polifemo.jpg", ["POLIFEMO", "un mostro con un occhio solo"], 24), carta(410, 50, 340, 360, "foto/leighton-persefone.jpg", ["PERSEFONE E DEMETRA", "figlia e mamma"], 24));
      // l'albero: spoglio quando Demetra è triste, fiorito quando è felice
      const ramo = s("g", {}, s("path", { d: "M400 400 V230 M400 320 L310 220 M400 290 L500 190 M400 250 L370 140 M340 254 L280 250 M460 232 L530 250", stroke: "#6B4A33", "stroke-width": 16, fill: "none", "stroke-linecap": "round" }));
      const inverno = s("g", {}, s("rect", { width: 800, height: 450, fill: "#C9D6E2" }), s("rect", { y: 395, width: 800, height: 55, fill: "#fff" }));
      const q = dado(3);
      const neve = s("g", {}, Array.from({ length: 34 }, () => s("circle", { cx: (q() * 800).toFixed(0), cy: (q() * 300).toFixed(0), r: 5, fill: "#fff", class: "sp-cade", style: `animation-duration:${(2 + q() * 2).toFixed(1)}s;animation-delay:-${(q() * 3).toFixed(1)}s` })), etichetta(160, 80, "DEMETRA È TRISTE", 26), etichetta(650, 80, "INVERNO", 32));
      const primavera = s("g", {}, s("rect", { width: 800, height: 450, fill: "#CFEBF7" }), s("rect", { y: 395, width: 800, height: 55, fill: "#8DBF6A" }));
      const fiori = s("g", { class: "sp-va" }, [[310, 215], [280, 245], [370, 140], [400, 200], [500, 190], [530, 250], [455, 235], [345, 270], [420, 150], [330, 180], [470, 165]].map(([x, y], i) =>
        s("circle", { cx: x, cy: y, r: 32, fill: i % 2 ? "#F7B6D2" : "#A7D48B", opacity: .92, class: "sp-pulsa", style: `animation-delay:-${(i * .2).toFixed(1)}s` })),
        [60, 150, 240, 620, 700, 760].map((x, i) => s("g", {}, s("line", { x1: x, x2: x, y1: 425, y2: 385, stroke: "#2E7D5B", "stroke-width": 5 }), s("circle", { cx: x, cy: 380, r: 13, fill: ["#E0332B", "#F2B705", "#7B4FC9"][i % 3] }))), etichetta(160, 80, "DEMETRA È FELICE", 26), etichetta(650, 80, "PRIMAVERA", 32));
      const sei = s("g", {}, carta(50, 50, 340, 360, "foto/rackham-volpe-uva.jpg", ["FAVOLA", "animali che parlano, morale"], 26), carta(410, 50, 340, 360, "foto/leighton-persefone.jpg", ["MITO", "spiega l'origine di una cosa"], 26));
      return { vai: scena(svg, [[uno, [0]], [due, [1]], [tre, [2]], [quattro, [3]], [inverno, [4]], [primavera, [5]], [ramo, [4, 5]], [neve, [4]], [fiori, [5]], [sei, [6]]]), ferma() {} };
    }
  };

  /* ---------- i tempi del verbo ---------- */
  const TEMPI = {
    passi: [
      "Il verbo dice che cosa faccio. E dice anche QUANDO: prima, adesso o dopo.",
      "OGGI, adesso: io mangio la mela. La sto mangiando. È il PRESENTE.",
      "IERI, prima: io ho mangiato la mela. La mela non c'è più. È il PASSATO.",
      "DOMANI, dopo: io mangerò la mela. La mela è ancora intera. È il FUTURO.",
      "Per capire il tempo, cerca le parole spia: ieri, oggi, domani."
    ],
    crea(svg) {
      fondo(svg, "#F1F6FB");
      svg.append(s("path", { d: "M40 350 H750 M735 335 L756 350 L735 365", fill: "none", stroke: NERO, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }));
      const gambo = x => s("path", { d: `M${x} 152 q2 -20 12 -30`, stroke: "#6B4A33", "stroke-width": 6, fill: "none", "stroke-linecap": "round" });
      const mela = (x, morsi) => morsi === 2
        ? s("g", {}, s("path", { d: `M${x - 24} 150 Q${x} 165 ${x + 24} 150 Q${x + 4} 190 ${x + 24} 232 Q${x} 220 ${x - 24} 232 Q${x - 4} 190 ${x - 24} 150 Z`, fill: "#F4E3B2", stroke: "#8A6D33", "stroke-width": 4 }), gambo(x))
        : s("g", {}, s("path", { d: `M${x} 150 C${x - 80} 115 ${x - 70} 240 ${x} 235 C${x + 70} 240 ${x + 80} 115 ${x} 150 Z`, fill: "#E0332B", stroke: "#8E1B16", "stroke-width": 4 }), gambo(x),
          morsi ? [[60, 160, 20], [64, 190, 22], [50, 215, 18]].map(([dx, y, rr]) => s("circle", { cx: x + dx, cy: y, r: rr, fill: "#F1F6FB" })) : null);
      const dati = [[150, "IERI", "IO HO MANGIATO", "PASSATO", 2], [400, "OGGI", "IO MANGIO", "PRESENTE", 1], [640, "DOMANI", "IO MANGERÒ", "FUTURO", 0]];
      const g = dati.map(([x, quando, frase, tempo, m]) => s("g", {}, mela(x, m), testo(x, 85, tempo, 30, BLU), s("circle", { cx: x, cy: 350, r: 13, fill: "#F2B705", stroke: NERO, "stroke-width": 3 }), testo(x, 402, quando, 30), testo(x, 298, frase, 25, ROSSO)));
      const spia = s("g", {}, dati.map(([x]) => s("rect", { x: x - 85, y: 369, width: 170, height: 48, rx: 14, fill: "none", stroke: ROSSO, "stroke-width": 5 })));
      const mostra = scena(svg, [[g[0], [0, 2, 3, 4]], [g[1], [0, 1, 2, 3, 4]], [g[2], [0, 3, 4]], [spia, [4]]]);
      return { vai(k) { mostra(k); if (k >= 1 && k <= 3) g.forEach((n, i) => { if (n.style.opacity !== "0" && [1, 0, 2][k - 1] !== i) n.style.opacity = .3; }); }, ferma() {} };
    }
  };

  /* ---------- la lettera H ---------- */
  const ACCA = {
    passi: [
      "La lettera H davanti alla vocale non si sente. O e HO si leggono allo stesso modo, ma vogliono dire cose diverse!",
      "HO vuol dire che una cosa è mia, o come mi sento: io HO un cane, io HO fame. Senza H, la O serve per scegliere: vuoi la mela O la pera?",
      "HAI: tu HAI un libro. Senza H: vado AI giardini.",
      "HA: Sara HA sete. Senza H: vado A casa.",
      "HANNO: i bambini HANNO una palla. Senza H, ANNO vuol dire dodici mesi.",
      "Ecco il trucco: prova a dire la frase con «avevo». Io ho fame, io AVEVO fame. Va bene? Allora ci vuole l'H!"
    ],
    crea(svg) {
      fondo(svg, "#FBF6EF");
      const coppia = (con, frasi, senza, frase2) => s("g", {},
        s("rect", { x: 40, y: 50, width: 350, height: 350, rx: 24, fill: "#FDECEC", stroke: ROSSO, "stroke-width": 5 }), testo(215, 170, con, con.length > 3 ? 72 : 84, ROSSO), frasi.map((f, i) => testo(215, 260 + i * 50, f, 28)),
        s("rect", { x: 410, y: 50, width: 350, height: 350, rx: 24, fill: "#EAF3FB", stroke: BLU, "stroke-width": 5 }), testo(585, 170, senza, senza.length > 3 ? 72 : 84, BLU), frase2.map((f, i) => testo(585, 260 + i * 50, f, 28)));
      const zero = s("g", {}, testo(210, 250, "O", 150, BLU), testo(360, 235, "=", 80), testo(580, 250, "HO", 150, ROSSO), testo(400, 370, "Si leggono uguali", 36));
      const g = [coppia("HO", ["Io ho un cane.", "Io ho fame."], "O", ["Vuoi la mela", "o la pera?"]), coppia("HAI", ["Tu hai un libro."], "AI", ["Vado ai giardini."]), coppia("HA", ["Sara ha sete."], "A", ["Vado a casa."]), coppia("HANNO", ["I bambini hanno", "una palla."], "ANNO", ["Un anno ha", "dodici mesi."])];
      const trucco = s("g", {}, testo(400, 70, "IL TRUCCO", 38, VERDE), testo(400, 150, "Io ho fame.  →  Io AVEVO fame.", 34), testo(400, 203, "✔ Va bene: ci vuole l'H", 30, VERDE),
        testo(400, 300, "Mela o pera?  →  Mela AVEVO pera?", 34), testo(400, 353, "✘ Non va bene: niente H", 30, ROSSO));
      return { vai: scena(svg, [[zero, [0]], ...g.map((n, i) => [n, [i + 1]]), [trucco, [5]]]), ferma() {} };
    }
  };

  /* ---------- le doppie ---------- */
  const DOPPIE = {
    passi: [
      "Alcune parole hanno una doppia, cioè due consonanti uguali vicine. La doppia si sente: il suono dura di più.",
      "PALA: la L è una sola e il suono è corto. PALLA: le L sono due e il suono è più lungo.",
      "Basta una lettera e cambia tutto! CASA è dove abito. CASSA è dove pago al supermercato.",
      "SETE è quando voglio bere. SETTE è il numero 7.",
      "Il trucco: di' la parola piano, battendo le mani a ogni sillaba. PAL-LA: una L va con la prima sillaba, l'altra con la seconda."
    ],
    crea(svg) {
      fondo(svg, "#F3F8F2");
      const lettera = (x, y, t, forte) => s("g", {}, s("rect", { x: x - 32, y: y - 52, width: 64, height: 72, rx: 12, fill: forte ? "#FFD23F" : "#fff", stroke: NERO, "stroke-width": 3 }), testo(x, y, t, 46));
      const parola = (cx, y, p, f) => s("g", {}, Array.from(p).map((ch, i) => lettera(cx + (i - (p.length - 1) / 2) * 70, y, ch, f.includes(i))));
      const coppia = (id1, p1, f1, id2, p2, f2) => s("g", {}, figura(picto(id1), 90, 50, 220, 220), figura(picto(id2), 490, 50, 220, 220), parola(200, 360, p1, f1), parola(600, 360, p2, f2));
      const zero = s("g", {}, testo(400, 110, "DOPPIA", 44, VERDE), parola(400, 240, "GATTO", [2, 3]), testo(400, 340, "due consonanti uguali vicine", 32));
      const fine = s("g", {}, parola(230, 220, "PAL", [2]), parola(570, 220, "LA", [0]), testo(230, 330, "👏", 64), testo(570, 330, "👏", 64), testo(410, 225, "-", 60));
      return { vai: scena(svg, [[zero, [0]], [coppia(2867, "PALA", [2], 3241, "PALLA", [2, 3]), [1]], [coppia(6964, "CASA", [2], 2677, "CASSA", [2, 3]), [2]], [coppia(4963, "SETE", [2], 2633, "SETTE", [2, 3]), [3]], [fine, [4]]]), ferma() {} };
    }
  };

  /* ---------- confrontare due numeri ---------- */
  const CONFRONTO = {
    passi: [
      "Qual è il numero più grande, 398 o 401? Per confrontare due numeri c'è un ordine preciso.",
      "Prima conto le cifre: qui sono tre e tre. Se un numero ha più cifre, è lui il più grande.",
      "Poi guardo le centinaia: 3 e 4. Il 4 vale di più. Ho già finito: 401 è più grande!",
      "Si scrive 398 < 401. Il segno è come una bocca: si apre sempre verso il numero più grande.",
      "E con 560 e 506? Le centinaia sono uguali. Allora guardo le decine: 6 e 0. 560 è più grande.",
      "Se anche le decine sono uguali, guardo le unità. Se sono tutte uguali, i numeri sono uguali e scrivo =."
    ],
    crea(svg) {
      fondo(svg, "#FBF8F1");
      const COL = [VERDE, ROSSO, BLU];
      const numero = (cx, n, forti) => s("g", {}, Array.from(String(n)).map((ch, i) => s("g", {}, s("rect", { x: cx + (i - 1) * 84 - 38, y: 140, width: 76, height: 96, rx: 12, fill: forti.includes(i) ? "#FFD23F" : "#fff", stroke: NERO, "stroke-width": 3 }), testo(cx + (i - 1) * 84, 210, ch, 62, COL[i]))));
      svg.append(s("g", {}, [180, 620].map(c => ["h", "da", "u"].map((u, i) => testo(c + (i - 1) * 84, 118, u, 26, COL[i])))));
      const due = (a, b, forti) => s("g", {}, numero(180, a, forti), numero(620, b, forti));
      const bocca = verso => s("path", { d: verso === "<" ? "M436 148 L364 188 L436 228" : "M364 148 L436 188 L364 228", fill: "none", stroke: ROSSO, "stroke-width": 14, "stroke-linecap": "round", "stroke-linejoin": "round" });
      const riga = (...t) => s("g", {}, t.map((x, i) => testo(400, 325 + i * 55, x, i ? 36 : 32)));
      return { vai: scena(svg, [[due(398, 401, []), [0, 1, 3]], [due(398, 401, [0]), [2]], [due(560, 506, [1]), [4]], [due(738, 735, [2]), [5]], [s("g", {}, testo(180, 310, "3 cifre", 34), testo(620, 310, "3 cifre", 34)), [1]],
        [s("g", {}, testo(400, 220, "?", 90, ROSSO)), [0]], [riga("3 centinaia  <  4 centinaia"), [2]], [bocca("<"), [3]], [riga("398 è minore di 401"), [3]], [bocca(">"), [4, 5]],
        [riga("centinaia uguali: guardo le decine", "560 è maggiore di 506"), [4]], [riga("centinaia e decine uguali: guardo le unità", "738 è maggiore di 735"), [5]]]), ferma() {} };
    }
  };

  /* ---------- risolvere un problema ---------- */
  const PROBLEMA = {
    passi: [
      "Per risolvere un problema ci sono dei passi da fare. Il primo: leggo bene tutto il testo, anche due volte.",
      "Cerco i DATI, cioè i numeri che servono, e li segno: 24 mele nel cesto, 18 mele aggiunte.",
      "Cerco la DOMANDA: che cosa devo scoprire? Quante mele ci sono adesso.",
      "Scelgo l'OPERAZIONE. Penso a che cosa succede: le mele aumentano. Quindi faccio un'addizione: 24 + 18 = 42.",
      "Scrivo la RISPOSTA con una frase: adesso ci sono 42 mele. E controllo: 42 è più di 24, va bene!"
    ],
    crea(svg) {
      fondo(svg, "#EEF6F1");
      svg.append(s("rect", { x: 40, y: 25, width: 720, height: 160, rx: 20, fill: "#fff", stroke: NERO, "stroke-width": 3 }));
      const dati = s("g", {}, s("rect", { x: 448, y: 44, width: 58, height: 40, rx: 8, fill: "#FFD23F" }), s("rect", { x: 528, y: 91, width: 58, height: 40, rx: 8, fill: "#FFD23F" }));
      const dom = s("g", {}, s("rect", { x: 170, y: 138, width: 460, height: 40, rx: 8, fill: "#BFE3F5" }));
      const m1 = scena(svg, [[dati, [1, 2, 3, 4]], [dom, [2, 3, 4]]]);
      const t = (x, y, v, anc) => testo(x, y, v, 28, NERO, { "text-anchor": anc });
      svg.append(t(440, 74, "Nel cesto ci sono", "end"), t(477, 74, "24", "middle"), t(515, 74, "mele.", "start"),
        t(520, 121, "La nonna ne mette altre", "end"), t(557, 121, "18", "middle"), t(590, 121, ".", "start"), t(400, 168, "Quante mele ci sono adesso?", "middle"));
      const blocco = (titolo, ...righe) => s("g", {}, testo(400, 245, titolo, 34, BLU), righe.map(([v, m, c], i) => testo(400, 315 + i * 62, v, m, c)));
      const m2 = scena(svg, [[blocco("LEGGO", ["1 volta… 2 volte", 34]), [0]], [blocco("DATI", ["24 = mele nel cesto", 32], ["18 = mele aggiunte", 32]), [1]], [blocco("DOMANDA", ["Quante mele ci sono adesso?", 34]), [2]],
        [blocco("OPERAZIONE", ["le mele aumentano: +", 32], ["24 + 18 = 42", 52, ROSSO]), [3]], [blocco("RISPOSTA", ["Adesso ci sono 42 mele.", 38, VERDE], ["✔ 42 è più di 24", 30]), [4]]]);
      return { vai(k) { m1(k); m2(k); }, ferma() {} };
    }
  };

  return { scienziato: SCIENZIATO, "metodo-scientifico": METODO, miscugli: MISCUGLI, storico: STORICO, fossili: FOSSILI, mito: MITO, "tempi-verbo": TEMPI, acca: ACCA, doppie: DOPPIE,
    "confronto-numeri": CONFRONTO, "risolvere-problemi": PROBLEMA };
}
