// Le PAROLE NUOVE delle spiegazioni: si toccano ed esce il significato, letto ad alta voce.
// Ogni voce: le forme da riconoscere, il significato in una frase corta, un esempio.
// Con «in» la parola vale solo in quelle spiegazioni (perché altrove vuol dire un'altra cosa).

import { el, pulsanteVoce } from "./ui.js";
import { parla, zitto } from "./voce.js";
import { impostazioni } from "./impostazioni.js";

const VOCI = [
  // storia
  ["storico", ["storico"], "È chi studia il passato.", "Lo storico legge documenti antichi per capire come vivevano le persone."],
  ["fonte", ["fonti orali", "fonti scritte", "fonti", "fonte"], "È una traccia del passato.", "Un vaso antico, una lettera e il racconto di un nonno sono fonti."],
  ["archeologo", ["archeologo"], "È chi scava nella terra per cercare le cose del passato.", "L'archeologo trova vasi, monete e muri antichi."],
  ["paleontologo", ["paleontologo"], "È chi studia i fossili.", "Il paleontologo pulisce un fossile con il pennello."],
  ["geologo", ["geologo"], "È chi studia le rocce e la Terra.", "Il geologo capisce quanto è antica una roccia."],
  ["antropologo", ["antropologo"], "È chi studia l'essere umano e il suo modo di vivere.", "L'antropologo studia le ossa dei primi uomini."],
  ["archivio", ["archivi", "archivio"], "È il posto dove si conservano i documenti.", "Nell'archivio del Comune ci sono carte molto vecchie."],
  ["documento", ["documenti", "documento"], "È una carta scritta che ci dà delle informazioni.", "La carta d'identità è un documento."],
  ["reperto", ["reperti", "reperto"], "È una cosa antica ritrovata.", "Nel museo ci sono i reperti, come i vasi e le monete."],
  ["carta geostorica", ["carta geostorica"], "È una carta geografica che mostra dove sono successi i fatti del passato.", "Sulla carta geostorica vedo dove sono stati trovati i primi ominidi."],
  ["linea del tempo", ["linea del tempo"], "È una linea che mette i fatti in ordine, dal più antico al più vicino a noi.", "Sulla mia linea del tempo c'è prima la nascita e poi la scuola."],
  ["fossile", ["fossili", "fossile"], "È il resto, o la traccia, di un essere vivente di tantissimo tempo fa, conservato nella roccia.", "Una conchiglia diventata pietra è un fossile."],
  ["sedimenti", ["sedimenti"], "Sono fango, sabbia e sassolini che si posano uno sull'altro.", "In fondo al mare i sedimenti formano tanti strati."],
  ["minerali", ["minerali"], "Sono le sostanze che formano le rocce.", "Anche il sale è un minerale."],
  ["trilobite", ["trilobiti", "trilobite"], "È un animale del mare che oggi non esiste più.", "I trilobiti avevano un guscio duro diviso in tre parti."],
  ["secolo", ["secolo", "secoli"], "Sono cento anni.", "Un secolo è molto più lungo di un anno."],
  ["millennio", ["millennio", "millenni"], "Sono mille anni.", "In un millennio ci sono dieci secoli."],
  ["preistorico", ["preistorici", "preistorico"], "È del tempo prima che fosse inventata la scrittura.", "Gli uomini preistorici dipingevano nelle caverne."],
  ["magma", ["magma"], "È roccia così calda che è fusa, cioè liquida.", "Dentro il vulcano c'è il magma."],
  ["meteorite", ["meteoriti", "meteorite"], "È un sasso che arriva dallo spazio e cade sulla Terra.", "Un meteorite può fare un grande buco nel terreno."],
  ["atmosfera", ["atmosfera"], "Sono i gas che avvolgono la Terra.", "L'aria che respiriamo fa parte dell'atmosfera."],
  ["cellula", ["cellule", "cellula"], "È la parte più piccola di un essere vivente.", "Il nostro corpo è fatto di tantissime cellule."],
  ["membrana", ["membrana"], "È la pelle sottilissima della cellula.", "La membrana chiude la cellula come un sacchetto."],
  ["unicellulare", ["unicellulari", "unicellulare"], "È un essere vivente fatto di una sola cellula.", "I batteri sono unicellulari."],
  ["pluricellulare", ["pluricellulari", "pluricellulare"], "È un essere vivente fatto di tante cellule.", "Un gatto è pluricellulare."],
  ["ossigeno", ["ossigeno"], "È il gas dell'aria che ci serve per respirare.", "Le piante producono ossigeno."],
  ["evoluzione", ["evoluzione"], "È il cambiamento degli esseri viventi, piano piano, in tantissimo tempo.", "Con l'evoluzione sono nati animali sempre diversi."],
  ["primati", ["primati", "primate"], "Sono un gruppo di mammiferi: ne fanno parte le scimmie e anche l'essere umano.", "I primati hanno mani che afferrano."],
  ["estinto", ["estinti", "estinto", "estinzione", "si estinguono"], "È estinto un essere vivente che non esiste più sulla Terra.", "I dinosauri più famosi sono estinti."],
  ["nomade", ["nomadi", "nomade"], "È chi non ha una casa fissa e si sposta.", "I nomadi seguivano gli animali da cacciare."],
  ["sedentario", ["sedentari", "sedentario"], "È chi vive sempre nello stesso posto.", "I sedentari costruivano villaggi."],
  ["Paleolitico", ["Paleolitico"], "È l'età della pietra antica, cioè scheggiata.", "Nel Paleolitico gli uomini cacciavano."],
  ["Neolitico", ["Neolitico"], "È l'età della pietra nuova, cioè levigata.", "Nel Neolitico nasce l'agricoltura."],
  ["erbivoro", ["erbivori", "erbivoro"], "È un animale che mangia piante.", "La mucca è un erbivoro."],
  ["carnivoro", ["carnivori", "carnivoro"], "È un animale che mangia altri animali.", "Il leone è un carnivoro."],
  // scienze
  ["scienziato", ["scienziati", "scienziato"], "È chi studia la natura e fa esperimenti.", "Lo scienziato controlla se le sue idee sono vere."],
  ["botanico", ["botanico"], "È chi studia le piante.", "Il botanico conosce i fiori e gli alberi."],
  ["zoologo", ["zoologo"], "È chi studia gli animali.", "Lo zoologo osserva come vivono i lupi."],
  ["chimico", ["chimico"], "È chi studia di che cosa sono fatte le sostanze.", "Il chimico mescola e controlla che cosa succede."],
  ["astronomo", ["astronomo"], "È chi studia le stelle e i pianeti.", "L'astronomo guarda il cielo con il telescopio."],
  ["microscopio", ["microscopio"], "È lo strumento che fa vedere grandi le cose piccolissime.", "Con il microscopio vedo le cellule."],
  ["cilindro graduato", ["cilindro graduato"], "È un tubo di vetro con le tacche, per misurare i liquidi.", "Verso l'acqua nel cilindro graduato e leggo quanta ce n'è."],
  ["metodo scientifico", ["metodo scientifico"], "È l'ordine che lo scienziato segue per scoprire se una cosa è vera.", "Osservo, faccio un'ipotesi, provo con un esperimento e concludo."],
  ["osservazione", ["osservazione"], "È guardare con attenzione, con tutti i sensi.", "Guardo il ghiaccio e vedo che diventa acqua: è un'osservazione."],
  ["ipotesi", ["ipotesi"], "È una risposta possibile, che devo ancora provare.", "Forse la pianta è secca perché non ha acqua: è un'ipotesi."],
  ["esperimento", ["esperimenti", "esperimento"], "È una prova per vedere se l'ipotesi è giusta.", "Do l'acqua alla pianta e guardo che cosa succede."],
  ["conclusione", ["conclusione"], "È quello che ho capito alla fine.", "La pianta sta meglio: le serviva l'acqua."],
  ["sostanza", ["sostanze", "sostanza"], "È quello di cui sono fatte le cose.", "L'acqua, il sale e il ferro sono sostanze."],
  ["miscuglio", ["miscugli", "miscuglio"], "Sono due o più sostanze messe insieme.", "Acqua e sale insieme sono un miscuglio."],
  ["omogeneo", ["omogenei", "omogeneo"], "È un miscuglio tutto uguale: le parti non si distinguono.", "Nell'acqua zuccherata non vedo più lo zucchero."],
  ["eterogeneo", ["eterogenei", "eterogeneo"], "È un miscuglio dove vedo le parti diverse.", "Nell'insalata vedo il pomodoro e la lattuga."],
  ["soluzione", ["soluzione"], "È un miscuglio omogeneo, come una sostanza sciolta nell'acqua.", "L'acqua con lo zucchero sciolto è una soluzione.", ["miscugli"]],
  ["sciolto", ["si scioglie", "sciolto", "scioglie"], "Diviso in pezzetti così piccoli che non si vedono più.", "Lo zucchero si è sciolto nel tè.", ["miscugli", "metodo-scientifico"]],
  ["filtro", ["filtro"], "Lascia passare il liquido e ferma i pezzetti.", "Il filtro del tè ferma le foglie."],
  ["evaporare", ["evaporare", "evapora"], "Diventare vapore e andare nell'aria.", "I panni stesi si asciugano perché l'acqua evapora."],
  ["vapore", ["vapore"], "È l'acqua quando diventa un gas.", "Dal mare sale il vapore, e non si vede."],
  ["particelle", ["particelle"], "Sono pezzetti piccolissimi di una sostanza.", "L'acqua è fatta di particelle che non si vedono."],
  ["recipiente", ["recipiente"], "È un oggetto che contiene qualcosa.", "Il bicchiere e la bottiglia sono recipienti."],
  ["germoglia", ["germoglia", "germogliare"], "Il seme comincia a crescere e diventa una piantina.", "Il fagiolo germoglia nel cotone bagnato."],
  ["galassia", ["galassie", "galassia"], "È un gruppo grandissimo di stelle.", "La nostra galassia si chiama Via Lattea."],
  ["orbita", ["orbita", "orbite"], "È la strada che un pianeta fa intorno al Sole.", "La Terra percorre la sua orbita in un anno."],
  // italiano
  ["mito", ["miti", "mito"], "È un racconto antichissimo che spiega con la fantasia l'origine di una cosa.", "Il mito di Persefone spiega perché ci sono le stagioni."],
  ["favola", ["favole", "favola"], "È un racconto breve, con animali che parlano, che insegna qualcosa.", "La lepre e la tartaruga è una favola."],
  ["morale", ["morale"], "È l'insegnamento alla fine della favola.", "Chi va piano va sano e va lontano: è una morale."],
  ["origine", ["origine"], "È il modo in cui una cosa è cominciata.", "L'origine del fiume è in montagna.", ["mito"]],
  ["vocale", ["vocali", "vocale"], "È una di queste lettere: A, E, I, O, U.", "La parola ape comincia con una vocale."],
  ["consonante", ["consonanti", "consonante"], "È una lettera che non è una vocale, come B, L o T.", "La parola cane comincia con una consonante."],
  ["sillaba", ["sillabe", "sillaba"], "È un pezzetto di parola che si dice con una voce sola.", "Ca-sa ha due sillabe."],
  ["eroe", ["eroi", "eroe"], "È una persona coraggiosa che fa cose straordinarie.", "Ercole è un eroe dei miti."],
  ["divinità", ["divinità", "dèi", "dea"], "Sono gli esseri potenti in cui credevano i popoli antichi.", "Per i Greci, Zeus era il re degli dèi."],
  ["straordinario", ["straordinari", "straordinario"], "È fuori dal normale, speciale.", "Volare senza ali è un potere straordinario."],
  ["verbo", ["verbi", "verbo"], "È la parola che dice che cosa si fa o che cosa succede.", "Corro, mangia, dormiamo sono verbi."],
  ["passato", ["passato"], "È il tempo che c'è già stato.", "Ieri è passato.", ["tempi-verbo", "storico"]],
  ["presente", ["presente"], "È il tempo di adesso.", "Adesso leggo: è presente.", ["tempi-verbo"]],
  ["futuro", ["futuro"], "È il tempo che deve ancora arrivare.", "Domani andrò al mare: è futuro.", ["tempi-verbo"]],
  ["articolo", ["articoli", "articolo"], "È la parolina davanti al nome.", "Il, lo, la, i, gli, le, un, una sono articoli."],
  ["aggettivo", ["aggettivi", "aggettivo"], "È la parola che dice com'è una cosa.", "Alto, rosso, simpatico sono aggettivi."],
  ["soggetto", ["soggetto"], "Dice chi fa l'azione, o di chi si parla.", "Il cane dorme: il cane è il soggetto."],
  ["predicato", ["predicato"], "Dice che cosa fa il soggetto, o com'è.", "Il cane dorme: dorme è il predicato."],
  // matematica
  ["unità", ["unità"], "Sono i numeri presi uno per uno.", "Nel numero 25 le unità sono 5.", ["valore-posizionale", "cambio", "riporto", "prestito", "confronto-numeri", "moltiplicazione-due-cifre", "moltiplicazione-colonna"]],
  ["decina", ["decine", "decina"], "È un gruppo da 10.", "Dieci dita sono una decina."],
  ["centinaio", ["centinaia", "centinaio"], "È un gruppo da 100.", "In 300 ci sono 3 centinaia."],
  ["cifra", ["cifre", "cifra"], "È ognuno dei segni con cui scriviamo i numeri.", "Il numero 348 ha tre cifre: 3, 4 e 8."],
  ["confrontare", ["confrontare", "confronto"], "Guardare due cose insieme per vedere che cosa cambia.", "Confronto due numeri per sapere qual è il più grande.", ["confronto-numeri"]],
  ["dati", ["dati"], "Sono i numeri e le informazioni che il problema ci dà.", "Ho 5 mele e 3 pere: 5 e 3 sono i dati.", ["risolvere-problemi"]],
  ["operazione", ["operazione"], "È il calcolo da fare: addizione, sottrazione, moltiplicazione o divisione.", "5 + 3 è un'operazione."],
  ["addizione", ["addizione", "addizioni"], "È il calcolo con il segno +, per mettere insieme o aggiungere.", "4 + 2 = 6"],
  ["sottrazione", ["sottrazione", "sottrazioni"], "È il calcolo con il segno −, per togliere o per trovare la differenza.", "6 − 2 = 4"],
  ["fattori", ["fattori", "fattore"], "Sono i numeri che si moltiplicano.", "In 3 × 4 i fattori sono 3 e 4."],
  ["prodotto", ["prodotto"], "È il risultato della moltiplicazione.", "3 × 4 = 12: il prodotto è 12."],
  ["quoziente", ["quoziente"], "È il risultato della divisione.", "12 : 4 = 3: il quoziente è 3."],
  ["numeratore", ["numeratore"], "È il numero sopra la linea della frazione: dice quante parti prendo.", "In 3/4 il numeratore è 3."],
  ["denominatore", ["denominatore"], "È il numero sotto la linea della frazione: dice in quante parti uguali ho diviso.", "In 3/4 il denominatore è 4."],
  ["perimetro", ["perimetro"], "È la misura di tutto il contorno di una figura.", "Sommo i lati e trovo il perimetro."],
  ["simmetria", ["simmetria"], "Quando due metà sono uguali, come allo specchio.", "La farfalla ha le ali in simmetria."]
].map(([nome, forme, significato, esempio, solo]) => ({ nome, forme, significato, esempio, solo }));

const valide = id => VOCI.filter(v => !v.solo || v.solo.includes(id));
const speciali = t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Divide una frase in pezzi: testo normale e parole nuove (ognuna solo la prima volta che compare nella frase).
export function dividi(frase, id) {
  const forme = new Map();
  valide(id).forEach(v => v.forme.forEach(f => forme.set(f.toLowerCase(), v)));
  const lista = Array.from(forme.keys()).sort((a, b) => b.length - a.length).map(speciali);
  const cerca = new RegExp("(" + lista.join("|") + ")(?![\\p{L}])", "giu");
  const viste = new Set(), pezzi = [];
  let da = 0;
  for (const m of frase.matchAll(cerca)) {
    const v = forme.get(m[0].toLowerCase());
    if (m.index && /\p{L}/u.test(frase[m.index - 1])) continue;   // è la fine di un'altra parola
    if (viste.has(v)) continue;
    viste.add(v);
    if (m.index > da) pezzi.push({ t: frase.slice(da, m.index) });
    pezzi.push({ t: m[0], voce: v });
    da = m.index + m[0].length;
  }
  if (da < frase.length) pezzi.push({ t: frase.slice(da) });
  return pezzi;
}

// Il cartellino con il significato: si chiude con la X, con Esc o toccando fuori.
export function apriParola(v) {
  chiudiParola();
  const daLeggere = v.nome + ". " + v.significato + " Per esempio: " + v.esempio;
  const prima = document.activeElement;
  const x = el("button", { type: "button", class: "parola-chiudi", text: "✕", "aria-label": "Chiudi", on: { click: chiudi } });
  const velo = el("div", { class: "parola-velo", on: { click: e => { if (e.target === velo) chiudi(); } } },
    el("div", { class: "parola-box", role: "dialog", "aria-modal": "true", "aria-label": "Parola nuova: " + v.nome },
      x,
      el("p", { class: "parola-etichetta", text: "Parola nuova" }),
      el("p", { class: "parola-nome", text: v.nome }),
      el("p", { class: "parola-significato", text: v.significato }),
      el("p", { class: "parola-esempio" }, el("b", { text: "Esempio: " }), v.esempio),
      pulsanteVoce(() => daLeggere, "Ascolta", "it")));
  const tasto = e => {
    if (e.key === "Escape") { e.stopPropagation(); chiudi(); }
    else if (e.key === "Tab") {   // il fuoco resta nel cartellino
      const b = Array.from(velo.querySelectorAll("button"));
      const i = b.indexOf(document.activeElement);
      e.preventDefault();
      b[(i + (e.shiftKey ? b.length - 1 : 1)) % b.length].focus();
    }
  };
  function chiudi() {
    if (!velo.isConnected) return;
    zitto();
    document.removeEventListener("keydown", tasto, true);
    velo.remove();
    chiudiParola = () => {};
    if (prima && prima.isConnected) prima.focus();
  }
  chiudiParola = chiudi;
  document.addEventListener("keydown", tasto, true);
  document.body.append(velo);
  x.focus();
  if (impostazioni.voce) parla(daLeggere, "it");
}
export let chiudiParola = () => {};

// La frase della spiegazione, con le parole nuove da toccare.
export function frasePerBambini(frase, id) {
  return dividi(frase, id).map(p => p.voce
    ? el("button", { type: "button", class: "parola-nuova", text: p.t, title: "Che cosa vuol dire?", on: { click: () => apriParola(p.voce) } })
    : document.createTextNode(p.t));
}
