// Controlla che tutti gli esercizi pronti passino la validazione dell'app.
import { readFileSync } from "node:fs";
const { valida } = await import(new URL("../docs/app/js/modello.js", import.meta.url));
const d = JSON.parse(readFileSync(new URL("../docs/app/esempi/esempi.json", import.meta.url), "utf8"));
const male = [];
for (const e of d) { try { if (!valida(e)) male.push(e.id); } catch (err) { male.push(e.id + ": " + err.message); } }
console.log(`${d.length - male.length}/${d.length} validi`);
male.forEach(m => console.log("  " + m));
process.exitCode = male.length ? 1 : 0;
