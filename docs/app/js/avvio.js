// Le pagine dell'app e il passaggio dall'una all'altra (tutto dopo il # dell'indirizzo).

import { GIOCHI, TIPI, MOTIVI, MATERIE, ANIMAZIONI, giochiPer, consegnaDi, valida } from "./modello.js";
import { caricaEsempi, elencoMiei, trovaMio, salvaMio, eliminaMio, inLink, daLink, scaricaFile, apriFile } from "./dati.js";
import { impostazioni, applica, cambia, LIMITI, VELOCITA, TEMI } from "./impostazioni.js";
import { parla, zitto, voceDisponibile, soloVociVecchie, vociDelDispositivo, vociInglesiDelDispositivo, impostaLingua, quandoCambianoLeVoci } from "./voce.js";
import { suonoFesta } from "./suoni.js";
import { el, creaContesto, animaEntrate, pulsanteVoce, avviso, finestra } from "./ui.js";
import { vista, pagina, intestazione, quandoSiEsce } from "./pagine.js";
import { lineaDelTempo } from "./linea.js";
import { spiegazione } from "./animazioni.js";
import { vistaStrumenti } from "./strumenti.js";
import { registra, daRipassare, prossimo, azzera } from "./ripasso.js";
import { avviaSensore } from "./sensore.js";
import { stampa } from "./stampa.js";
import { catalogo, catalogoAttivo, insegnante } from "./catalogo.js";
import { vistaInsegnanti, vistaModerazione, schedaCatalogo, pubblica, copiaLink } from "./insegnanti.js";
import { editor, bozzaDa } from "./editor.js";
import * as abbina from "./giochi/abbina.js";
import * as memory from "./giochi/memory.js";
import * as scelta from "./giochi/scelta.js";
import * as raggruppa from "./giochi/raggruppa.js";
import * as sequenza from "./giochi/sequenza.js";
import * as completa from "./giochi/completa.js";
import * as matematica from "./giochi/matematica.js";
import * as lettura from "./giochi/lettura.js";
import * as brano from "./giochi/brano.js";
import * as vero from "./giochi/vero.js";
import * as palloncini from "./giochi/palloncini.js";
import * as talpa from "./giochi/talpa.js";
import * as scatole from "./giochi/scatole.js";
import * as girare from "./giochi/girare.js";
import * as labirinto from "./giochi/labirinto.js";
import * as quiz from "./giochi/quiz.js";
import * as ruota from "./giochi/ruota.js";
import * as ascolta from "./giochi/ascolta.js";

const MOTORI = { abbina, memory, scelta, raggruppa, sequenza, completa, matematica, lettura, brano, vero, palloncini, talpa, scatole, girare, labirinto, quiz, ruota, ascolta };

/* ---------- inizio ---------- */

function descrizione(es) {
  const quanti = { coppie: es.dati.coppie, gruppi: es.dati.gruppi, domande: es.dati.domande, sequenza: es.dati.passi,
    frasi: es.dati.frasi, matematica: es.dati.esercizi, lettura: es.dati.esercizi, brano: es.dati.domande }[es.tipo];
  return TIPI[es.tipo].nome + " · " + quanti.length;
}

async function condividi(es) {
  const url = await inLink(es);
  const campo = el("input", { type: "text", readonly: true, value: url, "aria-label": "Link dell'esercizio" });
  const d = finestra("Condividi l'esercizio",
    el("p", { text: "Chi apre questo link gioca subito, senza registrarsi. L'esercizio viaggia dentro il link: non è salvato da nessuna parte." }),
    campo,
    el("div", { class: "finestra-piede" },
      el("button", { type: "button", class: "pulsante", text: "Copia il link", on: { click: async () => {
        campo.select();
        try { await navigator.clipboard.writeText(url); avviso("Link copiato."); d.close(); }
        catch (e) { avviso("Seleziona il link e copialo a mano."); }
      } } }),
      navigator.share ? el("button", { type: "button", class: "pulsante secondario", text: "Invia…", on: { click: () => {
        navigator.share({ title: es.titolo, url }).catch(() => {});
      } } }) : null));
}

function schedaEsercizio(es, origine) {
  const g = GIOCHI[es.gioco];
  const apri = el("a", { class: "scheda-apri", href: "#/gioca/" + origine + "/" + es.id },
    el("span", { class: "scheda-icona", "aria-hidden": "true", text: g.icona }),
    // gli esercizi pronti stanno già sotto il loro livello: «Livello 2 · » nel titolo sarebbe un doppione
    el("span", { class: "scheda-titolo", text: origine === "es" ? es.titolo.replace(/^Livello \d · /, "") : es.titolo }),
    el("span", { class: "scheda-info", text: g.nome + " · " + descrizione(es) + (es.catalogo ? " · nel catalogo" : "") + (es.privato ? " · 🔒 solo per la mia classe" : "") }));
  // le letture fino al livello 3 sono in stampatello maiuscolo e si aprono anche in minuscolo:
  // «~minuscolo» (o «~maiuscolo») dopo l'id cambia solo la scrittura
  if (origine === "es" && es.tipo === "brano" && es.dati.livello <= 3) {
    return el("li", { class: "scheda" }, apri,
      el("div", { class: "scheda-azioni" },
        el("a", { class: "tasto-piccolo", href: "#/gioca/es/" + es.id + "~minuscolo", text: "🔡 Leggi in minuscolo" })));
  }
  if (origine !== "mio") return el("li", { class: "scheda" }, apri);
  return el("li", { class: "scheda" }, apri,
    el("div", { class: "scheda-azioni" },
      el("a", { class: "tasto-piccolo", href: "#/modifica/" + es.id, text: "✏️ Modifica" }),
      es.privato ? null : el("button", { type: "button", class: "tasto-piccolo", text: "🔗 Condividi", on: { click: () => condividi(es) } }),
      el("button", { type: "button", class: "tasto-piccolo", text: "💾 File", title: "Scarica il file dell'esercizio", on: { click: () => scaricaFile(es) } }),
      catalogoAttivo && !es.privato ? el("button", { type: "button", class: "tasto-piccolo", text: es.catalogo ? "📤 Aggiorna nel catalogo" : "📤 Pubblica",
        on: { click: () => pubblica(es, casa) } }) : null,
      el("button", { type: "button", class: "tasto-piccolo", text: "🗑", "aria-label": "Elimina", title: "Elimina", on: { click: () => {
        if (!confirm("Eliminare «" + es.titolo + "» da questo dispositivo?")) return;
        eliminaMio(es.id);
        casa();
      } } })));
}

// Il catalogo comune: cerca, filtra per tipo, ordina per stelle o per novità.
function sezioneCatalogo() {
  const filtri = { q: "", tipo: "", ordine: "", da: 0 };
  const cerca = el("input", { type: "search", placeholder: "Cerca un esercizio…", "aria-label": "Cerca nel catalogo", enterkeyhint: "search" });
  const tipo = el("select", { "aria-label": "Tipo" }, el("option", { value: "", text: "Tutti i tipi" }),
    Object.keys(TIPI).map(t => el("option", { value: t, text: TIPI[t].nome })));
  const ordine = el("select", { "aria-label": "Ordine" }, el("option", { value: "", text: "I più votati" }), el("option", { value: "recenti", text: "I più recenti" }));
  const elenco = el("ul", { class: "schede" });
  const stato = el("p", { class: "vuoto", "aria-live": "polite" });
  const altri = el("button", { type: "button", class: "pulsante secondario", hidden: true, text: "Mostra altri" });

  async function carica(daCapo) {
    if (daCapo) {
      filtri.da = 0;
      elenco.replaceChildren();
    }
    stato.textContent = "Carico…";
    altri.hidden = true;
    try {
      const r = await catalogo.elenco(filtri);
      elenco.append(...r.esercizi.map(e => schedaCatalogo(e)));
      filtri.da += r.esercizi.length;
      altri.hidden = !r.altri;
      stato.textContent = elenco.children.length ? "" : filtri.q || filtri.tipo
        ? "Nessun esercizio trovato."
        : "Il catalogo è ancora vuoto: i primi esercizi arriveranno presto.";
    } catch (e) {
      stato.textContent = e.message;
    }
  }
  let attesa = null;
  cerca.addEventListener("input", () => {
    clearTimeout(attesa);
    attesa = setTimeout(() => { filtri.q = cerca.value.trim(); carica(true); }, 350);
  });
  tipo.addEventListener("change", () => { filtri.tipo = tipo.value; carica(true); });
  ordine.addEventListener("change", () => { filtri.ordine = ordine.value; carica(true); });
  altri.addEventListener("click", () => carica(false));
  carica(true);
  return el("section", {},
    el("h2", { text: "Catalogo comune" }),
    el("p", { class: "tenue", text: "Esercizi pubblicati dagli insegnanti e controllati da altri insegnanti. Si gioca senza account." }),
    el("div", { class: "filtri" }, cerca, tipo, ordine),
    elenco, stato, altri);
}

/* ---------- esercizi pronti: un pulsante per materia, poi la materia divisa per livello ---------- */

const ICONE_MATERIE = { "Italiano": "📖", "Italiano L2": "🗣️", "Matematica": "🔢", "Scienze": "🔬", "Storia": "🏛️",
  "Geografia": "🗺️", "Emozioni": "💛", "Inglese": "💬", "Arte e immagine": "🎨", "Musica": "🎵", "Informatica": "💻", "Altro": "⭐" };
const NOMI_LIVELLI = { 1: "i primi passi", 2: "si va avanti", 3: "più impegnativo", 4: "il più difficile" };
const materiaDi = es => es.materia || "Altro";
const livelloDi = es => es.livello || es.dati.livello || 0;
const indirizzoMateria = m => "#/materia/" + encodeURIComponent(m);
let ultimoGiocato = null;  // tornando alla materia, la pagina si riapre sull'esercizio appena fatto

function pulsantiMaterie(esempi) {
  return el("ul", { class: "materie" }, MATERIE.map(m => {
    const quanti = esempi.filter(e => materiaDi(e) === m).length;
    return quanti ? el("li", {}, el("a", { class: "materia-tasto", style: "--colore:var(--m-" + MATERIE.indexOf(m) + ")", href: indirizzoMateria(m) },
      el("span", { class: "materia-icona", "aria-hidden": "true", text: ICONE_MATERIE[m] }),
      el("span", { class: "materia-nome", text: m }),
      el("span", { class: "materia-quanti", text: quanti + (quanti === 1 ? " esercizio" : " esercizi") }))) : null;
  }));
}

// I lavoretti delle feste: sagome grandi da stampare (A4, bianco e nero) con il contorno tratteggiato da ritagliare.
// Molti si montano sui piatti di carta. Stanno nella pagina di Arte e immagine, in ordine di calendario scolastico.
const LAVORETTI = [
  { festa: "Natale", icona: "🎅", titolo: "Babbo Natale sul piatto di carta", file: "NATALE_BABBO_NATALE.pdf", fogli: 2,
    cosa: "lavoro finito e istruzioni; cappello, bordo a nuvoletta, pompon, naso, occhi" },
  { festa: "Natale", icona: "🦌", titolo: "La renna sul piatto di carta", file: "NATALE_RENNA.pdf", fogli: 2,
    cosa: "lavoro finito e istruzioni; corna, orecchie bicolori, naso, sorriso, occhi" },
  { festa: "Natale", icona: "⛄", titolo: "Il pupazzo di neve sul piatto di carta", file: "NATALE_PUPAZZO_DI_NEVE.pdf", fogli: 2,
    cosa: "lavoro finito e istruzioni; cappello a cilindro, carota, bocca a sassolini, occhi" },
  { festa: "Natale", icona: "🐧", titolo: "Il pinguino sul piatto di carta", file: "NATALE_PINGUINO.pdf", fogli: 3,
    cosa: "lavoro finito e istruzioni; tondo nero, ali, faccia bianca, sciarpa, piedi, becco, occhi" },
  { festa: "Natale", icona: "✂️", titolo: "Tutti e quattro insieme, per risparmiare carta", file: "NATALE_PIATTI_SAGOME_DA_RITAGLIARE.pdf", fogli: 4,
    cosa: "i pezzi di Babbo Natale, renna, pupazzo e pinguino mescolati sugli stessi fogli" },
  { festa: "Capodanno", icona: "🎉", titolo: "Cappellino a cono e occhiali con le stelle", file: "CAPODANNO_CAPPELLINO_E_OCCHIALI.pdf", fogli: 2,
    cosa: "cappellino da arrotolare e incollare, occhiali a stella con il bastoncino, cartellino per l'anno nuovo" },
  { festa: "Epifania", icona: "🧹", titolo: "La Befana sul piatto di carta", file: "EPIFANIA_BEFANA.pdf", fogli: 2,
    cosa: "lavoro finito e istruzioni; fazzoletto, nodo, naso, scopa, occhi" },
  { festa: "Carnevale", icona: "🎭", titolo: "Mascherina da colorare", file: "CARNEVALE_MASCHERINA.pdf", fogli: 1, cosa: "mascherina con i buchi per gli occhi e i forellini per l'elastico" },
  { festa: "Pasqua", icona: "🐰", titolo: "Il coniglio sul piatto di carta", file: "PASQUA_CONIGLIO.pdf", fogli: 2,
    cosa: "lavoro finito e istruzioni; orecchie con l'interno rosa, naso, dentoni, baffi, occhi" },
  { festa: "Pasqua", icona: "🐣", titolo: "Il pulcino sul piatto di carta", file: "PASQUA_PULCINO.pdf", fogli: 2,
    cosa: "lavoro finito e istruzioni; ciuffo, becco, ali, zampette, guscio, occhi" },
  { festa: "Festa della mamma e del papà", icona: "💝", titolo: "Biglietto a cuore e cravatta", file: "FESTA_MAMMA_E_PAPA_BIGLIETTI.pdf", fogli: 2, cosa: "cuore da piegare con la scritta dentro, cravatta da decorare" },
  { festa: "2 giugno, Festa della Repubblica", icona: "🇮🇹", titolo: "Coccarda tricolore e bandiera", file: "2_GIUGNO_COCCARDA_E_BANDIERA.pdf", fogli: 1,
    cosa: "coccarda (verde al centro, bianco, rosso fuori) e bandiera con l'asta: il verde va vicino all'asta" }
];
function sezioneLavoretti() {
  return el("section", { class: "livello lavoretti", id: "lavoretti" },
    el("h2", {}, "✂️ Lavoretti da stampare", el("small", { text: "per le feste della scuola primaria" })),
    el("p", { class: "tenue", text: "Sagome grandi su fogli A4, da stampare in bianco e nero su carta bianca, con il colore scritto su ogni pezzo: si colorano, si ritagliano lungo il tratteggio e si incollano. Ogni personaggio ha la sua stampa, con il lavoro finito e le istruzioni nella prima pagina." }),
    el("ul", { class: "schede" }, LAVORETTI.map(l => el("li", { class: "scheda" },
      el("a", { class: "scheda-apri", href: "lavoretti/" + l.file, target: "_blank", rel: "noopener" },
        el("span", { class: "scheda-icona", "aria-hidden": "true", text: l.icona }),
        el("span", { class: "scheda-titolo", text: l.festa + ": " + l.titolo }),
        el("span", { class: "scheda-info", text: "🖨 PDF · " + l.fogli + (l.fogli === 1 ? " foglio" : " fogli") + " · " + l.cosa }))))));
}

async function vistaMateria(m) {
  const qui = (await caricaEsempi()).filter(e => materiaDi(e) === m);
  if (!qui.length) {
    location.hash = "#/";
    return;
  }
  const livelli = [1, 2, 3, 4, 0].filter(n => qui.some(e => livelloDi(e) === n));
  const sezioni = livelli.map(n => {
    const tutti = qui.filter(e => livelloDi(e) === n);
    const letture = tutti.filter(e => e.tipo === "brano");
    const esercizi = tutti.filter(e => e.tipo !== "brano");
    const elenco = lista => el("ul", { class: "schede" }, lista.map(e => schedaEsercizio(e, "es")));
    return el("section", { class: "livello", id: "livello-" + n },
      el("h2", {}, n ? el("span", { class: "livello-numero", text: String(n) }) : null,
        n ? "Livello " + n : "Altri esercizi", n ? el("small", { text: NOMI_LIVELLI[n] }) : null),
      el("button", { type: "button", class: "tasto-piccolo stampa-livello", text: "🖨 Stampa le schede di questo livello (" + tutti.length + ")",
        on: { click: () => stampa(tutti) } }),
      // le letture a parte, se nello stesso livello ci sono anche esercizi
      letture.length && esercizi.length
        ? [el("h3", { class: "materia", text: "Esercizi" }), elenco(esercizi), el("h3", { class: "materia", text: "Letture" }), elenco(letture)]
        : elenco(tutti));
  });
  vista(el("div", { class: "pagina" }, intestazione(), el("main", { class: "contenuto" },
    el("a", { class: "tasto-piccolo indietro", href: "#/", text: "⟵ Tutte le materie" }),
    el("h1", { class: "materia-titolo" }, el("span", { "aria-hidden": "true", text: ICONE_MATERIE[m] + " " }), m),
    livelli.length > 1 ? el("nav", { class: "livelli-indice", "aria-label": "Vai al livello" }, livelli.map(n =>
      el("button", { type: "button", class: "tasto-piccolo", on: { click: () => document.getElementById("livello-" + n).scrollIntoView({ behavior: "smooth" }) } },
        n ? "Livello " + n : "Altri", el("span", { class: "tenue", text: " · " + qui.filter(e => livelloDi(e) === n).length })))) : null,
    m === "Arte e immagine" ? el("a", { class: "tasto-piccolo", href: "#/materia/" + encodeURIComponent(m), on: { click: e => { e.preventDefault(); document.getElementById("lavoretti").scrollIntoView({ behavior: "smooth" }); } } }, "✂️ Lavoretti da stampare") : null,
    spiegazioniDi(qui, m).length ? el("a", { class: "tasto-piccolo", href: "#/materia/" + encodeURIComponent(m), on: { click: e => { e.preventDefault(); document.getElementById("spiegazioni").scrollIntoView({ behavior: "smooth" }); } } }, "🎬 Spiegazioni") : null,
    sezioni,
    sezioneSpiegazioni(qui, m),
    m === "Arte e immagine" ? sezioneLavoretti() : null)));
  const ultimo = ultimoGiocato && document.querySelector('.livello a[href="#/gioca/es/' + ultimoGiocato + '"]');
  if (ultimo) ultimo.scrollIntoView({ block: "center" });
}

// La mini ricerca: per nome e per parole chiave (materia, consegna, gioco e le parole dentro l'esercizio).
// Senza accenti e senza maiuscole; tutte le parole scritte devono esserci. Prima chi le ha nel titolo.
const piano = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const indici = new WeakMap();
function indiceDi(es) {
  if (indici.has(es)) return indici.get(es);
  const parole = [];
  const raccogli = v => {
    if (parole.length > 400) return;
    if (typeof v === "string") parole.push(v);
    else if (Array.isArray(v)) v.forEach(raccogli);
    else if (v && typeof v === "object") Object.values(v).forEach(raccogli);
  };
  raccogli(es.dati);
  const i = { titolo: piano(es.titolo), intorno: piano([materiaDi(es), es.consegna, GIOCHI[es.gioco] && GIOCHI[es.gioco].nome, TIPI[es.tipo] && TIPI[es.tipo].nome].join(" ")),
    dentro: piano(parole.join(" ")) };
  indici.set(es, i);
  return i;
}
function cerca(testo, esempi) {
  // le parole lunghe si cercano senza l'ultima vocale: «animali» trova anche «animale» e «animals»
  const chiavi = piano(testo).split(/\s+/).filter(Boolean).map(c => (c.length >= 5 ? c.replace(/[aeiou]$/, "") : c));
  if (!chiavi.length) return [];
  const tutti = esempi.map(e => ({ e, o: "es" })).concat(elencoMiei().map(e => ({ e, o: "mio" })));
  return tutti.map(x => {
    const i = indiceDi(x.e);
    let punti = 0;
    for (const c of chiavi) {
      if (i.titolo.includes(c)) punti += 10;
      else if (i.intorno.includes(c)) punti += 4;
      else if (i.dentro.includes(c)) punti += 1;
      else return null;
    }
    return Object.assign(x, { punti });
  }).filter(Boolean).sort((a, b) => b.punti - a.punti);
}
function miniRicerca(esempi) {
  const campo = el("input", { type: "search", class: "cerca-campo", placeholder: "🔎 Cerca un esercizio: nome o parole chiave (es. tabellina 7, fossile, inglese animali)",
    "aria-label": "Cerca un esercizio per nome o parole chiave", autocomplete: "off" });
  const esito = el("div", { class: "cerca-esito", "aria-live": "polite" });
  let attesa = null;
  const mostra = () => {
    const trovati = cerca(campo.value, esempi);
    if (!campo.value.trim()) return esito.replaceChildren();
    esito.replaceChildren(
      el("p", { class: "tenue", text: trovati.length ? trovati.length + (trovati.length === 1 ? " esercizio trovato" : " esercizi trovati") + (trovati.length > 30 ? ": ecco i primi 30" : "") : "Nessun esercizio trovato: prova con un'altra parola." }),
      trovati.length ? el("ul", { class: "schede" }, trovati.slice(0, 30).map(x => schedaEsercizio(x.e, x.o))) : null);
  };
  campo.addEventListener("input", () => { clearTimeout(attesa); attesa = setTimeout(mostra, 150); });
  campo.addEventListener("keydown", e => { if (e.key === "Escape") { campo.value = ""; mostra(); } });
  return el("section", { class: "cerca" }, campo, esito);
}

// gli esercizi da rivedere oggi: gli esempi e i miei (quelli del catalogo no, possono cambiare)
function sezioneRipasso(esempi) {
  const schede = daRipassare().map(k => {
    const [origine, id] = k.split(":");
    const es = origine === "es" ? esempi.find(e => e.id === id) : origine === "mio" ? trovaMio(id) : null;
    return es ? schedaEsercizio(es, origine) : null;
  }).filter(Boolean).slice(0, 8);
  return schede.length ? el("section", { class: "ripasso" },
    el("h2", { text: "🔁 Da ripassare oggi" }),
    el("p", { class: "tenue", text: "Gli esercizi da rivedere: presto quelli andati meno bene, più avanti quelli andati bene. Il ripasso resta solo su questo dispositivo." }),
    el("ul", { class: "schede" }, schede)) : null;
}

async function casa() {
  const miei = elencoMiei();
  const esempi = await caricaEsempi();
  const file = el("input", { type: "file", accept: ".json,application/json", hidden: true });
  file.addEventListener("change", async () => {
    if (!file.files[0]) return;
    try {
      salvaMio(await apriFile(file.files[0]));
      avviso("Esercizio aggiunto ai tuoi.");
      casa();
    } catch (e) {
      avviso(e.message);
    }
  });
  vista(el("div", { class: "pagina" }, intestazione(), el("main", { class: "contenuto" },
    el("div", { class: "benvenuto" },
      el("h1", { text: "Esercizi interattivi, facili per tutti" }),
      el("p", { text: "Per la LIM, il tablet e il telefono. Gratis, senza pubblicità, senza account." }),
      el("div", { class: "azioni" },
        el("a", { class: "pulsante", href: "#/crea", text: "＋ Crea un esercizio" }),
        el("a", { class: "pulsante secondario", href: "#/spiegazioni", text: "🎬 Spiegazioni" }),
        el("a", { class: "pulsante secondario", href: "#/strumenti", text: "🧰 Strumenti per la LIM" }),
        el("button", { type: "button", class: "pulsante secondario", text: "📂 Apri un file", on: { click: () => file.click() } }),
        file)),
    miniRicerca(esempi),
    sezioneRipasso(esempi),
    el("section", {},
      el("h2", { text: "Esercizi pronti" }),
      el("p", { class: "tenue", text: "Scegli la materia: dentro trovi tutti gli esercizi, divisi per livello dal più facile al più difficile." }),
      pulsantiMaterie(esempi)),
    el("section", {},
      el("h2", { text: "I miei esercizi" }),
      miei.length
        ? el("ul", { class: "schede" }, miei.map(e => schedaEsercizio(e, "mio")))
        : el("p", { class: "vuoto", text: "Qui troverai gli esercizi che crei. Restano salvati su questo dispositivo: per portarli altrove usa «Condividi» o «File»." })),
    catalogoAttivo ? sezioneCatalogo() : null)));
}

/* ---------- gioco ---------- */

function gioca(es, base, uscita, giocoChiesto, sopra) {
  const giochi = giochiPer(es.tipo);
  const gioco = giochi.includes(giocoChiesto) ? giocoChiesto : es.gioco;
  const consegna = consegnaDi(es, gioco);
  const area = el("div", { class: "area-gioco" });
  let ferma = null;

  function inizia() {
    if (ferma) ferma();
    zitto();
    area.replaceChildren();
    const fermaGioco = MOTORI[gioco].avvia(area, es, creaContesto(finito)) || null;
    const fermaEntrate = animaEntrate(area);
    ferma = () => { fermaEntrate(); if (fermaGioco) fermaGioco(); };
  }

  // la spiegazione animata: parte da sola prima dell'esercizio e si può rivedere
  function spiega() {
    if (ferma) ferma();
    zitto();
    area.replaceChildren();
    const sp = spiegazione(es.scopri, () => { ferma = null; inizia(); });
    ferma = sp.ferma;
    area.append(sp.el);
    sp.parti();
  }

  // Il punteggio conta le risposte giuste al primo tentativo; nel memory, coppie e tentativi.
  // Le stelle (da 1 a 3) dicono com'è andata a colpo d'occhio, anche a chi non legge.
  function finito(r) {
    suonoFesta();
    if (impostazioni.voce) setTimeout(() => parla("Ce l'hai fatta!", "it"), 900);
    const quota = r.coppie ? r.coppie / Math.max(r.tentativi, 1) : r.giuste / Math.max(r.totale, 1);
    const stelle = quota >= (r.coppie ? 0.75 : 0.9) ? 3 : quota >= (r.coppie ? 0.5 : 0.6) ? 2 : 1;
    // per il ripasso conta la stessa misura delle stelle: tre stelle = «molto bene»
    const misura = stelle === 3 ? 1 : stelle === 2 ? 0.75 : 0.4;
    const chiave = base.replace(/^#\/(gioca\/)?/, "").replace("/", ":");
    registra(chiave, misura);
    const consiglio = el("div", { class: "festa-prossimo" });
    if (base.startsWith("#/gioca/es/")) {
      caricaEsempi().then(tutti => {
        const p = prossimo(es, misura, tutti);
        if (!p) return;
        consiglio.append(el("p", { class: "festa-consiglio", text: p.salto > 0 ? "Bravissimo! Si sale di livello." : p.salto < 0 ? "Proviamo con uno un po' più facile." : "Un altro dello stesso livello:" }),
          el("a", { class: "pulsante", href: "#/gioca/es/" + p.es.id, text: "▶ " + p.es.titolo }));
      });
    }
    const punteggio = r.coppie
      ? el("p", { class: "festa-punteggio" }, el("b", { text: r.coppie + " coppie" }), " trovate in " + r.tentativi + " tentativi")
      : el("p", { class: "festa-punteggio" }, el("b", { text: r.giuste + " su " + r.totale }), " giuste al primo tentativo");
    area.append(el("div", { class: "festa" },
      el("div", { class: "coriandoli", "aria-hidden": "true" }, Array.from({ length: 36 }, (x, k) => el("i", {
        style: "left:" + Math.round(Math.random() * 100) + "%;animation-delay:" + (Math.random() * 0.8).toFixed(2) + "s;" +
          "animation-duration:" + (1.8 + Math.random() * 1.6).toFixed(2) + "s;background:" + ["#F7C900", "#2E9E44", "#3BA7E0", "#E0332B", "#F28C1B", "#F38BB5"][k % 6]
      }))),
      el("div", { class: "festa-box", role: "status" },
      el("p", { class: "festa-titolo", text: "Ce l'hai fatta! 🎉" }),
      el("p", { class: "festa-stelle", "aria-label": stelle + (stelle === 1 ? " stella" : " stelle") + " su 3" },
        [1, 2, 3].map(k => el("span", { class: k <= stelle ? "accesa" : "", style: "animation-delay:" + (0.5 + k * 0.25) + "s", text: "★" }))),
      punteggio,
      consiglio,
      el("div", { class: "azioni" },
        el("button", { type: "button", class: "pulsante", text: "↻ Gioca ancora", on: { click: inizia } }),
        el("a", { class: "pulsante secondario", href: "#/", text: "🏠 Home" }),
        giochi.filter(g => g !== gioco).map(g => el("a", { class: "pulsante secondario", href: base + "/" + g, text: GIOCHI[g].icona + " " + GIOCHI[g].nome }))))));
  }

  const cambiaGioco = giochi.length > 1
    ? el("select", { class: "tasto", "aria-label": "Cambia gioco", on: { change: e => { location.hash = base + "/" + e.target.value; } } },
      giochi.map(g => el("option", { value: g, selected: g === gioco, text: GIOCHI[g].icona + " " + GIOCHI[g].nome })))
    : null;
  // la lettura assistita si accende e si spegne da qui, senza andare nelle impostazioni
  const tastoVoce = () => {
    const b = el("button", { type: "button", class: "tasto" });
    const mostra = () => {
      b.replaceChildren(impostazioni.voce ? "🔊" : "🔇", el("span", { class: "etichetta", text: impostazioni.voce ? "Voce sì" : "Voce no" }));
      b.setAttribute("aria-pressed", String(!!impostazioni.voce));
      b.setAttribute("aria-label", "Lettura assistita " + (impostazioni.voce ? "accesa" : "spenta"));
    };
    b.addEventListener("click", () => {
      cambia("voce", !impostazioni.voce);
      if (impostazioni.voce) parla("Lettura assistita accesa.", "it"); else zitto();
      mostra();
    });
    mostra();
    return b;
  };
  const schermo = document.documentElement.requestFullscreen
    ? el("button", { type: "button", class: "tasto", text: "⛶", title: "Schermo intero", "aria-label": "Schermo intero", on: { click: () => {
      if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {});
    } } })
    : null;

  // la linea del tempo compare quando si parla di fatti storici, cioè quando l'esercizio ha un periodo
  const storia = es.materia === "Storia" && Array.isArray(es.epoca);
  vista(el("div", { class: "gioco s-" + es.scrittura + (storia ? " con-linea" : "") },
    el("header", { class: "gioco-testa" },
      el("h1", { text: es.titolo }),
      el("p", { class: "consegna" }, el("span", { text: consegna }), pulsanteVoce(consegna, "Ascolta la consegna", "it")),
      es.scopri ? el("button", { type: "button", class: "tasto-piccolo rivedi", text: "🎬 Rivedi la spiegazione", on: { click: spiega } }) : null),
    sopra || null,
    area,
    el("div", { class: "piede-gioco" },
      storia ? lineaDelTempo(es.epoca) : null,
      el("nav", { class: "barra-gioco", "aria-label": "Comandi del gioco" },
        el("a", { class: "tasto", href: uscita, "aria-label": "Esci" }, "⟵", el("span", { class: "etichetta", text: "Esci" })),
        el("button", { type: "button", class: "tasto", "aria-label": "Ricomincia", on: { click: inizia } }, "↻", el("span", { class: "etichetta", text: "Ricomincia" })),
        cambiaGioco,
        el("button", { type: "button", class: "tasto", title: "Stampa la scheda", "aria-label": "Stampa la scheda", on: { click: () => stampa([es]) } },
          "🖨", el("span", { class: "etichetta", text: "Stampa" })),
        voceDisponibile ? tastoVoce() : null,
        schermo))));
  const fermaSensore = impostazioni.sensore ? avviaSensore() : null;
  // l'inglese si legge con una voce inglese; la consegna e le frasi dell'app restano in italiano
  impostaLingua(es.materia === "Inglese" ? "en" : "it");
  if (es.materia === "Inglese" && impostazioni.voce && voceDisponibile) {
    setTimeout(() => { if (!vociInglesiDelDispositivo().length) avviso("Su questo dispositivo non c'è una voce inglese: le parole non vengono lette ad alta voce."); }, 1500);
  }
  quandoSiEsce(() => {
    impostaLingua("it");
    if (ferma) ferma();
    if (fermaSensore) fermaSensore();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  });
  if (es.scopri && !giocoChiesto) spiega(); else inizia();
}

async function giocaSalvato(origine, idScrittura, gioco) {
  const [id, scrittura] = (idScrittura || "").split("~");
  let es = origine === "es" ? (await caricaEsempi()).find(e => e.id === id) : origine === "mio" ? trovaMio(id) : null;
  if (!es) {
    location.hash = "#/";
    return;
  }
  if (scrittura === "maiuscolo" || scrittura === "minuscolo") es = Object.assign({}, es, { scrittura });
  // un esercizio pronto si chiude tornando alla sua materia
  if (origine === "es") ultimoGiocato = id;
  gioca(es, "#/gioca/" + origine + "/" + idScrittura, origine === "es" ? indirizzoMateria(materiaDi(es)) : "#/", gioco);
  // «~stampa» dopo l'id: si apre subito la stampa della scheda in bianco e nero (per i link dei compiti)
  if (scrittura === "stampa") setTimeout(() => document.querySelector('[aria-label="Stampa la scheda"]')?.click(), 600);
}

/* ---------- esercizio del catalogo comune ---------- */

function segnala(id) {
  const motivo = el("select", { "aria-label": "Motivo" }, el("option", { value: "", text: "Scegli che cosa non va…" }),
    Object.keys(MOTIVI).map(m => el("option", { value: m, text: MOTIVI[m].nome })));
  const invia = el("button", { type: "button", class: "pulsante", text: "Invia" });
  const d = finestra("Segnala un problema",
    el("p", { text: "Che cosa non va in questo esercizio?" }),
    motivo,
    el("p", { class: "tenue", text: "Le segnalazioni le guardano gli insegnanti. Grazie per l'aiuto." }),
    el("div", { class: "finestra-piede" }, invia,
      el("button", { type: "button", class: "pulsante secondario", text: "Annulla", on: { click: () => d.close() } })));
  invia.addEventListener("click", async () => {
    if (!motivo.value) { motivo.focus(); return; }
    try {
      await catalogo.segnala(id, motivo.value);
      d.close();
      avviso("Grazie! La segnalazione è arrivata.");
    } catch (e) {
      avviso(e.message);
    }
  });
}

function dagliStelle(r, aggiorna) {
  const d = finestra("Quante stelle?",
    el("div", { class: "stelle-scelta", role: "group", "aria-label": "Stelle" },
      [1, 2, 3, 4, 5].map(n => el("button", { type: "button", class: "stella" + (n <= r.mieStelle ? " accesa" : ""), "aria-label": n + (n === 1 ? " stella" : " stelle"),
        text: "★", on: { click: async () => {
          try {
            Object.assign(r, await catalogo.stelle(r.id, n));
            d.close();
            avviso("Grazie per le stelle!");
            aggiorna();
          } catch (e) { avviso(e.message); }
        } } }))),
    el("p", { class: "tenue", text: "Le stelle aiutano gli altri insegnanti a trovare gli esercizi migliori." }));
}

async function giocaCatalogo(id, gioco) {
  const r = await catalogo.apri(id);
  const es = valida(r.esercizio);
  const io = insegnante();
  const barra = el("div", { class: "azioni-catalogo" });
  const tasto = (testo, azione) => el("button", { type: "button", class: "tasto-piccolo", text: testo, on: { click: azione } });

  function disegna() {
    barra.replaceChildren(...[
      r.stato === "nuovo" ? el("span", { class: "stato stato-nuovo", text: "Nuovo: non ancora controllato" }) : null,
      r.stato === "nascosto" ? el("span", { class: "stato stato-nascosto", text: "Nascosto: in attesa di moderazione" }) : null,
      r.stelle ? el("span", { class: "tenue", text: "⭐ " + r.stelle.toLocaleString("it") + " (" + r.voti + ")" }) : null,
      r.autore ? el("span", { class: "tenue", text: "di " + r.autore }) : null,
      io && !r.mio && r.stato === "nuovo" && !r.approvato ? tasto("✓ Va bene", async () => {
        try {
          Object.assign(r, await catalogo.approva(id), { approvato: true });
          avviso(r.stato === "pubblico" ? "Grazie! Ora è nel catalogo." : "Grazie! Manca ancora un controllo.");
          disegna();
        } catch (e) { avviso(e.message); }
      }) : null,
      io && !r.mio && r.stato !== "nascosto" ? tasto(r.mieStelle ? "⭐ Le tue stelle: " + r.mieStelle : "⭐ Dai le stelle", () => dagliStelle(r, disegna)) : null,
      tasto("⚑ Segnala", () => segnala(id)),
      tasto("💾 Salva nei miei", () => {
        salvaMio(Object.assign({}, es));
        avviso("Salvato nei tuoi esercizi: ora puoi adattarlo.");
      }),
      tasto("🔗 Link", () => copiaLink(id))
    ].filter(Boolean));
  }
  disegna();
  gioca(es, "#/catalogo/" + id, "#/", gioco, barra);
}

/* ---------- esercizio arrivato con un link ---------- */

async function vistaLink(codice, azione, gioco) {
  const es = await daLink(codice);
  const qui = "#/link/" + codice;
  if (azione === "gioca") {
    gioca(es, qui + "/gioca", qui, gioco);
    return;
  }
  vista(pagina(es.titolo,
    el("p", { text: GIOCHI[es.gioco].icona + " " + GIOCHI[es.gioco].nome + " · " + descrizione(es) }),
    el("div", { class: "azioni" },
      el("a", { class: "pulsante", href: qui + "/gioca", text: "▶ Gioca" }),
      el("button", { type: "button", class: "pulsante secondario", text: "Salva nei miei esercizi", on: { click: () => {
        salvaMio(es);
        avviso("Salvato nei tuoi esercizi.");
        location.hash = "#/";
      } } }))));
}

/* ---------- crea e modifica ---------- */

function apriEditor(es) {
  vista(el("div", { class: "pagina" }, intestazione(), el("main", { class: "contenuto" },
    editor(bozzaDa(es), {
      salva(pronto, poi) {
        const s = salvaMio(Object.assign(pronto, { catalogo: es && es.catalogo }));
        avviso(s.catalogo ? "Salvato. Per mandare la modifica al catalogo usa «Aggiorna nel catalogo»." : "Esercizio salvato su questo dispositivo.");
        location.hash = poi === "gioca" ? "#/gioca/mio/" + s.id : "#/";
      },
      annulla() { location.hash = "#/"; }
    }))));
}

/* ---------- impostazioni e info ---------- */

function interruttore(chiave, nome, aiuto, attivo) {
  const c = el("input", { type: "checkbox", checked: !!impostazioni[chiave], disabled: attivo === false });
  c.addEventListener("change", () => cambia(chiave, c.checked));
  return el("label", { class: "interruttore" }, c, el("span", {}, el("b", { text: nome }), el("small", { text: aiuto })));
}

function numero(chiave, nome, aiuto) {
  const [min, max] = LIMITI[chiave];
  const valore = el("output", { text: String(impostazioni[chiave]) });
  const passo = d => el("button", { type: "button", class: "tasto-piccolo", text: d > 0 ? "＋" : "－", "aria-label": (d > 0 ? "Più " : "Meno ") + nome,
    on: { click: () => {
      cambia(chiave, Math.min(max, Math.max(min, impostazioni[chiave] + d)));
      valore.textContent = String(impostazioni[chiave]);
    } } });
  return el("div", { class: "numero" }, el("span", {}, el("b", { text: nome }), el("small", { text: aiuto })),
    el("div", { class: "numero-tasti" }, passo(-1), valore, passo(1)));
}

// La voce: si sceglie tra quelle del dispositivo (le più naturali in cima) e si prova subito.
function sceltaVoce() {
  const voce = el("select", { "aria-label": "Voce" });
  const velocita = el("select", { "aria-label": "Velocità" },
    VELOCITA.map(([v, nome]) => el("option", { value: v, selected: v === impostazioni.velocita, text: nome })));
  // su Windows, con le sole voci vecchie (Chrome senza rete, Firefox): Edge ha le voci «Natural», gratis
  const consiglio = el("small", { class: "consiglio-voce", hidden: true,
    text: "Su questo computer ci sono solo le voci vecchie di Windows, che suonano robotiche. Aprendo Lavagna Amica con Edge si sentono le voci «Natural» (Isabella, Elsa, Diego), più naturali." });
  function riempi() {
    consiglio.hidden = !soloVociVecchie();
    voce.replaceChildren(el("option", { value: "", text: "Automatica: la più naturale" }),
      ...vociDelDispositivo().map(v => el("option", { value: v.name, selected: v.name === impostazioni.voceScelta,
        text: v.name.replace(/\s*-\s*Italian.*$/i, "") + (v.localService ? "" : " (in rete)") })));
  }
  riempi();
  quandoCambianoLeVoci(riempi);
  [300, 1000, 2500].forEach(ms => setTimeout(() => { if (voce.options.length === 1) riempi(); }, ms));
  voce.addEventListener("change", () => cambia("voceScelta", voce.value));
  velocita.addEventListener("change", () => cambia("velocita", Number(velocita.value)));
  return el("div", { class: "numero voce-scelta" },
    el("span", {}, el("b", { text: "La voce" }),
      el("small", { text: "Le voci «in rete» o «Natural» di solito sono le più naturali. Cambiano da un browser all'altro: provale." }),
      consiglio),
    el("div", { class: "voce-comandi" }, voce, velocita,
      el("button", { type: "button", class: "tasto-piccolo", text: "▶ Prova", on: { click: () =>
        parla("Ciao! Sono la voce di Lavagna Amica. Nel cesto ci sono 15 mele: la mamma ne prende 6. Quante mele restano?") } })));
}

function sceltaTema() {
  const tema = el("select", { "aria-label": "Tema" },
    TEMI.map(([v, nome]) => el("option", { value: v, selected: v === impostazioni.tema, text: nome })));
  tema.addEventListener("change", () => cambia("tema", tema.value));
  return el("label", { class: "numero" },
    el("span", {}, el("b", { text: "Tema" }), el("small", { text: "Con il tema scuro le pagine diventano scure e le carte da gioco restano chiare." })),
    tema);
}

// la voce degli esercizi di inglese
function sceltaVoceInglese() {
  const voce = el("select", { "aria-label": "Voce inglese" });
  const box = el("div", { class: "numero voce-scelta" },
    el("span", {}, el("b", { text: "La voce per l'inglese" }),
      el("small", { text: "Legge le carte degli esercizi di inglese. Se manca, le parole inglesi non vengono lette: meglio il silenzio di una pronuncia sbagliata." })),
    el("div", { class: "voce-comandi" }, voce,
      el("button", { type: "button", class: "tasto-piccolo", text: "▶ Prova", on: { click: () => parla("Hello! My name is Tom. How are you?", "en") } })));
  function riempi() {
    const voci = vociInglesiDelDispositivo();
    voce.replaceChildren(el("option", { value: "", text: voci.length ? "Automatica: la più naturale" : "Nessuna voce inglese" }),
      ...voci.map(v => el("option", { value: v.name, selected: v.name === impostazioni.voceInglese, text: v.name + (v.localService ? "" : " (in rete)") })));
  }
  riempi();
  quandoCambianoLeVoci(riempi);
  [300, 1000, 2500].forEach(ms => setTimeout(() => { if (voce.options.length === 1) riempi(); }, ms));
  voce.addEventListener("change", () => cambia("voceInglese", voce.value));
  return box;
}

function vistaImpostazioni() {
  vista(pagina("Impostazioni",
    el("p", { text: "Valgono per questo dispositivo." }),
    el("div", { class: "impostazioni" },
      interruttore("voce", "Lettura assistita (ad alta voce)", voceDisponibile
        ? "Legge le carte quando le tocchi e le domande quando compaiono. Spenta all'inizio; si accende anche dal tasto 🔇 in fondo a ogni esercizio."
        : "Questo dispositivo non ha una voce per leggere.", voceDisponibile),
      voceDisponibile ? sceltaVoce() : null,
      voceDisponibile ? sceltaVoceInglese() : null,
      interruttore("suoni", "Suoni", "Un suono a ogni risposta e una festa alla fine."),
      interruttore("aiuto", "Aiuto dopo un errore", "Mostra per un momento dove va la carta."),
      sceltaTema(),
      interruttore("sillabe", "Sillabe colorate", "Le parole divise in sillabe, blu e rosso alternati. Si accendono anche dai brani, con «Sillabe»."),
      interruttore("contrasto", "Alto contrasto", "Colori più forti e bordi più spessi. Vale al posto del tema."),
      interruttore("sensore", "Gioco con un sensore", "Le scelte si illuminano una alla volta: si sceglie con un sensore collegato come tasto, con la barra spaziatrice o con Invio."),
      numero("ritmo", "Secondi per ogni scelta", "Quanto resta illuminata ogni scelta, con il sensore."),
      numero("elementi", "Carte per partita", "Quante carte o domande in ogni partita."),
      numero("risposte", "Risposte tra cui scegliere", "Nella scelta multipla e nelle frasi da completare.")),
    el("p", {}, el("button", { type: "button", class: "tasto-piccolo", text: "🔁 Azzera il ripasso", on: { click: () => { azzera(); avviso("Ripasso azzerato."); } } }),
      el("small", { class: "tenue", text: " Cancella da questo dispositivo il ricordo di come sono andati gli esercizi." })),
    el("p", {}, el("button", { type: "button", class: "tasto-piccolo", text: "⏱ Cancella i tempi di lettura", on: { click: () => {
      try { localStorage.removeItem("lavagna-amica-tempi"); } catch (e) {}
      avviso("Tempi di lettura cancellati.");
    } } }),
      el("small", { class: "tenue", text: " Cancella da questo dispositivo i tempi di «Leggo a tempo» nei brani." }))));
}

function info() {
  vista(pagina("Lavagna Amica",
    el("p", { text: "Esercizi interattivi gratuiti, pensati per il sostegno e per la LIM. Nessuna funzione a pagamento, niente pubblicità, niente tracciamento." }),
    el("h2", { text: "I tuoi dati" }),
    el("p", { text: "Per giocare non serve un account e non raccogliamo nulla. Gli esercizi che crei, le impostazioni, il ripasso (com'è andato ogni esercizio, senza nomi) e i tempi di «Leggo a tempo» (senza nomi) restano su questo dispositivo. Un esercizio esce dal dispositivo solo se lo condividi tu, con un link o un file, o se lo pubblichi nel catalogo." }),
    catalogoAttivo ? el("p", { text: "Il catalogo comune sta su un server di Cloudflare. Gli insegnanti accedono con Google: salviamo la loro email, che non viene mai mostrata, e il nome che scelgono di mostrare. Una segnalazione anonima salva solo il motivo, un numero a caso di questo dispositivo e un'impronta della rete che cambia ogni giorno, per frenare gli abusi." }) : null,
    el("p", { text: "Le immagini arrivano dall'archivio pubblico di pittogrammi ARASAAC, che vede quindi le richieste delle immagini." }),
    el("p", { text: "La lettura ad alta voce usa le voci del dispositivo. Le voci «in rete» mandano il testo da leggere al servizio di chi le fornisce." }),
    el("p", {}, el("a", { href: "../privacy.html", text: "Informativa privacy completa" })),
    el("h2", { text: "Riconoscimenti" }),
    el("p", { text: "Pittogrammi: autore Sergio Palao. Origine: ARASAAC (arasaac.org). Licenza: CC BY-NC-SA 4.0. Proprietà: Governo d'Aragona (Spagna)." }),
    el("p", { text: "Carattere corsivo: Playwrite IT Moderna, SIL Open Font License 1.1." }),
    el("p", { text: "Carattere per la lettura: Andika, di SIL International, SIL Open Font License 1.1." }),
    el("p", { text: "Foto di reperti e monumenti: di pubblico dominio, salvate dentro l'app. Da Wikimedia Commons con licenza CC BY-SA: microscopio di A. Sahoo, Terra primitiva di T. Bertelink (4.0); bilancia di N. Nijaki, termometro e cilindro graduato di Lilly_M (3.0). Australopiteco di R. Schwark, CC0." }),
    el("h2", { text: "Licenze" }),
    el("p", {}, "Il codice è libero, sotto licenza ",
      el("a", { href: "https://github.com/marcellomassardo-collab/lavagnaamica", text: "GNU AGPL-3.0" }),
      ". Gli esercizi pubblicati sono sotto CC BY-SA 4.0."),
    el("h2", { text: "Sostenere il progetto" }),
    el("p", {}, "Lavagna Amica è e resterà gratuita. Se vuoi sostenerla, puoi farlo con ",
      el("a", { href: "https://www.paypal.com/paypalme/marcellomassardo", rel: "noopener", target: "_blank", text: "PayPal" }), ".")));
}

/* ---------- le spiegazioni animate, da sole ---------- */
// Tutte le spiegazioni in una pagina, divise per materia (la materia degli esercizi che le usano).
// Aperta una spiegazione, alla fine si scelgono gli esercizi che la usano.
// Il percorso delle spiegazioni di una materia: tappe in ordine di livello, dal più facile al più difficile.
// Una spiegazione già vista su questo dispositivo ha la spunta.
const VISTE = "la.spiegazioniViste";
const viste = () => { try { return JSON.parse(localStorage.getItem(VISTE) || "[]"); } catch { return []; } };
function segnaVista(k) { const v = viste(); if (!v.includes(k)) { v.push(k); try { localStorage.setItem(VISTE, JSON.stringify(v)); } catch { /* niente memoria: pazienza */ } } }
function spiegazioniDi(esempi, m) {
  const tappe = [];
  esempi.filter(e => materiaDi(e) === m).sort((a, b) => livelloDi(a) - livelloDi(b))
    .forEach(e => { const k = e.scopri && e.scopri.animazione; if (k && ANIMAZIONI[k] && !tappe.some(t => t.k === k)) tappe.push({ k, livello: livelloDi(e) }); });
  return tappe;
}
function sezioneSpiegazioni(esempi, m, conId = true) {
  const tappe = spiegazioniDi(esempi, m), v = viste();
  if (!tappe.length) return null;
  const fatte = tappe.filter(t => v.includes(t.k)).length;
  let livello = -1;
  return el("section", conId ? { id: "spiegazioni" } : {},
    el("h2", {}, el("span", { "aria-hidden": "true", text: (conId ? "🎬" : ICONE_MATERIE[m] || "") + " " }), conId ? "Il percorso delle spiegazioni" : m,
      el("span", { class: "tenue", text: "  · " + fatte + " su " + tappe.length + " viste" })),
    el("ol", { class: "percorso", style: "--colore:var(--m-" + MATERIE.indexOf(m) + ")" }, tappe.flatMap((t, i) => {
      const cartello = t.livello !== livello ? el("li", { class: "percorso-livello", "aria-hidden": "true", text: t.livello ? "Livello " + t.livello : "Altre" }) : null;
      livello = t.livello;
      const vista = v.includes(t.k);
      return [cartello, el("li", { class: "percorso-tappa" + (vista ? " vista" : "") },
        el("span", { class: "percorso-numero", "aria-hidden": "true", text: vista ? "✓" : String(i + 1) }),
        el("a", { class: "tasto", href: "#/spiegazioni/" + encodeURIComponent(t.k), text: ANIMAZIONI[t.k] + (vista ? " (vista)" : "") }))];
    }).filter(Boolean)));
}
async function vistaSpiegazioni(chiave) {
  const esempi = await caricaEsempi();
  const usi = {};
  esempi.forEach(e => { const k = e.scopri && e.scopri.animazione; if (k && ANIMAZIONI[k]) (usi[k] = usi[k] || []).push(e); });
  if (chiave && ANIMAZIONI[chiave]) {
    const esercizi = usi[chiave] || [];
    const area = el("div", { class: "area-gioco" });
    const sp = spiegazione({ animazione: chiave }, () => {
      segnaVista(chiave);
      area.replaceChildren(el("section", {},
        el("h2", { text: esercizi.length ? "Gli esercizi su questo argomento" : "Fine" }),
        el("ul", { class: "schede" }, esercizi.map(e => schedaEsercizio(e, "es"))),
        el("div", { class: "azioni" },
          el("button", { type: "button", class: "pulsante", text: "↺ Rivedi la spiegazione", on: { click: () => vistaSpiegazioni(chiave) } }),
          el("a", { class: "pulsante secondario", href: "#/spiegazioni", text: "🎬 Tutte le spiegazioni" }))));
    });
    area.append(sp.el);
    vista(el("div", { class: "pagina" }, intestazione(), el("main", { class: "contenuto" },
      el("a", { class: "tasto-piccolo indietro", href: "#/spiegazioni", text: "⟵ Tutte le spiegazioni" }),
      el("h1", { text: ANIMAZIONI[chiave] }), area)));
    quandoSiEsce(sp.ferma);
    sp.parti();
    return;
  }
  vista(el("div", { class: "pagina" }, intestazione(), el("main", { class: "contenuto" },
    el("a", { class: "tasto-piccolo indietro", href: "#/", text: "⟵ Home" }),
    el("h1", { text: "🎬 Spiegazioni" }),
    el("p", { class: "tenue", text: "Le spiegazioni animate da guardare insieme alla LIM, passo dopo passo. Alla fine trovi gli esercizi sullo stesso argomento." }),
    ...MATERIE.map(m => sezioneSpiegazioni(esempi, m, false)))));
}

/* ---------- strada ---------- */

async function instrada() {
  const [pagina1, a, b, c] = location.hash.replace(/^#\/?/, "").split("/");
  try {
    if (!pagina1) await casa();
    else if (pagina1 === "materia") await vistaMateria(decodeURIComponent(a || ""));
    else if (pagina1 === "gioca") await giocaSalvato(a, b, c);
    else if (pagina1 === "catalogo" && catalogoAttivo) await giocaCatalogo(a, b);
    else if (pagina1 === "link") await vistaLink(a || "", b, c);
    else if (pagina1 === "crea") apriEditor(null);
    else if (pagina1 === "modifica") {
      const es = trovaMio(a);
      if (es) apriEditor(es); else location.hash = "#/";
    }
    else if (pagina1 === "insegnanti" && catalogoAttivo) await vistaInsegnanti();
    else if (pagina1 === "moderazione" && catalogoAttivo) await vistaModerazione();
    else if (pagina1 === "spiegazioni") await vistaSpiegazioni(a ? decodeURIComponent(a) : "");
    else if (pagina1 === "strumenti") vistaStrumenti(a);
    else if (pagina1 === "impostazioni") vistaImpostazioni();
    else if (pagina1 === "info") info();
    else location.hash = "#/";
  } catch (e) {
    vista(pagina("C'è un problema", el("p", { text: e.message }), el("a", { class: "pulsante", href: "#/", text: "Torna all'inizio" })));
  }
}

applica();
window.addEventListener("hashchange", instrada);
instrada();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
