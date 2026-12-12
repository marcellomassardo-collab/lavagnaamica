"""12/12/2026: più contenuti per la terza in tutte le materie. Testi originali di Lavagna Amica.
python strumenti/aggiungi_materie_1212.py"""
import json
from pathlib import Path

P = Path(__file__).resolve().parent.parent / "docs/app/esempi/esempi.json"


def T(t):
    return {"t": t}


def es(id, materia, livello, titolo, tipo, gioco, consegna, dati, anim=None):
    e = {"id": id, "materia": materia, "livello": livello, "titolo": titolo, "scrittura": "doppio", "tipo": tipo, "gioco": gioco,
         "consegna": consegna, "dati": dati}
    if anim:
        e["scopri"] = {"animazione": anim}
    return e


def gruppi(*g):
    return {"gruppi": [{"nome": n, "elementi": [T(x) for x in el]} for n, el in g]}


def coppie(*c):
    return {"coppie": [[T(a), T(b)] for a, b in c]}


def domande(*q):
    return {"domande": [{"d": T(d), "giusta": T(g), "sbagliate": [T(x) for x in s]} for d, g, *s in q]}


def sequenza(*p):
    return {"passi": [T(x) for x in p]}


def frasi(f, extra):
    return {"frasi": f, "extra": extra}


I, G, S, ST = "Italiano", "Geografia", "Scienze", "Storia"
NUOVI = [
    # ---------- italiano: ortografia e lessico ----------
    es("ita-cu-qu-cqu", I, 2, "CU, QU o CQU?", "frasi", "completa", "Scegli il gruppo giusto per completare la parola.", frasi([
        "Bevo un bicchiere d'a[cqu]a.", "Il [cu]oco prepara la pasta.", "Ho [qu]attro matite.", "Ascolto con il [cu]ore.",
        "Scrivo sul [qu]aderno.", "Nell'a[cqu]ario nuotano i pesci.", "Vado a s[cu]ola.", "La [qu]ercia è un albero."], [])),
    es("ita-gn-gl-sc", I, 2, "GN, GL o SC?", "gruppi", "raggruppa", "In che gruppo va ogni parola?", gruppi(
        ("con GN", ["ragno", "bagno", "lavagna", "castagna", "sogno"]),
        ("con GL", ["foglia", "famiglia", "coniglio", "maglia", "aglio"]),
        ("con SC", ["sciarpa", "pesce", "scimmia", "uscita", "ascensore"]))),
    es("ita-accento", I, 2, "Con l'accento o senza?", "domande", "scelta", "Scegli la frase scritta bene.", domande(
        ("Quale frase è scritta bene?", "Il gatto è nero.", "Il gatto e nero.", "Il gatto é nero."),
        ("Quale frase è scritta bene?", "Mamma e papà sono a casa.", "Mamma è papà sono a casa.", "Mamma e papa sono a casa."),
        ("Quale frase è scritta bene?", "Domani andrò al mare.", "Domani andro al mare.", "Domani àndro al mare."),
        ("Quale frase è scritta bene?", "Perché piangi?", "Perche piangi?", "Perchè piangi?"),
        ("Quale frase è scritta bene?", "Questa città è bella.", "Questa citta è bella.", "Questa città e bella."),
        ("Quale frase è scritta bene?", "Non ho più fame.", "Non ho piu fame.", "Non ò più fame."))),
    es("ita-apostrofo", I, 2, "L'apostrofo", "coppie", "abbina", "Due parole diventano una con l'apostrofo. Abbina.", coppie(
        ("lo albero", "l'albero"), ("la ape", "l'ape"), ("una amica", "un'amica"), ("lo orso", "l'orso"), ("la erba", "l'erba"), ("lo uovo", "l'uovo"))),
    es("ita-sinonimi", I, 2, "Parole che vogliono dire la stessa cosa: i sinonimi", "coppie", "abbina", "Abbina ogni parola al suo sinonimo.", coppie(
        ("allegro", "contento"), ("veloce", "rapido"), ("paura", "spavento"), ("casa", "abitazione"), ("iniziare", "cominciare"), ("bello", "grazioso"))),
    es("ita-contrari", I, 1, "Parole al contrario: i contrari", "coppie", "abbina", "Abbina ogni parola al suo contrario.", coppie(
        ("alto", "basso"), ("caldo", "freddo"), ("pieno", "vuoto"), ("aperto", "chiuso"), ("vicino", "lontano"), ("entrare", "uscire"))),
    es("ita-comuni-propri", I, 2, "Nomi comuni e nomi propri", "gruppi", "raggruppa",
       "I nomi propri si scrivono con la lettera maiuscola. Metti ogni nome nel suo gruppo.", gruppi(
           ("nome comune", ["città", "cane", "fiume", "bambina", "mare", "maestra"]),
           ("nome proprio", ["Roma", "Fido", "Po", "Giulia", "Adriatico", "Italia"]))),
    es("ita-maschile-femminile", I, 1, "Maschile e femminile", "coppie", "abbina", "Abbina il maschile al suo femminile.", coppie(
        ("il maestro", "la maestra"), ("il re", "la regina"), ("il gallo", "la gallina"), ("il dottore", "la dottoressa"), ("il fratello", "la sorella"),
        ("il papà", "la mamma"))),
    es("ita-essere-avere", I, 3, "Il verbo essere e il verbo avere", "frasi", "completa", "Completa con il verbo giusto.", frasi([
        "Io [sono] stanco.", "Tu [hai] un cane.", "Lui [è] il mio amico.", "Noi [abbiamo] fame.", "Voi [siete] in classe.", "Loro [hanno] gli occhi verdi.",
        "Io [ho] otto anni."], ["ha", "sei"])),
    es("ita-punteggiatura", I, 3, "Punto, punto di domanda o punto esclamativo?", "frasi", "completa", "Che segno serve alla fine della frase?", frasi([
        "Come ti chiami[?]", "Oggi piove[.]", "Che bella sorpresa[!]", "Dove abiti[?]", "Il gatto dorme sul divano[.]", "Aiuto, scappa il cane[!]"], [","])),
    # ---------- geografia ----------
    es("geo-fiume", G, 2, "Le parti del fiume", "coppie", "abbina", "Abbina ogni parola alla sua spiegazione.", coppie(
        ("sorgente", "il punto dove il fiume nasce"), ("foce", "il punto dove il fiume finisce nel mare o in un lago"),
        ("affluente", "un fiume più piccolo che si getta in un altro fiume"), ("letto", "il fondo dove scorre l'acqua"),
        ("argini", "i bordi del fiume, a destra e a sinistra"), ("delta", "una foce divisa in tanti rami"))),
    es("geo-montagna", G, 2, "Le parti della montagna", "coppie", "abbina", "Abbina ogni parola alla sua spiegazione.", coppie(
        ("vetta", "la punta più alta della montagna"), ("versante", "il fianco della montagna"), ("valle", "lo spazio basso tra due montagne"),
        ("catena", "tante montagne una vicina all'altra"), ("ghiacciaio", "una grande massa di ghiaccio sulle montagne alte"),
        ("passo", "il punto più basso per passare da una valle all'altra"))),
    es("geo-mare-costa", G, 3, "Il mare e la costa", "coppie", "abbina", "Abbina ogni parola alla sua spiegazione.", coppie(
        ("isola", "terra circondata dall'acqua da tutte le parti"), ("penisola", "terra circondata dall'acqua da tre parti"),
        ("golfo", "il mare che entra nella terra con una grande curva"), ("promontorio", "la terra che entra nel mare"),
        ("spiaggia", "costa bassa di sabbia o di ciottoli"), ("scogliera", "costa alta di rocce"))),
    es("geo-legenda", G, 2, "La legenda della carta", "domande", "scelta", "Sulla carta i colori e i simboli hanno un significato. Scegli.", domande(
        ("Sulla carta fisica, che colore hanno le pianure?", "verde", "marrone", "azzurro"),
        ("Sulla carta fisica, che colore hanno le montagne?", "marrone", "verde", "giallo"),
        ("Che colore ha l'acqua di mari, laghi e fiumi?", "azzurro", "rosso", "nero"),
        ("Che cos'è la legenda?", "la spiegazione dei colori e dei simboli", "il titolo della carta", "il nome di una città"),
        ("Su una carta, un pallino nero di solito indica…", "una città", "un lago", "una montagna"))),
    es("geo-riduzione", G, 3, "La pianta e la riduzione in scala", "domande", "scelta", "Leggi e scegli.", domande(
        ("Che cos'è la pianta di un'aula?", "il disegno dell'aula vista dall'alto", "il disegno dell'aula vista di lato", "una fotografia dell'aula"),
        ("Perché si rimpicciolisce il disegno?", "perché l'aula vera non entra nel foglio", "per farlo più colorato", "per sbaglio"),
        ("Rimpicciolire tutto nello stesso modo si chiama…", "riduzione in scala", "ingrandimento", "legenda"),
        ("Se 1 quadretto vale 1 metro, una lavagna lunga 3 quadretti è lunga…", "3 metri", "1 metro", "30 metri"),
        ("Sulla pianta, il banco è disegnato come…", "un rettangolo", "un cerchio grande", "una montagna"))),
    # ---------- scienze ----------
    es("sci-galleggia", S, 1, "Galleggia o affonda?", "gruppi", "raggruppa", "Che cosa succede se lo metto in una bacinella d'acqua?", gruppi(
        ("galleggia", ["tappo di sughero", "foglia secca", "pallina di plastica", "pezzetto di legno", "cubetto di ghiaccio"]),
        ("affonda", ["sasso", "chiave", "moneta", "biglia di vetro", "chiodo"]))),
    es("sci-calamita", S, 1, "La calamita lo attira?", "gruppi", "raggruppa", "La calamita attira il ferro. Metti ogni oggetto nel suo gruppo.", gruppi(
        ("la calamita lo attira", ["graffetta", "chiodo", "spilla da balia", "vite di ferro"]),
        ("la calamita non lo attira", ["gomma", "matita di legno", "foglio di carta", "bicchiere di vetro", "tappo di plastica"]))),
    es("sci-materiali", S, 2, "Di che materiale è?", "gruppi", "raggruppa", "Metti ogni oggetto sotto il suo materiale.", gruppi(
        ("legno", ["matita", "tavolo", "tagliere"]), ("metallo", ["forchetta", "chiave", "pentola"]),
        ("plastica", ["bottiglia dell'acqua", "righello trasparente", "secchiello"]), ("vetro", ["bicchiere", "finestra", "barattolo della marmellata"]))),
    es("sci-invertebrati", S, 2, "Gli invertebrati", "gruppi", "raggruppa", "Gli invertebrati non hanno lo scheletro con la colonna vertebrale. Raggruppali.", gruppi(
        ("insetti: 6 zampe", ["formica", "ape", "farfalla", "coccinella"]), ("aracnidi: 8 zampe", ["ragno", "scorpione"]),
        ("molluschi: corpo molle", ["chiocciola", "polpo", "cozza"]), ("anellidi: corpo ad anelli", ["lombrico", "sanguisuga"]))),
    es("sci-fotosintesi", S, 3, "Come si nutre la pianta?", "frasi", "completa", "Completa con le parole giuste.", frasi([
        "Le [radici] assorbono l'acqua e i sali minerali dal terreno.", "Il [fusto] porta l'acqua fino alle foglie.",
        "Le [foglie] prendono l'anidride carbonica dall'aria.", "Con la luce del [sole] la pianta fabbrica il suo cibo.",
        "Questo lavoro si chiama [fotosintesi].", "Intanto la pianta libera nell'aria l'[ossigeno], che serve a noi per respirare."], ["fiore", "sabbia"])),
    es("sci-habitat", S, 2, "Dove vive?", "coppie", "abbina", "L'habitat è il posto dove un animale vive. Abbina.", coppie(
        ("cammello", "deserto"), ("orso polare", "ghiacci del Polo Nord"), ("delfino", "mare"), ("scoiattolo", "bosco"), ("rana", "stagno"),
        ("camoscio", "montagna"))),
    # ---------- storia ----------
    es("sto-scoperte-preistoria", ST, 2, "Le scoperte dell'uomo preistorico", "sequenza", "sequenza", "Metti in ordine, dalla più antica alla più recente.",
       sequenza("i primi strumenti di pietra scheggiata", "l'uso del fuoco", "le pitture nelle grotte", "l'agricoltura e l'allevamento",
                "la lavorazione dei metalli", "la scrittura")),
    es("sto-paleo-neo-vita", ST, 2, "Come vivevano? Paleolitico e Neolitico", "gruppi", "raggruppa", "Metti ogni frase nel periodo giusto.", gruppi(
        ("Paleolitico", ["erano nomadi: si spostavano", "cacciavano e raccoglievano frutti", "vivevano in grotte e capanne", "usavano la pietra scheggiata"]),
        ("Neolitico", ["erano sedentari: vivevano in villaggi", "coltivavano i campi", "allevavano gli animali", "usavano la pietra levigata e la ceramica"]))),
    es("sto-fuoco", ST, 2, "Perché il fuoco era importante?", "domande", "scelta", "Leggi e scegli.", domande(
        ("Come trovavano il fuoco i primi uomini?", "da un fulmine o da un incendio", "da un accendino", "da una stufa"),
        ("Più tardi impararono ad accenderlo…", "strofinando legnetti o battendo pietre", "con l'elettricità", "soffiando forte"),
        ("A che cosa serviva il fuoco?", "a scaldarsi, cuocere il cibo e tenere lontani gli animali", "a fare la doccia", "a guardare la televisione"),
        ("Perché cuocere la carne era utile?", "era più facile da masticare e da digerire", "diventava blu", "durava cent'anni"))),
    # ---------- arte e musica ----------
    es("mus-durata", "Musica", 2, "Suoni lunghi e suoni brevi", "gruppi", "raggruppa", "La durata è quanto tempo dura un suono. Raggruppa.", gruppi(
        ("suono lungo", ["la sirena dell'ambulanza", "il fischio del treno", "una nota tenuta con la voce"]),
        ("suono breve", ["un battito di mani", "il tic dell'orologio", "il colpo sul tamburo"]))),
]

grezzo = P.read_bytes().decode("utf-8")
L = json.loads(grezzo)
ids = {e["id"] for e in L}
for e in NUOVI:
    assert e["id"] not in ids, e["id"]
L += NUOVI
for ind in (None, 1, 2, 4):
    if json.dumps(json.loads(grezzo), ensure_ascii=False, indent=ind) == grezzo.replace("\r\n", "\n").strip():
        break
else:
    raise SystemExit("formato non riconosciuto")
t = json.dumps(L, ensure_ascii=False, indent=ind) + ("\n" if grezzo.endswith("\n") else "")
P.write_bytes((t.replace("\n", "\r\n") if "\r\n" in grezzo else t).encode("utf-8"))
print(len(L), "+", len(NUOVI))
