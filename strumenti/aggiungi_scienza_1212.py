"""12/12/2026 sera: universo (zoom), dentro la materia, meccanica quantistica per bambini, informatica.
python strumenti/aggiungi_scienza_1212.py"""
import json
from pathlib import Path

P = Path(__file__).resolve().parent.parent / "docs/app/esempi/esempi.json"
T = lambda t: {"t": t}


def es(id, materia, livello, titolo, tipo, gioco, consegna, dati, anim):
    return {"id": id, "materia": materia, "livello": livello, "titolo": titolo, "scrittura": "doppio", "tipo": tipo, "gioco": gioco,
            "consegna": consegna, "dati": dati, "scopri": {"animazione": anim}}


def domande(*q):
    return {"domande": [{"d": T(d), "giusta": T(g), "sbagliate": [T(x) for x in s]} for d, g, *s in q]}


S, INF = "Scienze", "Informatica"
NUOVI = [
    es("universo-indirizzo", S, 2, "Il nostro indirizzo nell'universo", "sequenza", "sequenza", "Metti in ordine, dal più piccolo al più grande.",
       {"passi": [T(x) for x in ("la Terra", "il Sistema solare", "la Via Lattea", "il Gruppo Locale", "Laniakea", "l'Universo")]}, "zoom-universo"),
    es("universo-grandezze", S, 3, "Quanto è grande?", "domande", "scelta", "Leggi e scegli.", domande(
        ("Che cos'è la Via Lattea?", "la nostra galassia", "un pianeta", "una stella"),
        ("Che cos'è un anno luce?", "la strada che fa la luce in un anno", "un anno molto luminoso", "il tempo di un giro della Terra"),
        ("Il Sole è…", "una stella", "un pianeta", "una galassia"),
        ("Qual è la galassia grande più vicina alla nostra?", "Andromeda", "Laniakea", "Marte"),
        ("Quante galassie ci sono nell'universo che possiamo osservare?", "centinaia di miliardi", "una sola", "otto"),
        ("Come si chiama il gruppo di più di 80 galassie in cui c'è la Via Lattea?", "il Gruppo Locale", "il Sistema solare", "la Luna")), "zoom-universo"),
    es("materia-dentro", S, 2, "Dentro la materia", "sequenza", "sequenza", "Metti in ordine, dal più grande al più piccolo.",
       {"passi": [T(x) for x in ("la mano", "la cellula", "la molecola", "l'atomo", "il nucleo", "il protone", "il quark")]}, "zoom-materia"),
    es("atomo-parti", S, 3, "Le parti dell'atomo", "coppie", "abbina", "Abbina ogni nome alla sua spiegazione.", {"coppie": [[T(a), T(b)] for a, b in (
        ("molecola", "un gruppetto di atomi legati"), ("nucleo", "il centro dell'atomo"), ("protone", "sta nel nucleo, ha la carica positiva"),
        ("neutrone", "sta nel nucleo, senza carica"), ("elettrone", "forma la nuvola intorno al nucleo"), ("quark", "un pezzetto del protone e del neutrone"))]}, "zoom-materia"),
    es("acqua-molecola", S, 2, "La molecola dell'acqua", "domande", "scelta", "Leggi e scegli.", domande(
        ("Come si scrive la molecola dell'acqua?", "H₂O", "CO₂", "O₃"),
        ("Quanti atomi di idrogeno ci sono in una molecola d'acqua?", "2", "1", "3"),
        ("Quanti atomi di ossigeno ci sono in una molecola d'acqua?", "1", "2", "0"),
        ("Quanti atomi in fila fanno circa un millimetro?", "10 milioni", "10", "1000")), "zoom-materia"),
    es("quanti-domande", S, 3, "La meccanica quantistica", "domande", "scelta", "Leggi e scegli.", domande(
        ("Che cosa studia la meccanica quantistica?", "le cose piccolissime, come atomi ed elettroni", "le montagne", "le stelle cadenti"),
        ("Come si chiamano i pacchetti di energia?", "quanti", "pacchi", "gradi"),
        ("L'energia nell'atomo è come…", "una scala a gradini", "una rampa liscia", "un fiume"),
        ("Che cosa succede quando l'elettrone scende di un gradino?", "manda fuori un lampo di luce", "si rompe", "diventa un protone"),
        ("Come si chiamano i pacchetti di luce?", "fotoni", "elettroni", "neutroni"),
        ("Che cosa funziona grazie alla meccanica quantistica?", "i LED, i laser, i computer", "le biciclette", "gli ombrelli")), "quanti"),
    es("computer-ingresso-uscita", INF, 1, "Ingresso o uscita?", "gruppi", "raggruppa", "I dati entrano nel computer o escono? Raggruppa.", {"gruppi": [
        {"nome": "ingresso: i dati entrano", "elementi": [T(x) for x in ("tastiera", "mouse", "microfono", "fotocamera", "scanner")]},
        {"nome": "uscita: i dati escono", "elementi": [T(x) for x in ("schermo", "stampante", "casse", "cuffie", "proiettore")]}]}, "computer"),
    es("computer-parti", INF, 2, "Com'è fatto un computer", "coppie", "abbina", "Abbina ogni parte a quello che fa.", {"coppie": [[T(a), T(b)] for a, b in (
        ("processore (CPU)", "fa i calcoli: è il cervello"), ("RAM", "ricorda i dati mentre lavori"), ("disco", "conserva i dati anche da spento"),
        ("tastiera", "fa entrare le lettere"), ("schermo", "fa vedere il risultato"))]}, "computer"),
    es("binario-domande", INF, 3, "Il codice binario", "domande", "scelta", "Leggi e scegli.", domande(
        ("Quali cifre usa il codice binario?", "solo 0 e 1", "da 0 a 9", "solo 1"),
        ("Un singolo 0 o 1 si chiama…", "bit", "byte", "pixel"),
        ("Quanti bit fanno un byte?", "8", "2", "10"),
        ("Le lampadine valgono 8, 4, 2, 1. Sono accese 4 e 1: che numero è?", "5", "41", "3"),
        ("Le lampadine valgono 8, 4, 2, 1. Sono accese 8 e 2: che numero è?", "10", "82", "6"),
        ("Che numero è 0011?", "3", "11", "2")), "binario"),
    es("algoritmo-denti", INF, 1, "Un algoritmo: lavarsi i denti", "sequenza", "sequenza", "Un algoritmo è una lista di istruzioni in ordine. Riordina.",
       {"passi": [T(x) for x in ("Prendo lo spazzolino.", "Metto il dentifricio.", "Spazzolo i denti.", "Sciacquo la bocca.", "Lavo lo spazzolino.")]}, "algoritmo"),
    es("algoritmo-parole", INF, 2, "Le parole del coding", "frasi", "completa", "Metti ogni parola al suo posto.", {"frasi": [
        "Una lista di istruzioni in ordine si chiama [algoritmo].", "Un errore nel programma si chiama [bug].",
        "Correggere gli errori si chiama [debug].", "Un algoritmo scritto per il computer è un [programma].",
        "Scrivere programmi si chiama [coding]."], "extra": ["mouse"]}, "algoritmo"),
    es("internet-sicuro", INF, 1, "Su internet: va bene o non va bene?", "gruppi", "raggruppa", "Metti ogni azione nel gruppo giusto.", {"gruppi": [
        {"nome": "va bene", "elementi": [T(x) for x in ("tengo segreta la password", "chiedo a un adulto prima di scaricare", "dico a un adulto se vedo qualcosa che mi fa paura", "sono gentile nei messaggi")]},
        {"nome": "non va bene", "elementi": [T(x) for x in ("do il mio indirizzo a uno sconosciuto", "mando foto a chi non conosco", "dico la password agli amici", "accetto di incontrare chi ho conosciuto online")]}]}, "computer"),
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
print(len(L))
