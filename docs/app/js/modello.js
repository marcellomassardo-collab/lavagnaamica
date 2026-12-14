// Il modello degli esercizi, uguale per l'app e per il server del catalogo:
// tipi di contenuto, giochi, scritture, motivi di segnalazione e controllo dei dati.

export const TIPI = {
  coppie:   { nome: "Coppie",   spiega: "Due cose che vanno insieme: un animale e il suo verso, una parola e la sua immagine." },
  gruppi:   { nome: "Gruppi",   spiega: "Elementi da mettere nel gruppo giusto." },
  domande:  { nome: "Domande",  spiega: "Una domanda, la risposta giusta e qualche risposta sbagliata." },
  sequenza: { nome: "Sequenza", spiega: "Passi da mettere in ordine, dal primo all'ultimo." },
  frasi:    { nome: "Frasi",    spiega: "Frasi con le parole mancanti. Scrivi tra [quadre] le parole da completare." },
  matematica: { nome: "Matematica", spiega: "Numeri, operazioni e problemi con gli oggetti da vedere, muovere e contare." },
  lettura: { nome: "Lettura", spiega: "Dalle lettere alle sillabe, alle parole, alle frasi: per imparare a leggere un passo alla volta." },
  brano: { nome: "Brano da leggere", spiega: "Un racconto, una poesia o una favola da leggere, e poi le domande per capirlo." }
};

export const GIOCHI = {
  abbina:    { nome: "Abbina",             icona: "🔗", tipi: ["coppie"],                      consegna: "Porta ogni carta vicino alla sua coppia." },
  memory:    { nome: "Memory",             icona: "🃏", tipi: ["coppie"],                      consegna: "Gira due carte e trova le coppie." },
  raggruppa: { nome: "Raggruppa",          icona: "🧺", tipi: ["gruppi"],                      consegna: "Metti ogni carta nel gruppo giusto." },
  sequenza:  { nome: "Ordina la sequenza", icona: "🔢", tipi: ["sequenza"],                    consegna: "Metti le carte in ordine." },
  completa:  { nome: "Completa la frase",  icona: "✏️", tipi: ["frasi"],                       consegna: "Metti ogni parola al suo posto." },
  matematica: { nome: "Matematica con gli oggetti", icona: "🧮", tipi: ["matematica"],       consegna: "Guarda, conta e rispondi." },
  lettura:   { nome: "Impariamo a leggere", icona: "📖", tipi: ["lettura"],                  consegna: "Guarda, ascolta e leggi." },
  brano:     { nome: "Leggi e rispondi",   icona: "📚", tipi: ["brano"],                      consegna: "Leggi il testo, poi rispondi alle domande." },
  scelta:    { nome: "Scelta multipla",    icona: "✅", tipi: ["domande", "coppie", "gruppi"], consegna: "Scegli la risposta giusta." },
  vero:      { nome: "Vero o falso",       icona: "⚖️", tipi: ["coppie"],                      consegna: "Vanno insieme? Tocca Vero o Falso." },
  talpa:     { nome: "Acchiappa la talpa", icona: "🐹", tipi: ["coppie"],                      consegna: "Tocca la talpa che porta la coppia giusta." },
  palloncini: { nome: "Palloncini",        icona: "🎈", tipi: ["gruppi"],                      consegna: "Scoppia solo i palloncini del gruppo giusto." },
  quiz:      { nome: "Quiz a squadre",     icona: "🏆", tipi: ["domande", "coppie", "gruppi"], consegna: "A turno ogni squadra risponde: chi indovina prende un punto." },
  labirinto: { nome: "Labirinto",          icona: "🐭", tipi: ["domande", "coppie", "gruppi"], consegna: "Porta il topolino alla risposta giusta." },
  girare:    { nome: "Carte da girare",    icona: "🔄", tipi: ["domande", "coppie", "gruppi"], consegna: "Prova a dire la risposta, poi gira la carta." },
  scatole:   { nome: "Apri la scatola",    icona: "🎁", tipi: ["domande", "coppie", "gruppi"], consegna: "Scegli una scatola, aprila e rispondi alla domanda." },
  ruota:     { nome: "Ruota della fortuna", icona: "🎡", tipi: ["domande", "coppie", "gruppi"], consegna: "Gira la ruota e rispondi alla domanda che esce." },
  ascolta:   { nome: "Ascolta e tocca",    icona: "👂", tipi: ["coppie"],                      consegna: "Ascolta la parola e tocca quella giusta." }
};
// L'ordine conta: il primo gioco adatto a un tipo è quello con cui l'esercizio si apre.

export const SCRITTURE = {
  maiuscolo: "STAMPATO MAIUSCOLO",
  minuscolo: "stampato minuscolo",
  doppio: "MAIUSCOLO e minuscolo",
  corsivo: "corsivo"
};

// Le spiegazioni animate che si possono mettere prima di un esercizio (sono in animazioni.js).
export const ANIMAZIONI = {
  "stati-materia": "Solidi, liquidi e gas",
  vita: "La nascita della vita sulla Terra",
  dinosauri: "I dinosauri",
  "paleolitico-neolitico": "Paleolitico e Neolitico",
  "maiuscolo-minuscolo": "Maiuscolo e minuscolo",
  quadrilinea: "Le righe: la quadrilinea",
  "moltiplicazione-due-cifre": "La moltiplicazione in colonna con due cifre per due cifre",
  cambio: "Il cambio: unità, decine, centinaia (anche con lo zero)",
  "salti-numeri": "Moltiplicare e dividere con i salti",
  raddoppi: "Le tabelline con i raddoppi",
  "per-10": "Per 10, per 100, diviso 10: le cifre scivolano",
  "divisione-pezzi": "La divisione a pezzi",
  misure: "Le unità di misura",
  equivalenze: "Le equivalenze: la scala delle unità",
  "a-an": "Inglese: a oppure an",
  "pronomi-inglese": "Inglese: I, you, he, she, it, we, they",
  "ing-inglese": "Inglese: che cosa sta succedendo (-ing)",
  "ciclo-acqua": "Il ciclo dell'acqua",
  pianta: "Dal seme al frutto",
  "sistema-solare": "Il sistema solare",
  universo: "Dove siamo nell'universo",
  bussola: "La bussola: chi l'ha inventata e come si usa",
  "zoom-universo": "Dallo zoom su di te all'universo intero",
  "zoom-materia": "Dentro la materia: cellule, molecole, atomi, quark",
  quanti: "La meccanica quantistica per bambini",
  computer: "Com'è fatto un computer",
  binario: "Il codice binario: bit e byte",
  algoritmo: "L'algoritmo e il coding",
  fonti: "Le fonti storiche",
  "linea-del-tempo": "La linea del tempo",
  "punti-cardinali": "I punti cardinali",
  carte: "Pianta e carta geografica",
  riporto: "Il riporto, in colonna",
  prestito: "Il prestito, in colonna",
  "tavola-pitagorica": "Come si usa la tavola pitagorica",
  moltiplicazione: "Che cos'è la moltiplicazione",
  tabelline: "La moltiplicazione e la tavola pitagorica",
  "proprieta-addizione": "Le proprietà dell'addizione",
  "proprieta-sottrazione": "La proprietà invariantiva della sottrazione",
  "proprieta-moltiplicazione": "Le proprietà della moltiplicazione",
  "valore-posizionale": "Unità, decine e centinaia",
  frazioni: "Le frazioni: parti uguali",
  "pari-dispari": "Pari e dispari",
  "retta-numeri": "La retta dei numeri",
  "linee-rette": "Segmenti, semirette, rette",
  angoli: "Gli angoli e l'angolo campione",
  simmetria: "La simmetria",
  perimetro: "Il perimetro",
  barre: "I problemi con le barre",
  emozioni: "Le emozioni e come stare meglio",
  tastiera: "Un'ottava del pianoforte",
  suona: "Suona con me: il tasto si illumina",
  "facce-emozioni": "Le emozioni sul viso",
  "corpo-emozioni": "Le emozioni nel corpo",
  calmarsi: "Come tornare calmi",
  empatia: "Capire come si sentono gli altri",
  confini: "I confini: lo spazio personale e il corpo è mio",
  "termometro-emozioni": "Il termometro delle emozioni",
  "analisi-grammaticale": "Che cos'è l'analisi grammaticale",
  "analisi-logica": "Che cos'è l'analisi logica",
  divisione: "Che cos'è la divisione",
  "divisione-colonna": "La divisione in colonna",
  "moltiplicazione-colonna": "La moltiplicazione in colonna (con il rettangolo)",
  "fare-10": "Fare 10 con la ciliegina",
  "togliere-10": "Togliere dal 10",
  "linea-vuota": "La linea vuota dei salti",
  "moltiplicazione-giapponese": "La moltiplicazione giapponese con le linee",
  scienziato: "Chi è lo scienziato",
  "metodo-scientifico": "Il metodo scientifico",
  miscugli: "I miscugli: omogenei ed eterogenei",
  storico: "Lo storico e i suoi strumenti",
  fossili: "Come nasce un fossile",
  mito: "Che cos'è un mito",
  "tempi-verbo": "I tempi del verbo: passato, presente, futuro",
  acca: "La lettera H: ho, hai, ha, hanno",
  doppie: "Le doppie",
  "confronto-numeri": "Confrontare due numeri",
  "risolvere-problemi": "Come si risolve un problema"
};

export const MATERIE = ["Italiano", "Italiano L2", "Matematica", "Scienze", "Storia", "Geografia", "Emozioni", "Inglese", "Arte e immagine", "Musica", "Informatica", "Altro"];

export function giochiPer(tipo) {
  return Object.keys(GIOCHI).filter(g => GIOCHI[g].tipi.includes(tipo));
}

export function consegnaDi(es, gioco) {
  return gioco === es.gioco && es.consegna ? es.consegna : GIOCHI[gioco].consegna;
}

/* ---------- controllo di ciò che arriva da link, file e dispositivo ---------- */

function testo(v, max) {
  return typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

function elemento(v) {
  const e = { t: testo(v && v.t, 200) };
  const p = Number(v && v.p);
  if (Number.isInteger(p) && p > 0 && p < 1e7) e.p = p;
  // una foto della cartella foto/ dell'app (reperti, monumenti): solo il nome del file, mai un indirizzo esterno
  if (v && typeof v.f === "string" && /^[a-z0-9-]{1,60}\.(jpg|png|webp)$/.test(v.f)) e.f = v.f;
  return e.t || e.p || e.f ? e : null;
}

function elementi(lista) {
  return Array.isArray(lista) ? lista.map(elemento).filter(Boolean) : [];
}

function errore(msg) { throw new Error(msg); }

export function valida(v) {
  if (!v || typeof v !== "object") errore("Il contenuto non è un esercizio.");
  const tipo = TIPI[v.tipo] ? v.tipo : errore("Il tipo di esercizio non è riconosciuto.");
  const es = {
    v: 1,
    titolo: testo(v.titolo, 120) || errore("Manca il titolo."),
    consegna: testo(v.consegna, 300),
    scrittura: SCRITTURE[v.scrittura] ? v.scrittura : "maiuscolo",
    tipo,
    gioco: giochiPer(tipo).includes(v.gioco) ? v.gioco : giochiPer(tipo)[0],
    dati: {}
  };
  if (v.materia === "Educazione affettiva") v.materia = "Emozioni"; // nome di prima, per gli esercizi già salvati
  if (MATERIE.includes(v.materia)) es.materia = v.materia;
  // il livello dell'esercizio, da 1 (i primi passi) a 4 (il più difficile): divide la pagina della materia
  if (LIVELLI[v.livello]) es.livello = Number(v.livello);
  // testi o immagini protetti da diritti: si usano solo in classe (art. 70 e 70-bis L. 633/1941),
  // quindi l'esercizio non si pubblica nel catalogo e non si condivide con un link
  if (v.privato) es.privato = true;
  // la spiegazione prima dell'esercizio: un'animazione dell'app, un video libero dell'archivio Wikimedia Commons
  // (solo il nome del file: niente pubblicità) e, se serve, un video di YouTube (solo il codice)
  if (v.scopri && typeof v.scopri === "object") {
    const sc = {};
    if (Object.prototype.hasOwnProperty.call(ANIMAZIONI, v.scopri.animazione)) sc.animazione = v.scopri.animazione;
    if (typeof v.scopri.commons === "string" && /^[^/\\?#<>"]{1,200}\.(webm|ogv|ogg|mp4)$/i.test(v.scopri.commons)) sc.commons = v.scopri.commons;
    if (typeof v.scopri.youtube === "string" && /^[\w-]{11}$/.test(v.scopri.youtube)) sc.youtube = v.scopri.youtube;
    if (sc.animazione || sc.commons || sc.youtube) es.scopri = sc;
  }
  // il periodo dell'esercizio sulla linea del tempo: [da, a] in anni, negativi = avanti Cristo
  if (Array.isArray(v.epoca) && v.epoca.length === 2 && v.epoca.every(Number.isFinite) &&
    v.epoca[0] < v.epoca[1] && v.epoca[0] >= -1e7 && v.epoca[1] <= 3000) es.epoca = v.epoca.map(Math.round);
  if (typeof v.id === "string" && /^[\w-]{1,40}$/.test(v.id)) es.id = v.id;
  const d = v.dati || {};

  if (tipo === "coppie") {
    es.dati.coppie = (Array.isArray(d.coppie) ? d.coppie : [])
      .map(c => Array.isArray(c) ? [elemento(c[0]), elemento(c[1])] : [])
      .filter(c => c[0] && c[1]);
    if (es.dati.coppie.length < 2) errore("Servono almeno 2 coppie complete.");
  }
  if (tipo === "gruppi") {
    es.dati.gruppi = (Array.isArray(d.gruppi) ? d.gruppi : []).map(g => {
      const testa = elemento({ t: g && g.nome, p: g && g.p });
      return testa && { nome: testa.t, p: testa.p, elementi: elementi(g.elementi) };
    }).filter(g => g && g.nome && g.elementi.length);
    if (es.dati.gruppi.length < 2) errore("Servono almeno 2 gruppi con un nome e almeno un elemento.");
    es.dati.gruppi.forEach(g => { if (g.p === undefined) delete g.p; });
  }
  if (tipo === "domande") {
    es.dati.domande = (Array.isArray(d.domande) ? d.domande : []).map(q => ({
      d: elemento(q && q.d), giusta: elemento(q && q.giusta), sbagliate: elementi(q && q.sbagliate)
    })).filter(q => q.d && q.giusta && q.sbagliate.length);
    if (!es.dati.domande.length) errore("Serve almeno una domanda con la risposta giusta e una sbagliata.");
  }
  if (tipo === "sequenza") {
    es.dati.passi = elementi(d.passi);
    if (es.dati.passi.length < 2) errore("Servono almeno 2 passi.");
  }
  if (tipo === "frasi") {
    es.dati.frasi = (Array.isArray(d.frasi) ? d.frasi : []).map(f => testo(f, 300)).filter(f => /\[[^\]]+\]/.test(f));
    es.dati.extra = (Array.isArray(d.extra) ? d.extra : []).map(p => testo(p, 60)).filter(Boolean);
    if (!es.dati.frasi.length) errore("Serve almeno una frase con una parola tra [quadre].");
  }
  if (tipo === "matematica") {
    es.dati.aiuto = d.aiuto === "a-richiesta" ? "a-richiesta" : "sempre";
    const oggetto = elemento(d.oggetto);
    if (oggetto) es.dati.oggetto = oggetto;
    es.dati.esercizi = (Array.isArray(d.esercizi) ? d.esercizi : []).map(esercizioDiMatematica).filter(Boolean);
    if (!es.dati.esercizi.length) errore("Serve almeno un esercizio di matematica completo.");
  }
  if (tipo === "brano") es.dati = brano(d);
  if (tipo === "lettura") {
    es.dati.esercizi = (Array.isArray(d.esercizi) ? d.esercizi : []).map(esercizioDiLettura).filter(Boolean);
    if (!es.dati.esercizi.length) errore("Serve almeno un esercizio di lettura completo.");
  }
  return es;
}

/* ---------- brani da leggere ---------- */

export const LIVELLI = {
  1: "Livello 1 · prime letture",
  2: "Livello 2 · testi brevi",
  3: "Livello 3 · racconti",
  4: "Livello 4 · testi d'autore"
};

function brano(d) {
  const righe = (Array.isArray(d.testo) ? d.testo : []).slice(0, 80).map(r => testo(r, 1500));
  while (righe.length && !righe[0]) righe.shift();
  while (righe.length && !righe[righe.length - 1]) righe.pop();
  if (!righe.length) errore("Manca il testo da leggere.");
  const b = { testo: righe };
  ["autore", "opera", "anno", "nota", "didascalia"].forEach((k, i) => {
    const v = testo(d[k], [80, 140, 20, 300, 200][i]);
    if (v) b[k] = v;
  });
  if (d.poesia) b.poesia = true;
  if (LIVELLI[d.livello]) b.livello = Number(d.livello);
  if (typeof d.f === "string" && /^[a-z0-9-]{1,60}\.(jpg|png|webp)$/.test(d.f)) b.f = d.f;
  else if (picto(d.p)) b.p = picto(d.p);
  b.domande = (Array.isArray(d.domande) ? d.domande : []).map(q => ({
    d: testo(q && q.d, 300),
    giusta: testo(q && q.giusta, 200),
    sbagliate: (Array.isArray(q && q.sbagliate) ? q.sbagliate : []).map(s => testo(s, 200)).filter(Boolean)
  })).filter(q => q.d && q.giusta && q.sbagliate.length);
  if (!b.domande.length) errore("Serve almeno una domanda con la risposta giusta e una sbagliata.");
  return b;
}

/* ---------- lettura ---------- */

export const GENERI_LETTURA = {
  iniziale: { nome: "Con che lettera o sillaba inizia?", spiega: "Si vede l'immagine, la voce dice la parola e si sceglie come inizia." },
  fusione: { nome: "Unisci le lettere", spiega: "Le lettere si avvicinano e si legge la sillaba che formano insieme." },
  parola: { nome: "Componi la parola", spiega: "Si mettono in ordine le sillabe per formare la parola dell'immagine." },
  frase: { nome: "Metti in ordine la frase", spiega: "Si mettono in ordine le parole per formare la frase." },
  leggi: { nome: "Leggi e trova l'immagine", spiega: "Si legge una parola o una frase (la voce non la dice) e si sceglie l'immagine giusta." },
  lampo: { nome: "Lettura lampo", spiega: "La parola si vede solo per un attimo, poi si sceglie quale era tra parole simili. Il tempo si accorcia quando si legge bene e si allunga dopo un errore." },
  suono: { nome: "Suoni e lettere, giro veloce", spiega: "La voce dice una sillaba o una vocale e si tocca quella scritta. Le scelte crescono da 2 a 4 quando si va bene." },
  piramide: { nome: "Piramide di parole", spiega: "La frase cresce di una parola a ogni riga: si legge ogni riga ad alta voce, poi si riconosce la frase intera." }
};

const minuscola = s => s.toLocaleLowerCase("it");
const picto = v => { const p = Number(v); return Number.isInteger(p) && p > 0 && p < 1e7 ? p : undefined; };

function esercizioDiLettura(x, i) {
  if (!x || typeof x !== "object" || !GENERI_LETTURA[x.genere]) return null;
  const inizio = "Esercizio " + (i + 1) + ": ";
  const lista = (v, max) => (Array.isArray(v) ? v : []).map(s => testo(s, max)).filter(Boolean);
  const diverse = (v, giusta) => [...new Set(v.map(minuscola))].filter(a => a !== minuscola(giusta));
  const e = { genere: x.genere };
  if (x.genere === "iniziale") {
    e.p = picto(x.p) || errore(inizio + "serve l'immagine.");
    e.parola = testo(x.parola, 40) || errore(inizio + "manca la parola.");
    e.giusta = testo(x.giusta, 4) || errore(inizio + "manca la risposta giusta.");
    if (!minuscola(e.parola).startsWith(minuscola(e.giusta))) errore(inizio + "«" + e.parola + "» non inizia con «" + e.giusta + "».");
    e.altre = diverse(lista(x.altre, 4), e.giusta);
    if (!e.altre.length) errore(inizio + "serve almeno una risposta sbagliata.");
  }
  if (x.genere === "fusione") {
    e.pezzi = lista(x.pezzi, 3);
    if (e.pezzi.length < 2 || e.pezzi.length > 3) errore(inizio + "servono 2 o 3 lettere da unire.");
    e.giusta = e.pezzi.join("");
    e.altre = diverse(lista(x.altre, 6), e.giusta);
    if (!e.altre.length) errore(inizio + "serve almeno una risposta sbagliata.");
  }
  if (x.genere === "parola" || x.genere === "frase") {
    const parola = x.genere === "parola";
    e.pezzi = lista(x.pezzi, parola ? 8 : 30);
    if (e.pezzi.length < 2 || e.pezzi.length > (parola ? 6 : 10)) errore(inizio + (parola ? "servono da 2 a 6 sillabe." : "servono da 2 a 10 parole."));
    const p = picto(x.p);
    if (p) e.p = p; else if (parola) errore(inizio + "serve l'immagine della parola.");
  }
  if (x.genere === "leggi") {
    e.testo = testo(x.testo, 120) || errore(inizio + "manca la parola o la frase da leggere.");
    e.p = picto(x.p) || errore(inizio + "serve l'immagine giusta.");
    e.altre = [...new Set((Array.isArray(x.altre) ? x.altre : []).map(picto).filter(p => p && p !== e.p))];
    if (!e.altre.length) errore(inizio + "serve almeno un'immagine sbagliata.");
  }
  if (x.genere === "lampo") {
    e.parole = [...new Set(lista(x.parole, 20))];
    if (e.parole.length < 3 || e.parole.length > 20) errore(inizio + "servono da 3 a 20 parole diverse.");
    const ms = Number(x.ms);
    e.ms = Number.isFinite(ms) && ms > 0 ? Math.min(3000, Math.max(300, Math.round(ms))) : 1000;
  }
  if (x.genere === "suono") {
    e.pezzi = [...new Set(lista(x.pezzi, 4).map(minuscola))];
    if (e.pezzi.length < 3 || e.pezzi.length > 30) errore(inizio + "servono da 3 a 30 sillabe o vocali diverse.");
    // una consonante da sola la voce la dice con il suo nome («emme»), non con il suono
    const senza = e.pezzi.find(p => !/[aeiouàèéìíòóùú]/.test(p));
    if (senza) errore(inizio + "«" + senza + "» non ha vocali: la voce direbbe il nome della lettera, non il suono.");
    const q = Math.round(Number(x.quante));
    e.quante = Number.isFinite(q) && q > 0 ? Math.min(20, Math.max(5, q)) : 10;
  }
  if (x.genere === "piramide") {
    e.frase = testo(x.frase, 120) || errore(inizio + "manca la frase.");
    const n = e.frase.split(" ").length;
    if (n < 3 || n > 12) errore(inizio + "la frase deve avere da 3 a 12 parole.");
  }
  return e;
}

/* ---------- matematica con gli oggetti ---------- */

export const MAX_OGGETTI = 60;

export const GENERI = {
  conta:        { nome: "Quanti sono?",          spiega: "Oggetti in file da dieci, da contare." },
  confronta:    { nome: "Di più, di meno, uguali", spiega: "Due gruppi: si mettono gli oggetti in coppia e si vede chi ne ha di più." },
  "prima-dopo": { nome: "Prima e dopo",          spiega: "Il numero che viene prima o dopo, sulla linea dei numeri." },
  decine:       { nome: "Decine e unità",        spiega: "Il numero fatto con le decine (barrette da dieci) e le unità." },
  operazione:   { nome: "Operazione",            spiega: "Un calcolo che si vede con gli oggetti." },
  colonna:      { nome: "In colonna",            spiega: "Addizione o sottrazione in colonna, fino a 999: con i quadrati delle centinaia, le barrette delle decine e i cubetti delle unità si vede il cambio (riporto e prestito)." },
  proprieta:    { nome: "Proprietà",             spiega: "Una proprietà delle operazioni, vista con gli oggetti: lo stesso calcolo fatto in un modo più facile." },
  problema:     { nome: "Problema",              spiega: "Una piccola storia da guardare e capire prima di scegliere l'operazione." },
  retta:        { nome: "La retta dei numeri",   spiega: "Una retta con 11 tacche: la freccia indica un numero da leggere, oppure si tocca la tacca del numero. Alla fine si vedono tutti i salti." },
  blocchi:      { nome: "Blocchi: centinaia, decine, unità", spiega: "Il numero con i quadrati delle centinaia, le barrette delle decine e i cubetti delle unità: da leggere, oppure da costruire con + e −." },
  frazione:     { nome: "Frazione",              spiega: "Un cerchio o una barra divisi in parti uguali: si colorano le parti, oppure si riconosce la frazione colorata." },
  linee:        { nome: "Linee e rette",         spiega: "Una linea disegnata, anche girata: segmento, semiretta o retta; curva, spezzata o mista; rette parallele, incidenti o perpendicolari." },
  angolo:       { nome: "Angolo",                spiega: "Un angolo da riconoscere: acuto, retto, ottuso o piatto. Alla fine si confronta con l'angolo campione." },
  simmetria:    { nome: "Simmetria",             spiega: "Una figura a quadretti a sinistra dell'asse: si colora a destra la parte simmetrica." },
  perimetro:    { nome: "Perimetro",             spiega: "Un rettangolo sul quaderno a quadretti: quanto misura il contorno? Alla fine si conta il giro insieme." },
  barre:        { nome: "Problema con le barre", spiega: "Si legge il problema, si sceglie il disegno a barre che lo racconta, poi l'operazione e il risultato." },
  veloce:       { nome: "Calcolo veloce",        spiega: "Un giro di conti da imparare a memoria, uno dopo l'altro. Il tempo c'è solo se lo metti tu." },
  divisione:    { nome: "Divisione in colonna",  spiega: "La divisione in colonna, un passo alla volta: quante volte ci sta, il prodotto sotto, il resto, poi si abbassa la cifra dopo. Anche con il resto." },
  moltiplica:   { nome: "Moltiplicazione in colonna", spiega: "La moltiplicazione in colonna, cifra per cifra, con il riporto. Con il secondo fattore di due cifre si fanno due righe e si sommano." },
  fai10:        { nome: "Fare 10 (la ciliegina)", spiega: "Come nei libri giapponesi. Addizione: all'8 quanto manca per fare 10? Si arriva a 10, poi si aggiunge il resto. Sottrazione: il 13 è 10 e 3; si toglie dal 10, poi si aggiungono le unità." },
  salti:        { nome: "Linea vuota dei salti", spiega: "Si segnano solo i numeri che servono: prima le decine, poi le unità. La sottrazione si può fare anche contando in avanti." },
  flash:        { nome: "A colpo d'occhio",      spiega: "Il pallottoliere a due file da 10 si vede per un momento: quante palline erano? I gruppi da 5 aiutano a vederle senza contare." },
  famiglia:     { nome: "Famiglia di fatti",     spiega: "Tre numeri, quattro operazioni: per esempio 8 + 5, 5 + 8, 13 − 5, 13 − 8." },
  logica:       { nome: "Logica senza parole",   spiega: "Figure e colori: che cosa viene dopo nella sequenza, oppure quale non c'entra. Non serve leggere." }
};

export const SCHEMI_BARRE = { unione: "Si mettono insieme due parti: quanto fa il tutto?", parte: "Si conosce il tutto e una parte: quanto è l'altra?",
  confronto: "Si confrontano due quantità: quanto di più?", gruppi: "Gruppi uguali: quanto fa in tutto?", ripartizione: "Il tutto diviso in parti uguali: quanto è una parte?" };
export const FATTI = { "amici-10": "Gli amici del 10", "amici-100": "Gli amici del 100", doppi: "Il doppio", meta: "La metà", "piu-meno-10": "Più 10 e meno 10",
  "piu-meno-100": "Più 100 e meno 100", "entro-20": "Più e meno entro 20", tabelline: "Le tabelline", divisioni: "Le divisioni delle tabelline" };

export const LINEE = { segmento: "segmento", semiretta: "semiretta", retta: "retta", curva: "linea curva", spezzata: "linea spezzata",
  mista: "linea mista", parallele: "rette parallele", incidenti: "rette incidenti", perpendicolari: "rette perpendicolari" };
const giro = v => Math.max(-90, Math.min(90, Math.round(Number(v) || 0)));

export const PASSI_RETTA = [1, 2, 5, 10, 20, 25, 50, 100];

export const OPERAZIONI = { "+": "+", "-": "−", "x": "×", ":": ":" };

// In un problema l'operazione nasce da ciò che succede, non dalle parole del testo.
// a e b: unione/aggiunta/togliere/confronto = due quantità; gruppi = quanti gruppi e quanti in ognuno;
// ripartizione = quanti oggetti e tra quante parti; contenenza = quanti oggetti e quanti in ogni gruppo.
export const SCHEMI = {
  unione:       { op: "+", nome: "Si mettono insieme due gruppi" },
  aggiunta:     { op: "+", nome: "Ne arrivano altri" },
  togliere:     { op: "-", nome: "Ne vanno via alcuni" },
  confronto:    { op: "-", nome: "Si confrontano due gruppi" },
  gruppi:       { op: "x", nome: "Ci sono gruppi tutti uguali" },
  ripartizione: { op: ":", nome: "Si dividono in parti uguali" },
  contenenza:   { op: ":", nome: "Si fanno gruppi uguali e si contano i gruppi" }
};

// Le proprietà delle operazioni. I numeri di ogni esercizio:
// commutativa: a e b, che si scambiano; associativa: a, b, c, e una delle due coppie vicine fa 10, 20, 30… (si fa prima quella);
// dissociativa dell'addizione: a + b, e b si spezza in c + (b − c), oppure, senza c, nel pezzo che porta a alla decina dopo;
// invariantiva: a − b, e c si aggiunge (o si toglie, se è negativo) a tutti e due, così b diventa tondo;
// dissociativa della moltiplicazione: a × b, e b si spezza in c × (b : c); distributiva: a × b, e b si spezza in c + (b − c),
// oppure, se c è più grande di b, in c − (c − b) (per esempio × 9 = × 10 − × 1).
export const PROPRIETA = {
  "commutativa-addizione":       { op: "+", voce: "Commutativa dell'addizione", nome: "Proprietà commutativa",
    regola: "se cambio l'ordine dei numeri, il risultato non cambia." },
  "associativa-addizione":       { op: "+", voce: "Associativa dell'addizione", nome: "Proprietà associativa",
    regola: "se sommo prima due numeri vicini, il risultato non cambia." },
  "dissociativa-addizione":      { op: "+", voce: "Dissociativa dell'addizione", nome: "Proprietà dissociativa",
    regola: "se spezzo un numero in due parti, il risultato non cambia." },
  "invariantiva-sottrazione":    { op: "-", voce: "Invariantiva della sottrazione", nome: "Proprietà invariantiva",
    regola: "se aggiungo o tolgo lo stesso numero a tutti e due i numeri, il risultato non cambia." },
  "commutativa-moltiplicazione": { op: "x", voce: "Commutativa della moltiplicazione", nome: "Proprietà commutativa",
    regola: "se cambio l'ordine dei numeri, il risultato non cambia." },
  "associativa-moltiplicazione": { op: "x", voce: "Associativa della moltiplicazione", nome: "Proprietà associativa",
    regola: "se moltiplico prima due numeri vicini, il risultato non cambia." },
  "dissociativa-moltiplicazione": { op: "x", voce: "Dissociativa della moltiplicazione", nome: "Proprietà dissociativa",
    regola: "se spezzo un numero in una moltiplicazione, il risultato non cambia." },
  "distributiva-moltiplicazione": { op: "x", voce: "Distributiva della moltiplicazione", nome: "Proprietà distributiva",
    regola: "se spezzo un numero in un'addizione (o in una sottrazione), moltiplico ogni parte e poi sommo (o sottraggo), il risultato non cambia." }
};

function controllaProprieta(x, a, b, c, no) {
  const intero = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
  const tondo = n => n > 0 && n % 10 === 0;
  if (!intero(a, 1, 60) || !intero(b, 1, 60)) no("i numeri vanno da 1 a 60.");
  if (x === "commutativa-addizione" && a + b > MAX_OGGETTI) no("con più di " + MAX_OGGETTI + " oggetti non si vedono bene.");
  if (x === "associativa-addizione") {
    if (!intero(c, 1, 60) || a + b + c > MAX_OGGETTI) no("servono tre numeri, in tutto al massimo " + MAX_OGGETTI + ".");
    if (tondo(a + b) === tondo(b + c)) no("una sola delle due coppie vicine (il primo col secondo, o il secondo col terzo) deve fare 10, 20, 30…");
  }
  if (x === "dissociativa-addizione") {
    if (c === undefined) {
      if (a % 10 === 0) no("il primo numero non deve essere già tondo.");
      if (a % 10 + b <= 10) no("il secondo numero deve superare la decina dopo il primo.");
    } else if (!Number.isInteger(c) || c < 1 || c >= b) no("il pezzo in cui si spezza il secondo numero va da 1 a " + (b - 1) + ".");
    if (a + b > MAX_OGGETTI) no("con più di " + MAX_OGGETTI + " oggetti non si vedono bene.");
  }
  if (x === "invariantiva-sottrazione") {
    if (b > a) no("il secondo numero non può essere più grande del primo.");
    if (!Number.isInteger(c) || c === 0 || Math.abs(c) > 9) no("il numero da aggiungere (o da togliere, col meno) va da 1 a 9.");
    if (!tondo(b + c)) no("aggiungendo o togliendo, il secondo numero deve diventare tondo (10, 20, 30…).");
    if (a + c > 40) no("al massimo 40 nella prima fila.");
  }
  if (x === "commutativa-moltiplicazione" && (a > 10 || b > 10)) no("al massimo 10 righe da 10.");
  if (x === "associativa-moltiplicazione") {
    if (!intero(c, 1, 10) || a > 10 || b > 10 || a * b * c > MAX_OGGETTI) no("servono tre numeri fino a 10, che moltiplicati fanno al massimo " + MAX_OGGETTI + ".");
    if (tondo(a * b) === tondo(b * c)) no("una sola delle due coppie vicine deve fare 10, 20, 30…");
  }
  if (x === "dissociativa-moltiplicazione") {
    if (a > 10 || b > 10 || a * b > MAX_OGGETTI) no("numeri fino a 10, che moltiplicati fanno al massimo " + MAX_OGGETTI + ".");
    if (!Number.isInteger(c) || c < 2 || c >= b || b % c !== 0) no("il secondo numero si deve spezzare in una moltiplicazione: il pezzo deve starci un numero esatto di volte.");
  }
  if (x === "distributiva-moltiplicazione") {
    if (a > 10 || b > 20 || a * Math.max(b, c || 0) > 100) no("al massimo 10 righe da 20, e al massimo 100 oggetti.");
    if (!Number.isInteger(c) || c < 1 || c === b || c > 20) no("il pezzo in cui si spezza il secondo numero va da 1 a 20, diverso dal numero.");
  }
}

export function risultato(op, a, b) {
  return op === "+" ? a + b : op === "-" ? a - b : op === "x" ? a * b : a / b;
}

function controllaConti(op, a, b, schema, inizio) {
  const no = msg => errore(inizio + msg);
  if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b < 0) no("servono due numeri interi.");
  if (op === "+" && a + b > MAX_OGGETTI) no("con più di " + MAX_OGGETTI + " oggetti non si vedono bene.");
  if (op === "-" && (b > a || a > MAX_OGGETTI)) no("il secondo numero non può essere più grande del primo, e al massimo " + MAX_OGGETTI + ".");
  // le tabelline arrivano fino a 10 × 10: per le moltiplicazioni gli oggetti possono essere fino a 100
  if (op === "x" && (a < 1 || b < 1 || a > 10 || b > 10)) no("al massimo 10 righe (o gruppi) da 10.");
  if (op === ":" && (b < 1 || a < 1 || a > MAX_OGGETTI || a % b !== 0)) no("il primo numero deve dividersi per il secondo senza resto, al massimo " + MAX_OGGETTI + ".");
  if (op === ":" && schema !== "contenenza" && b > 10) no("si divide al massimo in 10 parti.");
  if (schema === "contenenza" && a / b > 12) no("al massimo 12 gruppi.");
  if (schema === "confronto" && a > 30) no("per confrontare, al massimo 30 per gruppo.");
}

function esercizioDiMatematica(x, i) {
  if (!x || !GENERI[x.genere]) return null;
  const inizio = "Esercizio " + (i + 1) + ": ";
  const a = Number(x.a);
  const b = Number(x.b);
  const m = { genere: x.genere, a };
  if (x.genere === "conta" && !(Number.isInteger(a) && a >= 1 && a <= MAX_OGGETTI)) errore(inizio + "il numero va da 1 a " + MAX_OGGETTI + ".");
  if (x.genere === "confronta") {
    if (!(Number.isInteger(a) && Number.isInteger(b) && a >= 0 && b >= 0 && a <= 30 && b <= 30)) errore(inizio + "i due numeri vanno da 0 a 30.");
    m.b = b;
  }
  if (x.genere === "prima-dopo" || x.genere === "decine") {
    if (!(Number.isInteger(a) && a >= 1 && a <= 99)) errore(inizio + "il numero va da 1 a 99.");
    if (x.genere === "prima-dopo") m.verso = x.verso === "prima" ? "prima" : "dopo";
  }
  if (x.genere === "operazione") {
    m.op = OPERAZIONI[x.op] ? x.op : errore(inizio + "scegli l'operazione.");
    m.b = b;
    controllaConti(m.op, a, b, null, inizio);
  }
  if (x.genere === "colonna") {
    m.op = x.op === "-" ? "-" : x.op === "+" ? "+" : errore(inizio + "in colonna: addizione o sottrazione.");
    m.b = b;
    if (!Number.isInteger(a) || !Number.isInteger(b) || a < 1 || b < 1 || a > 999 || b > 999) errore(inizio + "i due numeri vanno da 1 a 999.");
    if (m.op === "+" && a + b > 999) errore(inizio + "il risultato deve stare entro 999.");
    if (m.op === "-" && b > a) errore(inizio + "il secondo numero non può essere più grande del primo.");
  }
  if (x.genere === "proprieta") {
    m.prop = PROPRIETA[x.prop] ? x.prop : errore(inizio + "scegli la proprietà.");
    m.b = b;
    const facoltativo = m.prop === "dissociativa-addizione" && (x.c === undefined || x.c === null || x.c === "");
    const c = facoltativo ? undefined : Number(x.c);
    if (["associativa-addizione", "dissociativa-addizione", "invariantiva-sottrazione", "associativa-moltiplicazione",
      "dissociativa-moltiplicazione", "distributiva-moltiplicazione"].includes(m.prop) && c !== undefined) m.c = c;
    controllaProprieta(m.prop, a, b, c, msg => errore(inizio + msg));
  }
  if (x.genere === "retta") {
    const passo = Number(x.passo);
    const da = Number(x.da || 0);
    if (!PASSI_RETTA.includes(passo)) errore(inizio + "ogni tacca vale 1, 2, 5, 10, 20, 25, 50 o 100.");
    if (!(Number.isInteger(da) && da >= 0 && da + 10 * passo <= 1000)) errore(inizio + "la retta parte da 0 o da un numero intero, e arriva al massimo a 1000.");
    if (!(Number.isInteger(a) && a >= da && a <= da + 10 * passo && (a - da) % passo === 0)) {
      errore(inizio + "il numero deve stare su una tacca, tra " + da + " e " + (da + 10 * passo) + ".");
    }
    Object.assign(m, { passo, da, modo: x.modo === "trova" ? "trova" : "leggi" });
  }
  if (x.genere === "blocchi") {
    if (!(Number.isInteger(a) && a >= 1 && a <= 999)) errore(inizio + "il numero va da 1 a 999.");
    m.modo = x.modo === "costruisci" ? "costruisci" : "leggi";
  }
  if (x.genere === "frazione") {
    if (!(Number.isInteger(b) && b >= 2 && b <= 12)) errore(inizio + "le parti uguali vanno da 2 a 12.");
    if (!(Number.isInteger(a) && a >= 1 && a <= b)) errore(inizio + "le parti colorate vanno da 1 al numero delle parti.");
    Object.assign(m, { b, forma: x.forma === "barra" ? "barra" : "cerchio", modo: x.modo === "colora" ? "colora" : "leggi" });
  }
  if (x.genere === "linee") {
    delete m.a;
    m.cosa = LINEE[x.cosa] ? x.cosa : errore(inizio + "scegli la linea da disegnare.");
    m.giro = giro(x.giro);
  }
  if (x.genere === "angolo") {
    // lontano dal retto, perché si veda bene senza goniometro
    if (!(Number.isInteger(a) && ((a >= 10 && a <= 75) || a === 90 || (a >= 105 && a <= 170) || a === 180))) {
      errore(inizio + "l'angolo: da 10 a 75 gradi (acuto), 90 (retto), da 105 a 170 (ottuso) o 180 (piatto).");
    }
    m.giro = giro(x.giro);
  }
  if (x.genere === "simmetria") {
    delete m.a;
    const buone = (Array.isArray(x.celle) ? x.celle : []).filter(c => Array.isArray(c) && [0, 1].every(k => Number.isInteger(c[k])) &&
      c[0] >= 0 && c[0] < 6 && c[1] >= 0 && c[1] < 4);
    m.celle = [...new Map(buone.map(c => [c[0] + "," + c[1], [c[0], c[1]]])).values()];
    if (m.celle.length < 2 || m.celle.length > 16) errore(inizio + "colora da 2 a 16 quadretti a sinistra dell'asse.");
  }
  if (x.genere === "perimetro") {
    if (!(Number.isInteger(a) && a >= 1 && a <= 10 && Number.isInteger(b) && b >= 1 && b <= 6)) errore(inizio + "il rettangolo: base da 1 a 10 quadretti, altezza da 1 a 6.");
    m.b = b;
  }
  if (x.genere === "barre") {
    m.schema = SCHEMI_BARRE[x.schema] ? x.schema : errore(inizio + "scegli che cosa succede nel problema.");
    m.b = b;
    if (!(Number.isInteger(a) && Number.isInteger(b) && a >= 1 && b >= 1 && a <= 9999 && b <= 9999)) errore(inizio + "servono due numeri interi, fino a 9999.");
    if ((m.schema === "parte" || m.schema === "confronto") && b >= a) errore(inizio + "il primo numero deve essere più grande del secondo.");
    if (m.schema === "unione" && a + b > 9999) errore(inizio + "il tutto deve stare entro 9999.");
    if (m.schema === "gruppi" && (a < 2 || a > 10)) errore(inizio + "da 2 a 10 gruppi uguali.");
    if (m.schema === "ripartizione" && (b < 2 || b > 10 || a % b !== 0)) errore(inizio + "si divide in 2-10 parti uguali, senza resto.");
    m.testo = (Array.isArray(x.testo) ? x.testo : []).map(t => testo(t, 200)).filter(Boolean).slice(0, 4);
    if (!m.testo.length) errore(inizio + "manca il testo del problema.");
    const risposta = testo(x.risposta, 200);
    if (risposta) m.risposta = risposta;
  }
  if (x.genere === "divisione") {
    if (!(Number.isInteger(a) && Number.isInteger(b) && b >= 2 && b <= 9 && a >= b && a <= 999)) errore(inizio + "il dividendo va da 2 a 999, il divisore da 2 a 9 (e non più grande del dividendo).");
    m.b = b;
  }
  if (x.genere === "moltiplica") {
    if (!(Number.isInteger(a) && Number.isInteger(b) && a >= 2 && a <= 999 && b >= 2 && b <= 99)) errore(inizio + "il primo fattore va da 2 a 999, il secondo da 2 a 99.");
    if (b >= 10 && a > 99) errore(inizio + "con il secondo fattore di due cifre, il primo arriva a 99.");
    m.b = b;
  }
  if (x.genere === "fai10") {
    m.op = x.op === "-" ? "-" : "+";
    m.b = b;
    if (m.op === "+" && !(Number.isInteger(a) && Number.isInteger(b) && a >= 2 && a <= 9 && b >= 2 && b <= 9 && a + b > 10)) errore(inizio + "due numeri da 2 a 9 che insieme superano 10 (per esempio 8 + 5).");
    if (m.op === "-" && !(Number.isInteger(a) && Number.isInteger(b) && a >= 11 && a <= 18 && b >= 2 && b <= 9 && a - b < 10)) errore(inizio + "un numero da 11 a 18 e uno da 2 a 9, che scende sotto il 10 (per esempio 13 − 5).");
  }
  if (x.genere === "salti") {
    m.op = ["+", "-", "differenza"].includes(x.op) ? x.op : "+";
    m.b = b;
    if (!(Number.isInteger(a) && Number.isInteger(b) && a >= 0 && b >= 1 && a <= 100 && b <= 100)) errore(inizio + "numeri da 0 a 100.");
    if (m.op === "+" && a + b > 100) errore(inizio + "il risultato deve stare entro 100.");
    if (m.op !== "+" && b >= a) errore(inizio + "il secondo numero deve essere più piccolo del primo.");
  }
  if (x.genere === "flash") {
    if (!(Number.isInteger(a) && a >= 1 && a <= 20)) errore(inizio + "da 1 a 20 palline.");
    m.secondi = Math.max(1, Math.min(5, Math.round(Number(x.secondi) || 2)));
  }
  if (x.genere === "famiglia") {
    m.op = x.op === "x" ? "x" : "+";
    m.b = b;
    if (!(Number.isInteger(a) && Number.isInteger(b) && a >= 1 && b >= 1)) errore(inizio + "servono due numeri interi.");
    if (m.op === "+" && a + b > 100) errore(inizio + "la somma deve stare entro 100.");
    if (m.op === "x" && (a > 10 || b > 10)) errore(inizio + "numeri fino a 10, come nelle tabelline.");
  }
  if (x.genere === "veloce") {
    delete m.a;
    m.fatto = FATTI[x.fatto] ? x.fatto : errore(inizio + "scegli i conti.");
    m.quante = Math.max(3, Math.min(20, Math.round(Number(x.quante) || 10)));
    const t = Math.round(Number(x.tempo) || 0);
    if (t > 0) m.tempo = Math.max(10, Math.min(300, t));
    const n = Number(x.n);
    if ((m.fatto === "tabelline" || m.fatto === "divisioni") && Number.isInteger(n) && n >= 2 && n <= 10) m.n = n;
  }
  if (x.genere === "logica") {
    delete m.a;
    m.prova = x.prova === "intruso" ? "intruso" : "sequenza";
    m.per = x.per === "colore" ? "colore" : "forma";
    if (m.prova === "sequenza") m.schema = ["AB", "AAB", "ABB", "ABC", "AABB"].includes(x.schema) ? x.schema : "AB";
  }
  if (x.genere === "problema") {
    m.schema = SCHEMI[x.schema] ? x.schema : errore(inizio + "scegli che cosa succede nel problema.");
    m.b = b;
    controllaConti(SCHEMI[m.schema].op, a, b, m.schema, inizio);
    if (m.schema === "confronto" && b > a) errore(inizio + "nel confronto il primo gruppo è quello più grande.");
    m.testo = (Array.isArray(x.testo) ? x.testo : []).map(t => testo(t, 200)).filter(Boolean).slice(0, 4);
    if (!m.testo.length) errore(inizio + "manca il testo del problema.");
    const oggetto = elemento(x.oggetto);
    const contenitore = elemento(x.contenitore);
    const risposta = testo(x.risposta, 200);
    if (oggetto) m.oggetto = oggetto;
    if (contenitore) m.contenitore = contenitore;
    if (risposta) m.risposta = risposta;
  }
  return m;
}

// Motivi del menu «Segnala». «nascondi»: subito, dopo le segnalazioni (1 insegnante o 3 anonime), oppure mai
// (in quel caso la segnalazione arriva solo all'autore, perché corregga).
export const MOTIVI = {
  "inappropriato":  { nome: "Contenuto non adatto ai bambini", nascondi: "conta" },
  "dati-personali": { nome: "Contiene nomi o foto di alunni", nascondi: "subito" },
  "diritto-autore": { nome: "Copia materiale protetto (libri, immagini, testi)", nascondi: "conta" },
  "errore":         { nome: "Una risposta è sbagliata", nascondi: "mai" },
  "non-funziona":   { nome: "Un'immagine o una parte non funziona", nascondi: "mai" }
};
