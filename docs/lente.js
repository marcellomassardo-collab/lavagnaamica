// Lente: un clic su un'immagine la mostra grande, con la sua didascalia. Si chiude con un clic, con ✕, con Esc
// o con il tasto «indietro» (del browser, del telefono o del mouse): si torna alla pagina com'era.
// Nell'app (dove molte immagini sono carte da toccare o trascinare) vale solo per le immagini dentro <figure>.
(function () {
  const soloFigure = !!document.querySelector("script[data-solo-figure]");
  let velo = null, prima = null;

  function chiudi(dallaStoria) {
    if (!velo) return;
    // aperta, la lente aggiunge un passo alla storia: chiudendola in altro modo, quel passo si toglie
    if (dallaStoria !== true && history.state && history.state.lente) history.back();
    velo.remove();
    velo = null;
    document.documentElement.style.overflow = "";
    if (prima) prima.focus();
  }

  function apri(img) {
    prima = document.activeElement;
    const fig = img.closest("figure");
    const cap = fig && fig.querySelector("figcaption");
    velo = document.createElement("div");
    velo.className = "lente-velo";
    velo.setAttribute("role", "dialog");
    velo.setAttribute("aria-modal", "true");
    velo.setAttribute("aria-label", "Immagine ingrandita");
    const x = document.createElement("button");
    x.type = "button";
    x.className = "lente-chiudi";
    x.setAttribute("aria-label", "Chiudi");
    x.textContent = "✕";
    const grande = document.createElement("img");
    grande.src = img.currentSrc || img.src;
    grande.alt = img.alt || "";
    velo.append(x, grande);
    if (cap && cap.textContent.trim()) {
      const p = document.createElement("p");
      p.className = "lente-didascalia";
      p.textContent = cap.textContent.trim();
      velo.append(p);
    }
    velo.addEventListener("click", () => chiudi());
    document.body.append(velo);
    history.pushState(Object.assign({}, history.state, { lente: true }), "");
    document.documentElement.style.overflow = "hidden";
    x.focus();
  }

  function adatta(img) {
    if (!(img instanceof HTMLImageElement) || img.closest(".lente-velo")) return false;
    if (img.closest("a, button, label, [role=button], [draggable=true], .no-lente")) return false;
    if (soloFigure && !img.closest("figure")) return false;
    return (img.naturalWidth || img.width) >= 40;
  }

  document.addEventListener("click", e => {
    const img = e.target.closest && e.target.closest("img");
    if (img && adatta(img)) { e.preventDefault(); apri(img); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && velo) { e.preventDefault(); e.stopPropagation(); chiudi(); } }, true);
  window.addEventListener("popstate", () => chiudi(true));

  const stile = document.createElement("style");
  stile.textContent = `
img { cursor: zoom-in; }
:is(a, button, label, [role=button], [draggable=true], .no-lente) img { cursor: inherit; }
${soloFigure ? "img { cursor: inherit; } figure img { cursor: zoom-in; }" : ""}
.lente-velo { position: fixed; inset: 0; z-index: 99999; background: rgba(0,0,0,.94); display: flex; flex-direction: column;
  align-items: center; justify-content: center; padding: 3vh 3vw; cursor: zoom-out; }
.lente-velo img { max-width: 96vw; max-height: 84vh; object-fit: contain; background: #fff; border-radius: 8px; cursor: zoom-out; }
.lente-didascalia { color: #fff; max-width: 900px; text-align: center; margin: 12px 0 0; font-size: 1.05rem; line-height: 1.4; }
.lente-chiudi { position: absolute; top: 12px; right: 16px; width: 52px; height: 52px; border-radius: 50%; border: 0;
  font-size: 28px; background: #fff; color: #222; cursor: pointer; }`;
  document.head.append(stile);
})();
