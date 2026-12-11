/* Calcul des quantités du carnet.
   Toute quantité qui doit suivre le nombre de parts s'écrit entre accolades, n'importe où
   (ingrédients, étapes, astuces, notes) :
     {600 g}                      poids ou volume (g, kg, ml, cl, l, cm)
     {1-2 c. à soupe}             fourchette, affichée "1 à 2 c. à soupe"
     {2 gousse|gousses}           forme au singulier | forme au pluriel
     {#5 œuf|œufs}                # = toujours un nombre entier (œufs, boules, tacos...)
   Les nombres sans accolades (temps, températures, tailles) ne bougent jamais. */
(function (root) {
  
  function kind(rest) {
    const r = rest.toLowerCase();
    const w = r.split(/[\s,(]/)[0];
    if (w === "g" || w === "gr") return "g";
    if (w === "kg") return "kg";
    if (w === "ml") return "ml";
    if (w === "cl") return "cl";
    if (w === "l") return "l";
    if (w === "cm") return "cm";
    if (/^(c\.|cuill|tasse|verre)/.test(r) || /^(grosse|petite)s? (c\.|cuill)/.test(r)) return "spoon";
    return "count";
  }
  function step(k, x) {
    switch (k) {
      case "g": case "ml": return x < 5 ? 0.5 : x < 250 ? 1 : x < 1000 ? 5 : 10;
      case "kg": case "l": return 0.05;
      case "cl": return x < 10 ? 0.5 : 1;
      case "cm": return 0.5;
      case "spoon": return x < 4 ? 0.25 : x < 10 ? 0.5 : 1;
      case "int": return 1;
      default: return x < 3 ? 0.5 : 1;
    }
  }
  function fmt(x) {
    return String(Math.round(x * 100) / 100).replace(".", ",");
  }
  function one(v, kd, f) {
    if (f === 1) return v;
    const x = v * f, s = step(kd, x);
    return Math.max(s, Math.round(x / s) * s);
  }
  /* Remplace chaque {…} par sa valeur pour le facteur f. wrap(nombre, mot) habille la quantité.
     {|s} ou {|es} (sans nombre) accorde un mot avec la quantité qui précède. */
  const NUM = /^(#?)(\d+(?:[.,]\d+)?)(?:-(\d+(?:[.,]\d+)?))?\s*([\s\S]*)$/;
  function render(text, f, wrap) {
    if (text == null || text === "") return "";
    wrap = wrap || ((n, w) => w ? n + "\u00a0" + w : n);
    let big = false;
    return String(text).replace(/\{([^{}]*)\}/g, (m, inner) => {
      const bar = inner.indexOf("|");
      const head = (bar < 0 ? inner : inner.slice(0, bar)).trim();
      const plur = bar < 0 ? null : inner.slice(bar + 1).trim();
      const p = head.match(NUM);
      if (!p) return big && plur != null ? plur : head;
      const [, hash, a, b, rest] = p;
      let kd = kind(rest); if (hash) kd = "int";
      const va = one(parseFloat(a.replace(",", ".")), kd, f);
      const vb = b != null ? one(parseFloat(b.replace(",", ".")), kd, f) : null;
      let num = fmt(va);
      if (vb != null && vb !== va) num += " à " + fmt(vb);
      big = (vb != null ? vb : va) >= 2;
      const word = plur != null && big ? plur : rest.trim();
      return wrap(num, word);
    });
  }
  root.QTE = { render };
})(typeof window !== "undefined" ? window : globalThis);
