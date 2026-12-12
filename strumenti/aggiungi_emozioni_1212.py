"""12/12/2026: emozioni e confini. Esercizi nuovi, testi originali di Lavagna Amica (idee dalla «regola del costume» del Consiglio d'Europa
e dai percorsi di educazione emotiva per la primaria). python strumenti/aggiungi_emozioni_1212.py"""
import json
from pathlib import Path

P = Path(__file__).resolve().parent.parent / "docs/app/esempi/esempi.json"


def T(t):
    return {"t": t}


def dom(lista):
    return [{"d": T(d), "giusta": T(g), "sbagliate": [T(x) for x in s]} for d, g, *s in lista]


def es(id, livello, titolo, tipo, gioco, consegna, dati, anim=None):
    e = {"id": id, "materia": "Emozioni", "livello": livello, "titolo": titolo, "scrittura": "doppio", "tipo": tipo, "gioco": gioco,
         "consegna": consegna, "dati": dati}
    if anim:
        e["scopri"] = {"animazione": anim}
    return e


NUOVI = [
    es("confini-spazio-personale", 1, "Lo spazio personale", "domande", "scelta", "Leggi e scegli la cosa giusta da fare.", {"domande": dom([
        ("Vuoi abbracciare un amico.", "gli chiedo prima se gli va", "lo abbraccio forte all'improvviso", "lo tiro per la maglia"),
        ("Un compagno ti dice: «Non mi abbracciare, adesso non mi va.»", "rispetto il suo no", "lo abbraccio lo stesso", "mi offendo e lo spingo"),
        ("In fila un compagno ti sta troppo addosso e ti dà fastidio.", "gli dico: «Per favore, fai un passo indietro»", "gli do una gomitata", "sto zitto e mi arrabbio"),
        ("Vuoi giocare con lo zaino di un compagno.", "gli chiedo il permesso", "lo apro senza chiedere", "lo nascondo per scherzo"),
        ("Il nonno ti chiede un bacio, ma oggi non ti va.", "dico che preferisco dargli il cinque", "scappo urlando", "faccio finta di piangere"),
    ])}, "confini"),
    es("confini-va-bene-non-va-bene", 2, "Rispettare i confini: va bene o non va bene?", "gruppi", "raggruppa",
       "Metti ogni azione nel gruppo giusto.", {"gruppi": [
           {"nome": "rispetta i confini", "elementi": [T(x) for x in ("chiedo «posso?» prima di toccare", "busso prima di entrare in bagno",
                                                                   "chiedo prima di prendere le cose degli altri", "mi fermo quando un amico dice basta",
                                                                   "lascio spazio a chi è in fila")]},
           {"nome": "non rispetta i confini", "elementi": [T(x) for x in ("continuo il solletico anche se lui dice basta", "guardo nello zaino di un altro",
                                                                       "abbraccio chi ha detto di no", "leggo il diario di mia sorella",
                                                                       "tiro i capelli per gioco")]}]}, "confini"),
    es("confini-il-mio-corpo", 2, "Il mio corpo è mio", "frasi", "completa", "Metti ogni parola al suo posto.", {"frasi": [
        "Il mio corpo è [mio].",
        "Prima di toccare qualcuno chiedo il [permesso].",
        "Se un gioco non mi piace più, posso dire [basta].",
        "Le parti coperte dal costume da bagno sono [private].",
        "Se qualcuno mi tocca in un modo che non mi piace, dico [no] e mi allontano.",
        "Un segreto che mi fa stare male lo racconto a un [adulto] di cui mi fido.",
        "Se succede una cosa brutta, non è mai [colpa] mia."], "extra": ["sempre", "nessuno"]}, "confini"),
    es("confini-adulti-fiducia", 2, "La mano della fiducia", "domande", "scelta",
       "Gli adulti di fiducia sono le persone grandi che ci ascoltano e ci aiutano. Leggi e scegli.", {"domande": dom([
           ("Che cos'è un adulto di fiducia?", "una persona grande che mi ascolta e mi aiuta", "una persona che non conosco", "un bambino più piccolo"),
           ("Quanti adulti di fiducia è bene avere?", "più di uno, anche fuori casa", "nessuno", "solo uno, e basta"),
           ("Al parco uno sconosciuto ti chiede di andare con lui a vedere un cagnolino.", "dico di no e torno dal mio adulto", "vado con lui", "gli do la mano"),
           ("Un adulto ti dice: «Questo è il nostro segreto, non dirlo a nessuno», e tu ti senti strano.", "lo racconto a un adulto di cui mi fido",
            "tengo il segreto per sempre", "mi sento in colpa e sto zitto"),
           ("Hai raccontato una cosa brutta e l'adulto non ti ha ascoltato.", "lo racconto a un altro adulto di fiducia", "non lo dico più a nessuno", "penso che sia colpa mia"),
       ])}, "confini"),
    es("termometro-ordina", 1, "Il termometro della rabbia", "sequenza", "sequenza", "Metti in ordine: dalla rabbia più piccola alla più grande.",
       {"passi": [T("tranquillo"), T("infastidito"), T("arrabbiato"), T("furioso")]}, "termometro-emozioni"),
    es("emozioni-piccole-grandi", 2, "Emozioni piccole e grandi", "coppie", "abbina", "Abbina l'emozione piccola alla stessa emozione quando è grande.",
       {"coppie": [[T("contento"), T("felicissimo")], [T("infastidito"), T("furioso")], [T("preoccupato"), T("terrorizzato")],
                   [T("un po' giù"), T("disperato")], [T("stupito"), T("sbalordito")]]}, "termometro-emozioni"),
    es("emozioni-nuove-parole", 3, "Altre emozioni: come si chiamano?", "domande", "scelta", "Leggi la storia e scegli il nome dell'emozione.", {"domande": dom([
        ("La maestra dà un adesivo solo a Sara. Luca vorrebbe che lo desse anche a lui.", "gelosia", "orgoglio", "noia"),
        ("Tutti ridono perché a Marta è caduto il vassoio. Marta diventa rossa e vorrebbe sparire.", "vergogna", "gioia", "disgusto"),
        ("Dopo tanti allenamenti, Omar riesce a fare la ruota. Si sente fiero di sé.", "orgoglio", "paura", "gelosia"),
        ("Aspettavi la gita da una settimana, ma piove e la gita salta.", "delusione", "sorpresa", "calma"),
        ("Il pomeriggio è lungo e non c'è niente da fare.", "noia", "rabbia", "vergogna"),
        ("Ikram pensa alla casa della nonna, lontana, e sente la sua mancanza.", "nostalgia", "disgusto", "orgoglio"),
    ])}, "emozioni"),
    es("litigio-in-ordine", 2, "Quando litighiamo: facciamo pace", "sequenza", "sequenza", "Metti in ordine i passi per fare pace.",
       {"passi": [T("Mi fermo e respiro."), T("Dico come mi sento."), T("Ascolto come si sente l'altro."), T("Cerchiamo insieme una soluzione."),
                  T("Facciamo pace.")]}, "calmarsi"),
    es("scusarsi-bene", 2, "Chiedere scusa davvero", "sequenza", "sequenza", "Una scusa vera ha tre parti. Mettile in ordine.",
       {"passi": [T("Scusa per…  (dico che cosa ho fatto)"), T("Ho capito che ti ho fatto…  (dico come si è sentito)"),
                  T("La prossima volta…  (dico che cosa farò)")]}),
    es("messaggio-io", 3, "Dire come mi sento senza offendere", "domande", "scelta",
       "Quale frase dice come mi sento, senza offendere? Si comincia con «io».", {"domande": dom([
           ("Un compagno ti prende la gomma senza chiedere.", "Io mi arrabbio quando prendi le mie cose senza chiedere.", "Sei un ladro!", "Ti odio!"),
           ("Un amico non ti fa giocare.", "Io sono triste quando non mi fai giocare.", "Sei cattivo e antipatico!", "Non sei più mio amico, mai più!"),
           ("La sorella entra in camera senza bussare.", "Io mi sento a disagio quando entri senza bussare.", "Vattene, sei insopportabile!", "Fai sempre così!"),
           ("Un compagno ti interrompe sempre.", "Io mi innervosisco quando non mi lasci finire.", "Stai zitto!", "Parli troppo, sei noioso!"),
       ])}),
    {"id": "brano-bolla-lia", "titolo": "Livello 2 · La bolla di Lia", "scrittura": "doppio", "tipo": "brano", "gioco": "brano",
     "consegna": "Leggi con calma, poi rispondi alle domande.", "materia": "Emozioni", "livello": 2,
     "dati": {"livello": 2, "testo": [
         "Lia ha un'amica del cuore, Nina. Nina è affettuosa: abbraccia sempre tutti, anche forte, anche all'improvviso.",
         "Un giorno Lia ha mal di pancia e non ha voglia di abbracci. Nina corre e la stringe forte. Lia si sente schiacciata e si arrabbia.",
         "La maestra le chiama tutte e due. Disegna per terra un grande cerchio intorno a Lia. «Questa è la bolla di Lia» dice. «Ognuno ha la sua.»",
         "«Prima di entrare nella bolla di qualcuno, si chiede: posso abbracciarti?» spiega la maestra. «E se l'altro dice di no, va bene così.»",
         "Nina ci prova: «Lia, posso abbracciarti?» «Oggi no, grazie» risponde Lia. «Però possiamo darci il cinque!»",
         "Si danno il cinque e ridono. Il giorno dopo è Lia a chiedere: «Nina, posso abbracciarti?» E questa volta l'abbraccio piace a tutte e due."],
              "domande": [{"d": "Perché Lia non voleva l'abbraccio?", "giusta": "Aveva mal di pancia.", "sbagliate": ["Era arrabbiata con Nina.", "Doveva andare via."]},
                          {"d": "Che cosa disegna la maestra intorno a Lia?", "giusta": "un cerchio, la sua bolla", "sbagliate": ["un cuore", "una casa"]},
                          {"d": "Che cosa si chiede prima di abbracciare?", "giusta": "«Posso abbracciarti?»", "sbagliate": ["«Che ore sono?»", "«Mi presti la gomma?»"]},
                          {"d": "Se l'altro dice di no, che cosa si fa?", "giusta": "Si rispetta il suo no.", "sbagliate": ["Si abbraccia lo stesso.", "Ci si offende per sempre."]},
                          {"d": "Che cosa fanno Lia e Nina al posto dell'abbraccio?", "giusta": "Si danno il cinque.", "sbagliate": ["Litigano.", "Vanno a casa."]}],
              "autore": "Lavagna Amica", "anno": "2026", "nota": "Racconto originale di Lavagna Amica."},
     "scopri": {"animazione": "confini"}},
    {"id": "brano-matita-omar", "titolo": "Livello 3 · Il termometro di Omar", "scrittura": "doppio", "tipo": "brano", "gioco": "brano",
     "consegna": "Leggi con calma, poi rispondi alle domande.", "materia": "Emozioni", "livello": 3,
     "dati": {"livello": 3, "testo": [
         "Omar sta disegnando un drago. Gli manca solo il fuoco, ma il pennarello rosso non c'è: lo ha preso Teo, senza chiedere.",
         "«Ridammelo» dice Omar. Teo fa finta di non sentire. Omar sente un po' di fastidio, poi la rabbia sale, sale, come il rosso in un termometro.",
         "Quando Teo ride, Omar sente le orecchie calde e le mani strette a pugno. Vorrebbe strappargli il pennarello e magari dargli uno spintone.",
         "Invece si ricorda del termometro delle emozioni. Si ferma, chiude gli occhi e respira piano: prende aria contando fino a quattro, poi la butta fuori. Una volta, due volte, tre volte.",
         "Il rosso scende. Ora Omar riesce a parlare: «Teo, io mi arrabbio quando prendi le mie cose senza chiedere. Me lo ridai, per favore?»",
         "Teo smette di ridere. «Scusa, lo volevo solo provare.» Gli ridà il pennarello e chiede: «Dopo me lo presti?»",
         "Omar sorride. Il drago ha il suo fuoco, e Teo ha il pennarello per colorare il suo castello."],
              "domande": [{"d": "Perché Omar si arrabbia?", "giusta": "Teo ha preso il suo pennarello senza chiedere.", "sbagliate": ["Il disegno è venuto male.", "La maestra lo sgrida."]},
                          {"d": "Che cosa sente Omar nel corpo quando la rabbia è grande?", "giusta": "orecchie calde e mani strette a pugno", "sbagliate": ["freddo ai piedi", "sonno e fame"]},
                          {"d": "Che cosa fa Omar per calmarsi?", "giusta": "Si ferma e respira piano.", "sbagliate": ["Dà uno spintone a Teo.", "Strappa il disegno."]},
                          {"d": "Che frase usa Omar per dire come si sente?", "giusta": "«Io mi arrabbio quando prendi le mie cose senza chiedere.»", "sbagliate": ["«Sei un ladro!»", "«Non ti parlo più!»"]},
                          {"d": "Come finisce la storia?", "giusta": "Teo chiede scusa e i due si prestano i pennarelli.", "sbagliate": ["Litigano e piangono.", "Omar va dalla preside."]},
                          {"d": "Perché è utile fermarsi quando la rabbia è grande?", "giusta": "Perché con la rabbia piccola si pensa meglio.", "sbagliate": ["Perché così si vince.", "Perché la rabbia è vietata."]}],
              "autore": "Lavagna Amica", "anno": "2026", "nota": "Racconto originale di Lavagna Amica."},
     "scopri": {"animazione": "termometro-emozioni"}},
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
