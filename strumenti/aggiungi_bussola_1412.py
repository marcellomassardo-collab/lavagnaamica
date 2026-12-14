"""14/12/2026: la bussola (Scienze). python strumenti/aggiungi_bussola_1412.py"""
import json, sys
from pathlib import Path
P = Path(__file__).resolve().parent.parent / "docs/app/esempi/esempi.json"
T = lambda t: {"t": t}


def es(id, materia, livello, titolo, tipo, gioco, consegna, dati, anim):
    return {"id": id, "materia": materia, "livello": livello, "titolo": titolo, "scrittura": "doppio", "tipo": tipo, "gioco": gioco,
            "consegna": consegna, "dati": dati, "scopri": {"animazione": anim}}


def domande(*q):
    return {"domande": [{"d": T(d), "giusta": T(g), "sbagliate": [T(x) for x in s]} for d, g, *s in q]}



S = "Scienze"
NUOVI = [
    es("bussola-storia", S, 2, "La storia della bussola", "domande", "scelta", "Leggi e scegli.", domande(
        ("Che cosa indica l'ago della bussola?", "il nord", "il sud", "l'ora"),
        ("Come si chiama la pietra che è una calamita naturale?", "magnetite", "marmo", "selce"),
        ("Dove si scoprì per primo che l'ago calamitato indica il nord?", "in Cina", "in Egitto", "in America"),
        ("Chi la usava per primo per navigare?", "i marinai", "i contadini", "i pastori"),
        ("Da che parola viene il nome «bussola»?", "bossolo, una scatoletta", "bussare alla porta", "bosco"),
        ("Flavio Gioia di Amalfi inventò la bussola?", "no, è una leggenda", "sì, nel 1088", "sì, in Cina")), "bussola"),
    es("bussola-come-si-usa", S, 2, "Come si usa la bussola", "sequenza", "sequenza", "Metti in ordine.",
       {"passi": [T(x) for x in ("Tengo la bussola piatta sulla mano.", "Mi allontano da ferro, calamite e telefoni.", "Aspetto che l'ago stia fermo.",
                                 "Giro la scatola finché la N è sotto la punta colorata dell'ago.", "Leggo dove sono nord, est, sud e ovest.")]}, "bussola"),
    es("bussola-parole", S, 3, "Le parole della bussola", "frasi", "completa", "Metti ogni parola al suo posto.", {"frasi": [
        "La [magnetite] è una pietra che attira il ferro.", "L'ago della bussola è una piccola [calamita].",
        "La Terra è come una grande calamita: per questo l'ago indica il [nord].", "Il nome bussola viene da bossolo, una piccola [scatola].",
        "Per usare la bussola la tengo [piatta] e ferma."], "extra": ["sud"]}, "bussola"),
    es("bussola-costruiamo", S, 3, "Costruiamo una bussola", "sequenza", "sequenza", "Un esperimento da fare in classe. Metti in ordine.",
       {"passi": [T(x) for x in ("Strofino l'ago sulla calamita, sempre nello stesso verso.", "Appoggio l'ago su un tappo di sughero.",
                                 "Metto il tappo in una ciotola d'acqua.", "Aspetto che il tappo smetta di girare.", "Controllo con una bussola vera: l'ago indica il nord.")]}, "bussola"),
]
L = json.loads(P.read_bytes().decode("utf-8"))
grezzo = P.read_bytes().decode("utf-8")
assert not {e["id"] for e in NUOVI} & {e["id"] for e in L}
L += NUOVI
for ind in (None, 1, 2, 4):
    if json.dumps(json.loads(grezzo), ensure_ascii=False, indent=ind) == grezzo.replace("\r\n", "\n").strip():
        break
else:
    raise SystemExit("formato")
t = json.dumps(L, ensure_ascii=False, indent=ind) + ("\n" if grezzo.endswith("\n") else "")
P.write_bytes((t.replace("\n", "\r\n") if "\r\n" in grezzo else t).encode("utf-8"))
print(len(L))
