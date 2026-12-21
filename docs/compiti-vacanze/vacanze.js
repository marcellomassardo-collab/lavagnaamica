// Compiti delle vacanze: una pagina per bambino (codice animale). Le risposte restano in questo dispositivo
// (localStorage); «Manda al maestro» prepara una mail o un messaggio con le risposte, lo manda chi usa il telefono.
(function () {
  "use strict";
  const C = window.COMPITI, TAPPE = window.TAPPE || [];
  const CHIAVE = "compiti-vacanze-" + C.codice;
  const stato = JSON.parse(localStorage.getItem(CHIAVE) || "{}");   // id -> {v: valori, esito: [true/false]}
  const salva = () => localStorage.setItem(CHIAVE, JSON.stringify(stato));
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = s => String(s).toLowerCase().replace(/[’`]/g, "'").replace(/[.!?;:,]+$/g, "").replace(/\s+/g, " ").trim()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  let modo = "maiu";
  // scrittura: italiano = minuscolo grande e MAIUSCOLO piccolo sotto; le altre materie già in maiuscolo
  const T = (s, m) => {
    m = m || modo;
    if (m === "solo_min") return `<span class="min">${esc(s)}</span>`;
    if (m === "solo_maiu") return `<span class="maiu">${esc(String(s).toUpperCase())}</span>`;
    // scrittura doppia riga per riga: ogni parola ha sotto il suo maiuscolo, così ogni riga si legge nei due modi
    if (m === "ita") return String(s).split(/\s+/).filter(Boolean).map(w => `<span class="doppia"><span class="min">${esc(w)}</span><span class="sotto">${esc(w.toUpperCase())}</span></span>`).join(" ");
    return `<span class="maiu">${esc(s)}</span>`;
  };
  const parla = testo => {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(testo).toLowerCase());
    u.lang = "it-IT"; u.rate = 0.9;
    const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith("it"));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  };
  const bottoneVoce = testo => { const b = el("button", "voce", "🔊 Ascolta"); b.onclick = () => parla(testo); return b; };

  const app = document.getElementById("app");
  const testa = el("header", "testa");
  testa.innerHTML = `<p class="sopra"><a href="../">Compiti delle vacanze</a></p>
    <h1>I compiti di ${esc(C.codice.charAt(0).toUpperCase() + C.codice.slice(1))}</h1>
    <p class="nota">Rispondi anche sul foglio! Qui puoi ascoltare la spiegazione e controllare le risposte.</p>`;
  const schede = el("nav", "schede");
  testa.appendChild(schede);
  app.appendChild(testa);
  const corpo = el("div", "corpo");
  app.appendChild(corpo);
  const risultato = el("p", "risultato");

  function riquadroEsercizio(id, n, consegna, costruisci, controlla, raccogli) {
    const box = el("section", "esercizio");
    const h = el("h3", "", `<span class="num">${n}</span> ${T(consegna)}`);
    box.appendChild(h);
    const dentro = el("div", "dentro");
    box.appendChild(dentro);
    const api = costruisci(dentro, (stato[id] || {}).v);
    if (controlla) {
      const piede = el("div", "piede");
      const b = el("button", "controlla", "Controlla");
      const msg = el("span", "msg");
      b.onclick = () => {
        const esito = controlla(api);
        stato[id] = { v: raccogli(api), esito };
        salva();
        const giuste = esito.filter(Boolean).length;
        msg.textContent = giuste === esito.length ? "Bravo! Tutto giusto ⭐" : `Giuste ${giuste} su ${esito.length}: riprova quelle rosse`;
        aggiorna();
      };
      piede.append(b, msg);
      box.appendChild(piede);
    } else {
      dentro.addEventListener("input", () => { stato[id] = { v: raccogli(api), esito: [] }; salva(); });
    }
    return box;
  }
  const segna = (nodo, ok) => { nodo.classList.toggle("giusto", ok); nodo.classList.toggle("sbagliato", !ok); return ok; };

  // ------------------------------------------------------------------ i tipi di esercizio
  const TIPI = {
    scelta(b, d, v) {
      const sc = [];
      b.voci.forEach((q, i) => {
        const riga = el("div", "riga");
        riga.innerHTML = `<span class="dom">${T(q.d)}</span>`;
        const g = el("span", "opz");
        q.o.forEach((o, k) => {
          const bt = el("button", "opzione", T(o));
          bt.onclick = () => { sc[i] = k; [...g.children].forEach((c, j) => c.classList.toggle("scelta", j === k)); };
          g.appendChild(bt);
        });
        if (v && v[i] != null) { sc[i] = v[i]; g.children[v[i]].classList.add("scelta"); }
        riga.appendChild(g); d.appendChild(riga);
      });
      return { sc, righe: [...d.children] };
    },
    vf(b, d, v) {
      const sc = [];
      b.voci.forEach((q, i) => {
        const riga = el("div", "riga");
        riga.innerHTML = `<span class="dom">${T(q.d, b.modo || undefined)}</span>`;
        const g = el("span", "opz");
        ["V", "F"].forEach((o, k) => {
          const bt = el("button", "opzione vf", o);
          bt.onclick = () => { sc[i] = k === 0; [...g.children].forEach((c, j) => c.classList.toggle("scelta", j === k)); };
          g.appendChild(bt);
        });
        if (v && v[i] != null) { sc[i] = v[i]; g.children[v[i] ? 0 : 1].classList.add("scelta"); }
        riga.appendChild(g); d.appendChild(riga);
      });
      return { sc, righe: [...d.children] };
    },
    completa(b, d, v) {
      if (b.banco.length) d.appendChild(el("div", "banco", b.banco.map(p => T(p)).join(" ")));
      const ins = [];
      b.voci.forEach((q, i) => {
        const riga = el("div", "riga");
        if (q.p) riga.insertAdjacentHTML("beforeend", `<span>${T(q.p, b.modo === "solo_maiu" ? "maiu" : undefined)}</span>`);
        const inp = el("input", "buco"); inp.autocomplete = "off"; inp.value = v ? v[i] || "" : "";
        riga.appendChild(inp);
        if (q.s) riga.insertAdjacentHTML("beforeend", `<span>${T(q.s)}</span>`);
        ins.push(inp); d.appendChild(riga);
      });
      return { ins };
    },
    ordina(b, d, v) {
      const ins = [];
      b.voci.forEach((q, i) => {
        const riga = el("div", "riga");
        const inp = el("input", "buco corto"); inp.inputMode = "numeric"; inp.value = v ? v[i] || "" : "";
        riga.appendChild(inp);
        riga.insertAdjacentHTML("beforeend", `<span>${T(q.f)}</span>`);
        ins.push(inp); d.appendChild(riga);
      });
      return { ins };
    },
    collega(b, d, v) {
      const sel = [];
      b.sx.forEach((s, i) => {
        const riga = el("div", "riga");
        riga.innerHTML = `<span class="dom">${b.modo === "solo_lettere" ? `<span class="lettera">${esc(s)}</span>` : T(s)}</span>`;
        const se = el("select", "sel");
        se.innerHTML = `<option value="">scegli…</option>` + b.dx.map((x, k) => `<option value="${k}">${esc(b.modo === "solo_lettere" || modo === "ita" ? x : x)}</option>`).join("");
        if (v && v[i] !== "" && v[i] != null) se.value = v[i];
        riga.appendChild(se); sel.push(se); d.appendChild(riga);
      });
      return { sel };
    },
    colonna(b, d, v) {
      const ins = [];
      const g = el("div", "conti");
      b.conti.forEach((q, i) => {
        const w = Math.max(String(q.a).length, String(q.b).length, String(q.r).length);
        const box = el("div", "conto");
        box.innerHTML = `<div class="n">${String(q.a).padStart(w, " ").replace(/ /g, "&nbsp;")}</div>
          <div class="n"><span class="segno">${q.s}</span>${String(q.b).padStart(w, " ").replace(/ /g, "&nbsp;")}</div>`;
        const inp = el("input", "buco conto-r"); inp.inputMode = "numeric"; inp.value = v ? v[i] || "" : "";
        box.appendChild(inp); ins.push(inp); g.appendChild(box);
      });
      d.appendChild(g);
      return { ins };
    },
    riga(b, d, v) {
      const ins = [];
      const g = el("div", "conti");
      b.conti.forEach((q, i) => {
        const box = el("div", "conto-riga", `<span class="n">${q.a} ${q.s} ${q.b} =</span>`);
        const inp = el("input", "buco corto"); inp.inputMode = "numeric"; inp.value = v ? v[i] || "" : "";
        box.appendChild(inp); ins.push(inp); g.appendChild(box);
      });
      d.appendChild(g);
      return { ins };
    },
    oggetti(b, d, v) {
      const ins = [];
      b.voci.forEach((q, i) => {
        const riga = el("div", "riga");
        let fig = "";
        for (let k = 0; k < q.a; k++) fig += q.s === "−" && k >= q.a - q.b ? `<s class="tolto">${q.e}</s>` : q.e;
        if (q.s === "+") fig += ` <b>+</b> ` + q.e.repeat(q.b);
        riga.innerHTML = `<span class="figure">${fig}</span><span class="n">${q.a} ${q.s} ${q.b} =</span>`;
        const inp = el("input", "buco corto"); inp.inputMode = "numeric"; inp.value = v ? v[i] || "" : "";
        riga.appendChild(inp); ins.push(inp); d.appendChild(riga);
      });
      return { ins };
    },
    gruppi(b, d, v) {
      const ins = [];
      b.voci.forEach((q, i) => {
        const riga = el("div", "riga a-capo");
        riga.innerHTML = `<span class="figure">${Array(q.g).fill(`<span class="gruppo">${q.e.repeat(q.n)}</span>`).join(" ")}</span>`;
        const r2 = el("div", "riga");
        r2.innerHTML = `<span class="n">${Array(q.g).fill(q.n).join(" + ")} =</span>`;
        const a = el("input", "buco corto"); a.inputMode = "numeric";
        r2.appendChild(a);
        r2.insertAdjacentHTML("beforeend", `<span class="n">&nbsp;&nbsp;${q.g} × ${q.n} =</span>`);
        const m = el("input", "buco corto"); m.inputMode = "numeric";
        r2.appendChild(m);
        if (v) { a.value = v[2 * i] || ""; m.value = v[2 * i + 1] || ""; }
        ins.push(a, m); d.append(riga, r2);
      });
      return { ins };
    },
    scrivi(b, d, v) {
      const ins = [];
      b.voci.forEach((q, i) => {
        if (q.d) d.insertAdjacentHTML("beforeend", `<p class="dom">${T(q.d, b.modo === "solo_maiu" ? "maiu" : undefined)}</p>`);
        const inp = q.r ? el("input", "buco lungo") : el("textarea", "testo");
        if (!q.r) inp.rows = Math.max(2, q.righe);
        inp.value = v ? v[i] || "" : "";
        ins.push(inp); d.appendChild(inp);
      });
      return { ins };
    },
    problema(b, d, v) {
      const ins = [];
      b.sol.forEach((_, i) => {
        const riga = el("div", "riga", `<span>${T("Risposta" + (b.sol.length > 1 ? " " + (i + 1) : "") + ":")}</span>`);
        const inp = el("input", "buco"); inp.inputMode = "numeric"; inp.value = v ? v[i] || "" : "";
        riga.appendChild(inp); ins.push(inp); d.appendChild(riga);
      });
      d.insertAdjacentHTML("beforeend", `<p class="piccolo">${T("Scrivi solo il numero. Il calcolo fallo sul foglio.")}</p>`);
      return { ins };
    },
    griglia(b, d, v) {
      const t = el("table", "mappa");
      for (let y = b.nr - 1; y >= 0; y--) {
        const tr = el("tr");
        for (let x = 0; x < b.nc; x++) {
          const p = b.posti.find(p => p.x === x && p.y === y);
          tr.appendChild(el("td", "", p ? `<span class="e">${p.e}</span><span class="nome">${esc(p.n)}</span>` : ""));
        }
        t.appendChild(tr);
      }
      const wrap = el("div", "mappa-wrap");
      wrap.append(t, el("div", "rosa", "<b>N</b><span>O ✚ E</span><b>S</b>"));
      d.appendChild(wrap);
      const sel = [];
      b.domande.forEach((q, i) => {
        const riga = el("div", "riga a-capo", `<span class="dom">${T(q.t)}</span>`);
        const se = el("select", "sel");
        se.innerHTML = `<option value="">arrivi a…</option>` + b.nomi.map(n => `<option>${esc(modo === "ita" ? n : n.toUpperCase())}</option>`).join("");
        if (v && v[i]) se.value = v[i];
        riga.appendChild(se); sel.push(se); d.appendChild(riga);
      });
      return { sel };
    },
  };

  const CONTROLLI = {
    scelta: (b, a) => b.voci.map((q, i) => segna(a.righe[i], a.sc[i] === q.g)),
    vf: (b, a) => b.voci.map((q, i) => segna(a.righe[i], a.sc[i] === q.g)),
    completa: (b, a) => b.voci.map((q, i) => segna(a.ins[i], norm(a.ins[i].value) === norm(q.r))),
    ordina: (b, a) => b.voci.map((q, i) => segna(a.ins[i], Number(a.ins[i].value) === q.n)),
    collega: (b, a) => b.g.map((k, i) => segna(a.sel[i], a.sel[i].value === String(k))),
    colonna: (b, a) => b.conti.map((q, i) => segna(a.ins[i], Number(a.ins[i].value.replace(/\D/g, "")) === q.r && a.ins[i].value !== "")),
    riga: (b, a) => b.conti.map((q, i) => segna(a.ins[i], Number(a.ins[i].value) === q.r && a.ins[i].value !== "")),
    oggetti: (b, a) => b.voci.map((q, i) => segna(a.ins[i], Number(a.ins[i].value) === q.r && a.ins[i].value !== "")),
    gruppi: (b, a) => b.voci.flatMap((q, i) => [segna(a.ins[2 * i], Number(a.ins[2 * i].value) === q.g * q.n),
                                                 segna(a.ins[2 * i + 1], Number(a.ins[2 * i + 1].value) === q.g * q.n)]),
    scrivi: (b, a) => b.voci.map((q, i) => q.r ? segna(a.ins[i], norm(a.ins[i].value) === norm(q.r)) : true),
    problema: (b, a) => b.sol.map((s, i) => segna(a.ins[i], Number(a.ins[i].value.replace(/\D/g, "")) === s && a.ins[i].value !== "")),
    griglia: (b, a) => b.domande.map((q, i) => segna(a.sel[i], norm(a.sel[i].value) === norm(q.r))),
  };
  const RACCOGLI = {
    scelta: a => a.sc.slice(), vf: a => a.sc.slice(), collega: a => a.sel.map(s => s.value), griglia: a => a.sel.map(s => s.value),
  };
  const raccogli = (tipo, a) => (RACCOGLI[tipo] || (a => a.ins.map(i => i.value)))(a);

  // ------------------------------------------------------------------ le materie
  const tutti = [];   // {materia, n, id, blocco}
  function mostra(m) {
    modo = m.modo;
    corpo.innerHTML = "";
    corpo.className = "corpo " + (m.modo === "ita" ? "ita" : "maiu");
    [...schede.children].forEach(b => b.classList.toggle("attiva", b.dataset.id === m.id));
    corpo.appendChild(el("h2", "", T(m.titolo)));
    let n = 1;
    m.blocchi.forEach((b, k) => {
      const id = m.id + "-" + k;
      if (b.tipo === "ricorda") {
        const box = el("section", "ricorda", `<h3>RICORDA</h3>` + b.frasi.map(f => `<p>${T(f)}</p>`).join(""));
        box.insertBefore(bottoneVoce(b.frasi.join(". ")), box.children[1]);
        corpo.appendChild(box);
      } else if (b.tipo === "lettura") {
        const box = el("section", "lettura", `<h3>${T(b.titolo)} <span class="fig">${b.emoji}</span></h3>` + b.frasi.map(f => `<p>${T(f)}</p>`).join(""));
        box.insertBefore(bottoneVoce(b.titolo + ". " + b.frasi.join(" ")), box.children[1]);
        corpo.appendChild(box);
      } else if (b.tipo === "foto") {
        const box = el("section", "galleria", b.voci.map(v => `<figure><img src="${v.img}" alt="" loading="lazy"><figcaption>${T(v.did)}</figcaption></figure>`).join(""));
        corpo.appendChild(box);
      } else if (b.tipo === "tappe") {
        const box = el("section", "ricorda tappe", `<h3>${T("Dai dinosauri all'uomo")}</h3>`);
        box.appendChild(bottoneVoce(TAPPE.map(t => t.titolo + ". " + t.testo).join(" ")));
        TAPPE.forEach((t, i) => box.insertAdjacentHTML("beforeend",
          `<div class="tappa"><img src="${t.img}" alt=""><div><h4><span class="num">${i + 1}</span> ${esc(t.titolo)} <small>${esc(t.quando)}</small></h4><p>${esc(t.testo)}</p></div></div>`));
        corpo.appendChild(box);
        n++;
      } else {
        const tipo = b.tipo, num = n++;
        corpo.appendChild(riquadroEsercizio(id, num, b.consegna, (d, v) => TIPI[tipo](b, d, v),
          tipo === "scrivi" && !b.voci.some(q => q.r) ? null : a => CONTROLLI[tipo](b, a), a => raccogli(tipo, a)));
      }
    });
    const fine = el("section", "fine");
    const bm = el("button", "manda", "✉️ Manda al maestro");
    bm.onclick = mandaMail;
    const bw = el("button", "manda secondo", "💬 Manda con WhatsApp");
    bw.onclick = () => window.open("https://wa.me/?text=" + encodeURIComponent(riassunto()), "_blank");
    fine.append(risultato, bm, bw);
    fine.appendChild(el("p", "piccolo", "La mail parte dal telefono o dal computer di chi preme il pulsante: il sito non salva e non manda niente da solo."));
    corpo.appendChild(fine);
    aggiorna();
    window.scrollTo(0, 0);
  }
  C.materie.forEach(m => {
    const b = el("button", "scheda", m.nome); b.dataset.id = m.id;
    b.onclick = () => { location.hash = m.id; };
    schede.appendChild(b);
  });
  // tutti gli esercizi di tutte le materie, per il riassunto
  C.materie.forEach(m => { let n = 1; m.blocchi.forEach((b, k) => { if (!["ricorda", "lettura", "foto"].includes(b.tipo)) { if (b.tipo !== "tappe") tutti.push({ m: m.id, n, id: m.id + "-" + k, b }); n++; } }); });

  function aggiorna() {
    let g = 0, t = 0;
    Object.values(stato).forEach(s => { (s.esito || []).forEach(e => { t++; if (e) g++; }); });
    risultato.textContent = t ? `Risposte controllate: ${g} giuste su ${t}.` : "";
  }
  function riassunto() {
    let righe = [`Compiti delle vacanze di ${C.codice}`];
    C.materie.forEach(m => {
      righe.push("", m.nome.toUpperCase());
      tutti.filter(e => e.m === m.id).forEach(e => {
        const s = stato[e.id];
        if (!s) { righe.push(`${e.n}. (non fatto)`); return; }
        const es = s.esito || [];
        const giuste = es.filter(Boolean).length;
        const val = (s.v || []).map(x => x === true ? "V" : x === false ? "F" : (x === "" || x == null ? "-" : String(x).replace(/\s+/g, " "))).join(" | ");
        righe.push(`${e.n}. ${es.length ? giuste + "/" + es.length + " giuste" : "scritto"}: ${val}`.slice(0, 300));
      });
    });
    return righe.join("\n");
  }
  function mandaMail() {
    const a = ["massardo", "marcello"].join(".") + "@" + ["icsampierdarena", "edu", "it"].join(".");
    location.href = "mailto:" + a + "?subject=" + encodeURIComponent("Compiti delle vacanze di " + C.codice) +
      "&body=" + encodeURIComponent(riassunto());
  }
  function daHash() {
    const m = C.materie.find(m => m.id === location.hash.slice(1)) || C.materie[0];
    mostra(m);
  }
  window.addEventListener("hashchange", daHash);
  daHash();
})();
