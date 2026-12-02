(function () {
  "use strict";

  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const num = (v, d) =>
    v === undefined || v === "" || isNaN(Number(v)) ? d : Number(v);
  const pair = (v, d) => {
    const p = String(v || "")
      .split(",")
      .map(Number);
    return p.length === 2 && p.every((x) => !isNaN(x)) ? p : d;
  };
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const PAL = [
    ["#ffd6f3", "#e79bcb"],
    ["#faf0e6", "#dcc2a8"],
    ["#e68fc3", "#b4538c"],
  ];
  const LEAF = ["#9db39a", "#6e8b6d"];
  const f1 = (v) => (Math.round(v * 10) / 10).toString();

  const petalPath = (l, w) =>
    "M0 0C" +
    f1(-w) +
    " " +
    f1(-l * 0.35) +
    " " +
    f1(-w * 0.75) +
    " " +
    f1(-l) +
    " 0 " +
    f1(-l) +
    "C" +
    f1(w * 0.75) +
    " " +
    f1(-l) +
    " " +
    f1(w) +
    " " +
    f1(-l * 0.35) +
    " 0 0Z";

  function petals(n, len, wid, c, r, jit, rot0) {
    let s = "";
    for (let i = 0; i < n; i++) {
      const a = (360 / n) * i + (rot0 || 0) + (r() - 0.5) * 10;
      const L = len * (1 - r() * jit);
      s +=
        '<g transform="rotate(' +
        f1(a) +
        ')"><path d="' +
        petalPath(L, wid) +
        '" fill="' +
        c[0] +
        '" fill-opacity=".92" stroke="' +
        c[1] +
        '" stroke-width=".7"/>' +
        '<path d="M0 -2L0 ' +
        f1(-L * 0.72) +
        '" stroke="' +
        c[1] +
        '" stroke-opacity=".55" stroke-width=".5" fill="none"/></g>';
    }
    return s;
  }

  function leaf(len, wid, x, y, rot) {
    let v = "";
    for (let k = 1; k <= 4; k++) {
      const yy = -len * k * 0.2;
      v +=
        "M0 " +
        f1(yy) +
        "L" +
        f1(wid * 0.55) +
        " " +
        f1(yy - len * 0.1) +
        "M0 " +
        f1(yy) +
        "L" +
        f1(-wid * 0.55) +
        " " +
        f1(yy - len * 0.1);
    }
    return (
      '<g transform="translate(' +
      f1(x) +
      " " +
      f1(y) +
      ") rotate(" +
      f1(rot) +
      ')">' +
      '<path d="M0 0C' +
      wid +
      " " +
      f1(-len * 0.25) +
      " " +
      wid +
      " " +
      f1(-len * 0.75) +
      " 0 " +
      -len +
      "C" +
      -wid +
      " " +
      f1(-len * 0.75) +
      " " +
      -wid +
      " " +
      f1(-len * 0.25) +
      ' 0 0Z" fill="' +
      LEAF[0] +
      '" fill-opacity=".85" stroke="' +
      LEAF[1] +
      '" stroke-width=".7"/>' +
      '<path d="M0 0L0 ' +
      f1(-len * 0.92) +
      v +
      '" stroke="' +
      LEAF[1] +
      '" stroke-opacity=".6" stroke-width=".5" fill="none"/></g>'
    );
  }

  function onStem(head, r) {
    const bend = (r() - 0.5) * 24;
    const side = r() < 0.5 ? -1 : 1;
    return (
      '<path d="M0 -14Q' +
      f1(bend) +
      " 14 " +
      f1(bend * 0.6) +
      ' 48" fill="none" stroke="' +
      LEAF[1] +
      '" stroke-width="1.3" stroke-linecap="round" stroke-opacity=".8"/>' +
      leaf(17, 7, bend * 0.4, 24, side * 58) +
      '<g transform="translate(0 -16)">' +
      head +
      "</g>"
    );
  }

  const FLOWERS = {
    pensamiento: (r, c) =>
      onStem(
        petals(5, 21, 12, c, r, 0.25) +
          '<circle r="3" fill="' +
          c[1] +
          '"/><circle r="1.2" fill="#faf0e6"/>',
        r,
      ),
    rosa: (r, c) => {
      const swirl =
        '<path d="M-3 0Q0 -5 4 -1Q3 5 -3 3Q-6 -1 0 -3" fill="none" stroke="' +
        c[1] +
        '" stroke-width=".8"/>';
      return onStem(
        petals(6, 22, 17, c, r, 0.15, 0) +
          petals(5, 15, 12, [c[0], c[1]], r, 0.15, 28) +
          petals(4, 9, 8, [c[1], c[1]], r, 0.1, 50) +
          swirl,
        r,
      );
    },
    margarita: (r, c) =>
      onStem(
        petals(13, 22, 4.2, PAL[1], r, 0.2) +
          '<circle r="5.5" fill="' +
          c[1] +
          '"/><circle r="2" fill="#faf0e6" fill-opacity=".7"/>',
        r,
      ),
    ramita: (r) => {
      let s =
        '<path d="M-4 48Q6 10 0 -40" fill="none" stroke="' +
        LEAF[1] +
        '" stroke-width="1.2" stroke-linecap="round"/>';
      for (let k = 0; k < 5; k++) {
        const y = 38 - k * 14;
        const x = 1 + Math.sin(k) * 2;
        const L = 17 - k * 1.6;
        s +=
          leaf(L, L * 0.4, x, y, -52 + (r() - 0.5) * 14) +
          leaf(L, L * 0.4, x, y - 5, 52 + (r() - 0.5) * 14);
      }
      return s + leaf(15, 6, 0, -38, 0);
    },
    hoja: (r) => leaf(72, 22, 0, 38, (r() - 0.5) * 20),
    espiga: (r, c) => {
      let s = "";
      [
        [-22, -30],
        [4, -42],
        [24, -24],
      ].forEach((t) => {
        s +=
          '<path d="M0 48Q' +
          f1(t[0] * 0.3) +
          " 10 " +
          t[0] +
          " " +
          t[1] +
          '" fill="none" stroke="' +
          LEAF[1] +
          '" stroke-width=".9" stroke-linecap="round"/>';
        for (let k = 0; k < 5; k++) {
          s +=
            '<circle cx="' +
            f1(t[0] + (r() - 0.5) * 14) +
            '" cy="' +
            f1(t[1] + (r() - 0.5) * 14) +
            '" r="' +
            f1(1.6 + r() * 1.6) +
            '" fill="' +
            c[0] +
            '" stroke="' +
            c[1] +
            '" stroke-width=".5"/>';
        }
      });
      return s;
    },
    capullo: (r, c) =>
      onStem(
        '<path d="M0 0C9 -6 9 -22 0 -28C-9 -22 -9 -6 0 0Z" transform="translate(0 10)" fill="' +
          c[0] +
          '" stroke="' +
          c[1] +
          '" stroke-width=".8"/>' +
          leaf(9, 3.5, 0, 12, 40) +
          leaf(9, 3.5, 0, 12, -40),
        r,
      ),
  };

  function render(wrap, opts) {
    const d = wrap.dataset;
    const o = Object.assign({}, opts || {});
    const N = clamp(
      num(o.cantidad !== undefined ? o.cantidad : d.cantidad, 22),
      0,
      60,
    );
    const mobileN = clamp(
      num(
        o.cantidadMovil !== undefined ? o.cantidadMovil : d.cantidadMovil,
        12,
      ),
      0,
      60,
    );
    const r = rng(num(o.semilla !== undefined ? o.semilla : d.semilla, 7));
    const still =
      (o.movimiento !== undefined ? o.movimiento : d.movimiento) === false ||
      d.movimiento === "false";
    const size = pair(o.tamano || d.tamano, [80, 190]);
    const alpha = pair(o.opacidad || d.opacidad, [0.5, 0.8]);
    const wanted =
      o.tipos ||
      (d.tipos
        ? d.tipos.split(",").map((t) => t.trim())
        : Object.keys(FLOWERS));
    const types = wanted.filter((t) => FLOWERS[t]);
    if (!N || !types.length) {
      wrap.innerHTML = "";
      return;
    }

    // Zonas libres: rectángulo real del texto de cada elemento + un margen, en % del contenedor
    const avoid = [];
    const sel = o.evitar || d.evitar;
    const cr = wrap.getBoundingClientRect();
    if (sel && cr.width && cr.height) {
      const m = num(
        o.evitarMargen !== undefined ? o.evitarMargen : d.evitarMargen,
        size[1] * 0.4 * (window.innerWidth < 768 ? 0.62 : 1),
      );
      Array.prototype.forEach.call(document.querySelectorAll(sel), (n) => {
        const rg = document.createRange();
        rg.selectNodeContents(n);
        const b = rg.getBoundingClientRect();
        if (!b.width || !b.height) return;
        avoid.push([
          ((b.left - cr.left - m) / cr.width) * 100,
          ((b.top - cr.top - m) / cr.height) * 100,
          ((b.right - cr.left + m) / cr.width) * 100,
          ((b.bottom - cr.top + m) / cr.height) * 100,
        ]);
      });
    }
    // Modo "marco": zona central limpia (data-centro) y zona conservada (data-conservar)
    const rectsOf = (selector) => {
      const out = [];
      if (!selector || !cr.width || !cr.height) return out;
      Array.prototype.forEach.call(document.querySelectorAll(selector), (n) => {
        const b = n.getBoundingClientRect();
        if (b.width && b.height)
          out.push({
            l: b.left - cr.left,
            t: b.top - cr.top,
            r: b.right - cr.left,
            b: b.bottom - cr.top,
          });
      });
      return out;
    };
    const centerR = rectsOf(o.centro || d.centro);
    const keepR = rectsOf(o.conservar || d.conservar);
    const keepM = num(
      o.conservarMargen !== undefined ? o.conservarMargen : d.conservarMargen,
      180,
    );
    const rsig = (list) =>
      list.map((q) => [q.l, q.t, q.r, q.b].map(Math.round).join(",")).join(";");
    // Si nada cambió desde la última vez, no se vuelve a dibujar (así no se reinicia el balanceo)
    const sig = [
      N,
      mobileN,
      window.innerWidth < 768,
      avoid.map((a) => a.map(Math.round).join(",")).join(";"),
      rsig(centerR),
      rsig(keepR),
    ].join("|");
    if (wrap._sig === sig) return;
    wrap._sig = sig;

    // Posiciones al azar, pero separadas entre sí para que no se amontonen
    const pts = [];
    let tries = 0;
    while (pts.length < N && tries < N * 90) {
      tries++;
      const x = r() * 100;
      const y = r() * 100;
      if (avoid.some((a) => x > a[0] && x < a[2] && y > a[1] && y < a[3]))
        continue;
      const minD = 14 * (1 - tries / (N * 110));
      if (pts.every((p) => Math.hypot(p[0] - x, (p[1] - y) * 0.55) > minD))
        pts.push([x, y]);
    }
    const k = window.innerWidth < 768 ? 0.62 : 1;
    const inside = (q, x, y, m) =>
      x > q.l - m && x < q.r + m && y > q.t - m && y < q.b + m;
    wrap.innerHTML = pts
      .map((p, i) => {
        // OJO: el orden de los r() es el mismo de siempre, así cada flor conserva su dibujo
        const type = types[Math.floor(r() * types.length)];
        const pal = PAL[Math.floor(r() * PAL.length)];
        const s = Math.round(size[0] + r() * (size[1] - size[0]));
        const rot = Math.round(r() * 360);
        const op = (alpha[0] + r() * (alpha[1] - alpha[0])).toFixed(2);
        const dur = (9 + r() * 9).toFixed(1);
        const dl = (r() * 12).toFixed(1);
        let x = p[0];
        let y = p[1];

        if (centerR.length) {
          const S = s * k;
          const px = (x / 100) * cr.width;
          const py = (y / 100) * cr.height;
          const inCenter = centerR.some((q) => inside(q, px, py, S * 0.4));
          const nearKeep = keepR.some((q) => inside(q, px, py, keepM));
          const onText = avoid.some(
            (a) => x > a[0] && x < a[2] && y > a[1] && y < a[3],
          );
          // Se queda donde está si: está afuera de la zona central, o está junto a la foto/GIF y no pisa textos
          if (inCenter && !(nearKeep && !onText)) {
            // Se pasa al borde más cercano (izquierdo o derecho), con la misma altura
            const L = Math.min.apply(
              null,
              centerR.map((q) => q.l),
            );
            const R = Math.max.apply(
              null,
              centerR.map((q) => q.r),
            );
            const left = px - L < R - px;
            const t = Math.abs(Math.sin((i + 1) * 12.9898 + 3.1)) % 1; // "azar" fijo por flor
            const minX = -S * 0.25; // puede asomar un poco fuera de la pantalla
            const maxL = Math.max(minX, L - S * 0.5);
            const maxR = cr.width + S * 0.25;
            const minR = Math.min(maxR, R + S * 0.5);
            const nx = left
              ? minX + t * (maxL - minX)
              : minR + t * (maxR - minR);
            x = (nx / cr.width) * 100;
          }
        }
        return (
          '<i class="flor' +
          (i >= mobileN ? " m-hide" : "") +
          '" style="--x:' +
          f1(x) +
          ";--y:" +
          f1(y) +
          ";--s:" +
          s +
          ";--rot:" +
          rot +
          ";--o:" +
          op +
          ";--d:" +
          dur +
          "s;--dl:-" +
          dl +
          "s;" +
          (still ? "animation:none;" : "") +
          '">' +
          '<svg viewBox="-50 -50 100 100" focusable="false">' +
          FLOWERS[type](r, pal) +
          "</svg></i>"
        );
      })
      .join("");
  }

  function init() {
    Array.prototype.forEach.call(
      document.querySelectorAll("[data-flores]"),
      (w) => render(w),
    );
  }
  let lastW = window.innerWidth;
  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    if (window.innerWidth === lastW) return; // en celular el scroll cambia el alto: lo ignoramos
    lastW = window.innerWidth;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(init, 200);
  });
  window.addEventListener("load", init); // otra pasada cuando ya cargaron imágenes y tipografías
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(init);
  window.Flores = { render: render, init: init }; // por si querés llamarlo a mano: Flores.render(elemento, {cantidad: 10})
  // Si el contenido cambia de tamaño o se muestra/oculta algo (por ejemplo, al cambiar de vista),
  // las flores se acomodan de nuevo. Si nada cambió, init() no redibuja (ver "sig").
  function watch() {
    let reflowTimer = 0;
    const schedule = () => {
      clearTimeout(reflowTimer);
      reflowTimer = setTimeout(init, 150);
    };
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(schedule);
      Array.prototype.forEach.call(
        document.querySelectorAll("[data-flores]"),
        (w) => w.parentElement && ro.observe(w.parentElement),
      );
    }
    if (window.MutationObserver) {
      new MutationObserver(schedule).observe(document.body, {
        attributes: true,
        attributeFilter: ["hidden"],
        subtree: true,
      });
    }
  }
  function start() {
    init();
    watch();
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", start);
  else start();
})();
