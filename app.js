// app.js (M07 – SYSTEMDESIGN)
(() => {
  const $ = (sel) => document.querySelector(sel);

  // Year
  const y = $("#year");
  if (y) y.textContent = String(new Date().getFullYear());

  // Theme toggle (optional)
  const toggle = $("#themeToggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const root = document.documentElement;
      const isLight = root.getAttribute("data-theme") === "light";
      root.setAttribute("data-theme", isLight ? "dark" : "light");
      toggle.setAttribute("aria-pressed", String(!isLight));
      try { localStorage.setItem("m07_theme", isLight ? "dark" : "light"); } catch {}
    });

    try {
      const saved = localStorage.getItem("m07_theme");
      if (saved === "light") {
        document.documentElement.setAttribute("data-theme", "light");
        toggle.setAttribute("aria-pressed", "true");
      }
    } catch {}
  }

  // Board
  const audience = $("#audience");
  const offer = $("#offer");
  const hook = $("#hook");
  const variable = $("#variable");
  const metric = $("#metric");
  const notes = $("#notes");

  const out = $("#out");
  const gen = $("#gen");
  const copy = $("#copy");

  const clean = (s) => (s || "").trim().replace(/\s+/g, " ");

  function build(){
    const A = clean(audience?.value) || "deine Zielgruppe";
    const O = clean(offer?.value) || "dein Angebot";
    const H = clean(hook?.value) || "Hook";
    const V = clean(variable?.value) || "eine Variable";
    const M = clean(metric?.value) || "ein messbares Kriterium";
    const N = clean(notes?.value) || "—";

    const board = [
      `SYSTEMBOARD · M07 SYSTEMDESIGN`,
      ``,
      `Zielgruppe: ${A}`,
      `Offer/Ergebnis: ${O}`,
      `Hook-Kategorie: ${H}`,
      `Variable (nur 1): ${V}`,
      `Erfolgskriterium: ${M}`,
      ``,
      `3 Varianten (gleiche Bedingungen):`,
      `A) ${H} – Variante 1: __________________________`,
      `B) ${H} – Variante 2: __________________________`,
      `C) ${H} – Variante 3: __________________________`,
      ``,
      `Lernen (nach Test):`,
      `- Winner: __________________________`,
      `- Warum (Hypothese bestätigt?): __________________________`,
      `- Nächster Test (nur 1 Variable): __________________________`,
      ``,
      `Signale/Notizen: ${N}`
    ].join("\n");

    return { board };
  }

  function escapeHtml(str){
    return String(str)
      .replaceAll("&","&amp;")
      .replaceAll("<","&lt;")
      .replaceAll(">","&gt;")
      .replaceAll('"',"&quot;")
      .replaceAll("'","&#039;");
  }

  function render(boardText){
    if (!out) return;
    out.innerHTML = `
      <div class="block">
        <div class="blockTitle">Systemboard (Copy-&-Paste)</div>
        <div class="q" style="white-space:pre-wrap">${escapeHtml(boardText)}</div>
      </div>
      <div class="block">
        <div class="blockTitle">Micro-Regeln (damit’s ein System bleibt)</div>
        <div class="q">1) Eine Variable pro Test. 2) Winner duplizieren. 3) Loser löschen. 4) Jeden Woche 1 Learning speichern.</div>
      </div>
    `;
    out.dataset.copy = boardText;
  }

  if (gen) {
    gen.addEventListener("click", () => {
      const res = build();
      render(res.board);
    });
  }

  if (copy) {
    copy.addEventListener("click", async () => {
      const txt = out?.dataset?.copy || "";
      if (!txt) return;

      try{
        await navigator.clipboard.writeText(txt);
        copy.textContent = "Kopiert ✔";
        setTimeout(() => (copy.textContent = "Board kopieren"), 1200);
      }catch{
        window.prompt("Kopieren (Strg+C) und bestätigen:", txt);
      }
    });
  }
})();
