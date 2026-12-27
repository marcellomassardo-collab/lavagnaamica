// Viaggio nell'universo: lettura ad alta voce (frase per frase), tutto maiuscolo, quiz. Niente dati salvati fuori dal dispositivo.
(function () {
  "use strict";

  // Tutto maiuscolo
  const bm = document.getElementById("maiu");
  const metti = (on) => { document.body.classList.toggle("maiuscolo", on); bm.setAttribute("aria-pressed", on ? "true" : "false"); };
  metti(localStorage.getItem("universo-maiu") === "1");
  bm.addEventListener("click", () => { const on = !document.body.classList.contains("maiuscolo"); metti(on); localStorage.setItem("universo-maiu", on ? "1" : "0"); });

  // Lettura: ogni frase diventa uno span; la voce legge una frase alla volta e la evidenzia
  const voce = "speechSynthesis" in window;
  const sceltaVoce = () => {
    const v = speechSynthesis.getVoices().filter((x) => x.lang && x.lang.toLowerCase().startsWith("it"));
    return v.find((x) => /google|natural|online/i.test(x.name)) || v[0] || null;
  };
  document.querySelectorAll(".testo p").forEach((p) => {
    const frasi = p.textContent.split(/(?<=[.!?»])\s+/).map((f, i, a) => (i < a.length - 1 ? f + " " : f));
    p.textContent = "";
    frasi.forEach((f) => { const s = document.createElement("span"); s.className = "fr"; s.textContent = f; p.appendChild(s); });
  });
  let attivo = null;
  const ferma = () => {
    if (voce) speechSynthesis.cancel();
    document.querySelectorAll(".fr.ora").forEach((x) => x.classList.remove("ora"));
    if (attivo) { attivo.classList.remove("attivo"); attivo.textContent = "🔊 Ascolta"; }
    attivo = null;
  };
  document.querySelectorAll(".ascolta").forEach((b) => {
    if (!voce) { b.hidden = true; return; }
    b.addEventListener("click", () => {
      if (attivo === b) { ferma(); return; }
      ferma();
      attivo = b; b.classList.add("attivo"); b.textContent = "⏹ Ferma";
      const frasi = [...b.closest(".tappa").querySelectorAll(".testo .fr")];
      let i = 0;
      const avanti = () => {
        if (attivo !== b) return;
        document.querySelectorAll(".fr.ora").forEach((x) => x.classList.remove("ora"));
        if (i >= frasi.length) { ferma(); return; }
        const f = frasi[i++];
        f.classList.add("ora");
        const u = new SpeechSynthesisUtterance(f.textContent);
        u.lang = "it-IT"; u.rate = 0.9;
        const v = sceltaVoce(); if (v) u.voice = v;
        u.onend = avanti; u.onerror = avanti;
        speechSynthesis.speak(u);
      };
      avanti();
    });
  });
  window.addEventListener("pagehide", ferma);

  // Quiz
  const Q = [
    ["Quanto ci mette la Terra a fare un giro su sé stessa?", "24 ore", ["un anno", "un mese"]],
    ["Perché la Luna brilla di notte?", "perché il Sole la illumina", ["perché fa luce da sola", "perché ci sono lampadine"]],
    ["Che cos'è il Sole?", "una stella", ["un pianeta", "una luna"]],
    ["Qual è il pianeta più grande del Sistema Solare?", "Giove", ["la Terra", "Marte"]],
    ["Come si chiama la nostra galassia?", "Via Lattea", ["Andromeda", "Sistema Solare"]],
    ["Che cos'è un anno luce?", "la strada che la luce fa in un anno", ["un anno molto luminoso", "il tempo di un giro intorno al Sole"]],
    ["Che cosa non riesce a scappare da un buco nero?", "niente, nemmeno la luce", ["solo i sassi", "solo gli astronauti"]],
    ["Il nostro Sole diventerà un buco nero?", "no, è troppo piccolo", ["sì, domani", "sì, fra un anno"]],
  ];
  const box = document.getElementById("domande"), punti = document.getElementById("punti");
  let fatte = 0, giuste = 0;
  const mescola = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  Q.forEach(([d, g, sb], n) => {
    const div = document.createElement("div"); div.className = "domanda";
    const p = document.createElement("p"); p.textContent = (n + 1) + ". " + d; div.appendChild(p);
    const sc = document.createElement("div"); sc.className = "scelte";
    let prima = true;
    mescola([g, ...sb]).forEach((r) => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = r;
      b.addEventListener("click", () => {
        if (r === g) {
          b.classList.add("giusta");
          sc.querySelectorAll("button").forEach((x) => (x.disabled = true));
          fatte++; if (prima) giuste++;
          if (fatte === Q.length) punti.textContent = "🚀 Finito! Giuste al primo colpo: " + giuste + " su " + Q.length + ".";
        } else { b.classList.add("sbagliata"); b.disabled = true; prima = false; }
      });
      sc.appendChild(b);
    });
    div.appendChild(sc); box.appendChild(div);
  });
})();
