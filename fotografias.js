/* ==========================================================================
   fotografias.js — Sección "Fotografías"

   ► TODO LO QUE EDITÁS ESTÁ ACÁ ARRIBA: colecciones (pilas), portadas, fotos y flores.
   ► La lógica está más abajo y no hace falta tocarla.

   CADA COLECCIÓN = UNA PILA DE POLAROIDS
     id           → identificador corto, sin espacios (ej: "retratos")
     nombre       → se escribe en el borde del Polaroid de portada
     descripcion  → texto que aparece al abrir la colección
     portada      → ► LA FOTO DE PORTADA DE LA PILA. Cambiá esta ruta y listo.
                    Si la dejás vacía "", se usa la primera foto de la colección.
                    No hace falta que la portada esté también en "fotos".
     posicion     → (opcional) para mover la pila a mano: { x: 20, y: 40, rot: -4 }
                    x/y en píxeles, rot en grados. Si lo omitís, se acomoda sola.
     fotos        → lista de fotografías de la colección

   CADA FOTOGRAFÍA
     src     → ruta de la imagen (ej: "assets/fotografias/retrato-01.jpg")
     alt     → descripción para lectores de pantalla (importante para accesibilidad; si queda vacío se usa el título)
     titulo  → título (opcional: si lo dejás vacío "", no se muestra)
     pie     → pie de foto (opcional)

   ► PARA AGREGAR UNA CATEGORÍA: copiá un bloque { ... }, pegalo en la lista y cambialo.
   ► PARA QUITARLA: borrá el bloque. PARA REORDENAR: movelo de lugar.
   ► Las pilas se acomodan solas en pantalla, no hay que tocar el HTML.
   ► IMÁGENES EN 3 TAMAÑOS (para que la página cargue rápido)
     Cada foto existe en tres versiones con el MISMO nombre, en carpetas distintas:
       assets/fotografias/mini/foto.webp   → miniaturas de las pilas (~640 px)
       assets/fotografias/medio/foto.webp  → galería 3D y vista previa del visor (~1200 px)
       assets/fotografias/foto.webp        → versión grande, solo se descarga al ampliar (~2000 px)
     En "src" se escribe SIEMPRE la ruta de la versión grande; el código arma las otras solo.
     Si una foto no tiene sus versiones mini/medio, se usa la grande (no se rompe nada).
   ► TAMAÑO DE LAS PILAS: todas las portadas se muestran con la MISMA proporción, así ninguna
     pila pesa más que otra (se cambia en PORTADA_PROPORCION, más abajo).
     Si en una portada se corta algo importante, agregá en esa colección una línea opcional:
        enfoque: "50% 20%",   // dónde se centra el recorte: "izquierda-derecha arriba-abajo"
                              // 50% 50% = centro · 50% 0% = arriba · 50% 100% = abajo
   Los textos son texto plano. Comillas dobles dentro de un texto: escribilas \"así\".
   ========================================================================== */

// ► BOTÓN "TODAS" (desactivado por ahora)
//   Para ACTIVARLO: sacá las // del bloque de abajo. Para DESACTIVARLO: volvé a ponerlas.
//   Crea una pila extra con todas las fotos (sin repetir) en orden aleatorio.
//
// const TODAS = {
//   aleatorio: true,
//   nombre: "Todas",
//   descripcion: "Todas las fotografías del portfolio, reunidas en una sola secuencia.",
// };

const COLECCIONES = [

  {
    id: "retratos",
    nombre: "Retratos",
    descripcion: "",
    portada: "assets/fotografias/retratos/paisaje8.webp",
    fotos: [
      { src: "assets/fotografias/retratos/paisaje8.webp", alt: "", titulo: "", pie: "" },
      { src: "assets/fotografias/retratos/IMG_6354.webp", alt: "", titulo: "", pie: "" },
      { src: "assets/fotografias/retratos/retrato6.webp", alt: "", titulo: "", pie: "" },
      { src: "assets/fotografias/retratos/retrato1.webp", alt: "", titulo: "", pie: "" },
      { src: "assets/fotografias/retratos/retrato2.webp", alt: "", titulo: "", pie: "" },
      // { src: "assets/fotografias/retratos/retrato3.webp", alt: "", titulo: "", pie: "" },
      // { src: "assets/fotografias/retratos/IMG_6354.webp", alt: "", titulo: "", pie: "" },
      // { src: "assets/fotografias/retratos/paisaje8.webp", alt: "", titulo: "", pie: "" },
    ],
  },
    {
    id: "editorial",
    nombre: "Editorial y moda",
    descripcion: "Series pensadas desde la luz, el vestuario y la locación al servicio de una idea.",
    portada: "assets/fotografias/moda/merlina3.webp", // ◄ cambiá esta ruta para elegir la portada
    enfoque: "50% 20%", // la portada es vertical: este valor sube el recorte para que quede la cara y no los pies
    fotos: [
      { src: "assets/fotografias/moda/merlina3.webp", alt: "", titulo: "Sesión fotográfica de moda - Merlina", pie: "" },
      { src: "assets/fotografias/moda/merlina11.webp", alt: "", titulo: "Sesión fotográfica de moda - Merlina", pie: "" },
      { src: "assets/fotografias/moda/merlina1.webp", alt: "", titulo: "Sesión fotográfica de moda - Merlina", pie: "" },
      { src: "assets/fotografias/moda/merlina2.webp", alt: "", titulo: "Sesión fotográfica de moda - Merlina", pie: "" },
      { src: "assets/fotografias/moda/merlina5.webp", alt: "", titulo: "Sesión fotográfica de moda - Merlina", pie: "" },
      { src: "assets/fotografias/moda/merlina9.webp", alt: "", titulo: "Sesión fotográfica de moda - Merlina", pie: "" },
      { src: "assets/fotografias/moda/merlina4.webp", alt: "", titulo: "Sesión fotográfica de moda - Merlina", pie: "" },
      { src: "assets/fotografias/moda/merlina00.webp", alt: "", titulo: "Sesión fotográfica de moda - Merlina", pie: "" },
    ],
  },
  {
    id: "naturaleza",
    nombre: "Naturaleza",
    descripcion: "",
    portada: "assets/fotografias/naturaleza/paisaje4.webp",
    fotos: [
      { src: "assets/fotografias/naturaleza/paisaje4.webp", alt: "", titulo: "Lake Tahoe - California", pie: "" },
      { src: "assets/fotografias/naturaleza/paisaje3.webp", alt: "", titulo: "", pie: "" },
      { src: "assets/fotografias/naturaleza/IMG_9473.webp", alt: "", titulo: "", pie: "" },
      { src: "assets/fotografias/naturaleza/IMG_9449.webp", alt: "", titulo: "", pie: "" },
      { src: "assets/fotografias/naturaleza/paisaje1.webp", alt: "", titulo: "", pie: "" },
      { src: "assets/fotografias/naturaleza/IMG_9549.webp", alt: "", titulo: "", pie: "" },
      { src: "assets/fotografias/naturaleza/IMG_9498.webp", alt: "", titulo: "", pie: "" },
    ],
  },
  // ► BACKSTAGE (desactivada: todavía no están las fotos).
  //   Cuando subas las imágenes a assets/fotografias/, corregí las rutas de abajo y sacá las // de cada línea.
  // {
  //   id: "backstage",
  //   nombre: "Backstage",
  //   descripcion: "Lo que pasa detrás de cámara: ensayos, montajes y rodajes.",
  //   portada: "assets/fotografias/REEMPLAZAR-backstage-01.jpg",
  //   fotos: [
  //     { src: "assets/fotografias/REEMPLAZAR-backstage-01.jpg", alt: "", titulo: "", pie: "" },
  //     { src: "assets/fotografias/REEMPLAZAR-backstage-02.jpg", alt: "", titulo: "", pie: "" },
  //     { src: "assets/fotografias/REEMPLAZAR-backstage-03.jpg", alt: "", titulo: "", pie: "" },
  //   ],
  // },
  // Ejemplo para sumar otra categoría (sacá las // y completá):
  // {
  //   id: "personal",
  //   nombre: "Personal",
  //   descripcion: "Imágenes sueltas, sin encargo.",
  //   portada: "assets/fotografias/personal-01.jpg",
  //   fotos: [
  //     { src: "assets/fotografias/personal-01.jpg", alt: "…", titulo: "", pie: "" },
  //   ],
  // },
];

// ► FLORES PRENSADAS DEL FONDO
//   Ahora son un componente compartido (flores.js / flores.css).
//   Se configuran en fotografias.html, en el <div class="flora" data-flores ...>:
//   data-cantidad, data-semilla, data-movimiento, data-tipos, etc.

/* ==========================================================================
   LÓGICA (no hace falta tocar nada de acá para abajo)
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- Utilidades ---------- */
  const pad = (n) => String(n).padStart(2, "0");
  const byId = (id) => document.getElementById(id);
  const clean = (v) => (v === null || v === undefined ? "" : String(v).trim());
  const esc = (v) =>
    clean(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
  const shuffle = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  };
  const closest = (e, sel) => (e.target && typeof e.target.closest === "function" ? e.target.closest(sel) : null);
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  // Versiones de cada foto: "a/b/foto.webp" → "a/b/mini/foto.webp" (o /medio/)
  const variante = (src, tipo) => {
    const i = src.lastIndexOf("/");
    return src.slice(0, i + 1) + tipo + "/" + src.slice(i + 1);
  };
  // Si falla la versión liviana, se reintenta una sola vez con la original (data-orig)
  const reintentar = (img) => {
    const orig = img.getAttribute("data-orig");
    if (!orig || img.dataset.retry === "1") return false;
    img.dataset.retry = "1";
    img.src = orig;
    return true;
  };
  const reduceMotion = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  // Números al azar repetibles (misma semilla = mismo resultado)
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- Menú hamburguesa (celulares) ---------- */
  function initMenu() {
    const burger = byId("burger");
    const menu = byId("menu");
    if (!burger || !menu) return;
    document.documentElement.classList.add("js");

    const isOpen = () => menu.classList.contains("open");
    function setOpen(open) {
      menu.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    }
    burger.addEventListener("click", () => setOpen(!isOpen()));
    menu.addEventListener("click", (e) => {
      if (closest(e, "a")) setOpen(false);
    });
    document.addEventListener("click", (e) => {
      if (isOpen() && e.target && !menu.contains(e.target) && !burger.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen()) {
        e.stopImmediatePropagation();
        setOpen(false);
        burger.focus();
      }
    });
    if (window.matchMedia) {
      const mq = window.matchMedia("(min-width: 768px)");
      const onChange = (ev) => {
        if (ev.matches) setOpen(false);
      };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  /* ---------- Efecto de letras del título ---------- */
  function split(el, txt) {
    const text = clean(txt);
    let i = 0;
    el.setAttribute("aria-label", text);
    el.innerHTML = text
      .split(/\s+/)
      .filter(Boolean)
      .map(
        (w) =>
          '<span class="w">' +
          Array.from(w)
            .map((c) => '<span class="char" aria-hidden="true" style="--i:' + i++ + '">' + esc(c) + "</span>")
            .join("") +
          "</span>",
      )
      .join(" ");
  }

  /* ---------- Flores prensadas (SVG dibujadas por código, sin imágenes) ---------- */
  // Colores: los del sitio (rosa, crema) + un rosa más profundo y un verde salvia apagado para las hojas
  /* ---------- Datos: se normalizan para que un dato faltante nunca rompa nada ---------- */
  function normalizeData() {
    const used = {};
    const cols = (Array.isArray(COLECCIONES) ? COLECCIONES : []).filter(isObj).map((c, ci) => {
      let id = clean(c.id).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "coleccion-" + (ci + 1);
      while (used[id]) id += "-" + (ci + 1);
      used[id] = true;
      const fotos = (Array.isArray(c.fotos) ? c.fotos : []).filter(isObj).map((f) => ({
        src: clean(f.src),
        alt: clean(f.alt),
        titulo: clean(f.titulo),
        pie: clean(f.pie),
      }));
      const p = isObj(c.posicion) ? c.posicion : null;
      return {
        id: id,
        nombre: clean(c.nombre) || "Colección " + (ci + 1),
        descripcion: clean(c.descripcion),
        portada: clean(c.portada) || (fotos[0] ? fotos[0].src : ""),
        posicion: p ? { x: Number(p.x) || 0, y: Number(p.y) || 0, rot: Number(p.rot) || 0 } : null,
        fotos: fotos,
      };
    });

    // Si el bloque TODAS está comentado (no existe), simplemente no se crea la pila
    const t = typeof TODAS !== "undefined" && isObj(TODAS) ? TODAS : { mostrar: false };
    if (t.mostrar !== false && cols.length > 1) {
      const seen = {};
      const all = [];
      cols.forEach((c) =>
        c.fotos.forEach((f) => {
          if (f.src && seen[f.src]) return;
          if (f.src) seen[f.src] = true;
          all.push(f);
        }),
      );
      if (t.aleatorio !== false) shuffle(all);
      cols.unshift({ id: "todas", nombre: clean(t.nombre) || "Todas", descripcion: clean(t.descripcion), portada: all[0] ? all[0].src : "", posicion: null, fotos: all });
    }
    return cols;
  }

  /* ---------- Archivo + galería 3D + visor ---------- */
  function initGallery() {
    const REQUIRED = [
      "piles", "gx", "gxBody", "gxTitle", "gxKicker", "gxClose", "colDesc",
      "cf", "stage", "track", "cfEmpty", "prev", "next", "cfInfo", "cfTitle", "cfCaption", "cfCount", "cfProgress",
      "lb", "lbStage", "lbImg", "lbMissing", "lbPrev", "lbNext", "lbClose", "lbCount", "lbFoot", "lbTitle", "lbCaption",
    ];
    const missing = REQUIRED.filter((id) => !byId(id));
    if (missing.length) {
      console.error("fotografias.js: faltan estos elementos en fotografias.html → " + missing.join(", "));
      return;
    }
    const el = {};
    REQUIRED.forEach((id) => (el[id] = byId(id)));
    const heroTitle = byId("hTitle");
    if (heroTitle) split(heroTitle, heroTitle.textContent);

    const collections = normalizeData();
    let photos = [];
    let slides = [];
    let index = 0;
    let suppressClick = false;

    // Proporción (ancho / alto) de la foto de TODAS las portadas de las pilas.
    // 1 = cuadrada · 0.8 = vertical (4:5) · 1.25 = horizontal (5:4). Con valor fijo las pilas quedan parejas.
    const PORTADA_PROPORCION = 1;
    const MAX_SIDE = 4; // cuántas fotos a cada lado se ven en perspectiva
    const P = 1500; // debe coincidir con "perspective" del CSS
    // Proporción total del Polaroid según la foto (borde 5% a los lados y 16% abajo; debe coincidir con el CSS)
    const polaroidRatio = (r) => 1 / (0.9 / r + 0.21);

    if (!collections.length) {
      el.piles.innerHTML = '<p class="lead">Próximamente: estoy preparando esta sección.</p>';
      return;
    }

    /* ----- Pilas de Polaroids ----- */
    function renderPiles() {
      const r = rng(31);
      el.piles.innerHTML = collections
        .map((c, i) => {
          const o = c.posicion || { x: Math.round((r() - 0.5) * 40), y: Math.round(r() * 14), rot: Math.round((r() - 0.5) * 8 * 10) / 10 };
          const backs = c.fotos.filter((f) => f.src && f.src !== c.portada).slice(0, 2);
          const n = c.fotos.length;
          const label = c.nombre + ", " + n + (n === 1 ? " fotografía" : " fotografías");
          const backHTML = backs
            .map((f, k) => '<span class="pcard back b' + (k + 1) + '" aria-hidden="true"><span class="pwin"><img src="' + esc(variante(f.src, "mini")) + '" data-orig="' + esc(f.src) + '" alt="" loading="lazy" decoding="async" draggable="false"></span></span>')
            .reverse()
            .join("");
          return (
            '<div class="pile-cell" role="listitem" style="--i:' + i + ";--dx:" + o.x + "px;--dy:" + o.y + "px;--rot:" + o.rot + 'deg">' +
            '<button type="button" class="pile" style="--r:' + PORTADA_PROPORCION + '" data-id="' + esc(c.id) + '" aria-haspopup="dialog" aria-label="Abrir la colección ' + esc(label) + '">' +
            backHTML +
            '<span class="pcard top"><span class="pwin">' +
            (c.portada ? '<img src="' + esc(variante(c.portada, "mini")) + '" data-orig="' + esc(c.portada) + '" alt="" decoding="async" draggable="false"' + (c.enfoque ? ' style="object-position:' + esc(c.enfoque) + '"' : "") + (i === 0 ? ' fetchpriority="high"' : "") + (i < 4 ? "" : ' loading="lazy"') + ">" : "") +
            '</span><span class="plabel"><b>' + esc(c.nombre) + "</b><small>" + pad(n) + "</small></span></span>" +
            "</button></div>"
          );
        })
        .join("");

      Array.from(el.piles.querySelectorAll(".pile")).forEach((btn) => {
        const img = btn.querySelector(".top img");
        if (!img) return btn.classList.add("is-missing");
        const ok = () => {
          if (!img.naturalWidth) {
            if (reintentar(img)) return;
            return btn.classList.add("is-missing");
          }
          // La proporción de la portada es fija (PORTADA_PROPORCION): todas las pilas quedan del mismo tamaño
        };
        img.addEventListener("load", ok);
        img.addEventListener("error", () => {
          if (!reintentar(img)) btn.classList.add("is-missing");
        });
        if (img.complete) ok();
        // Leve inclinación 3D siguiendo el mouse (solo con mouse)
        btn.addEventListener("pointermove", (e) => {
          if (e.pointerType !== "mouse" || reduceMotion()) return;
          const b = btn.getBoundingClientRect();
          btn.style.setProperty("--ty", ((e.clientX - b.left) / b.width - 0.5) * 10 + "deg");
          btn.style.setProperty("--tx", (-((e.clientY - b.top) / b.height - 0.5) * 8) + "deg");
        });
        btn.addEventListener("pointerleave", () => {
          btn.style.removeProperty("--tx");
          btn.style.removeProperty("--ty");
        });
      });
    }

    /* ----- Diapositivas de la galería 3D (Polaroids) ----- */
    function slideHTML(f, i) {
      const alt = f.alt || f.titulo || "Fotografía " + (i + 1);
      return (
        '<button type="button" class="cf-slide" data-i="' + i + '" tabindex="-1">' +
        '<span class="cf-frame" data-label="Foto ' + pad(i + 1) + "\nimagen no disponible\">" +
        (f.src ? '<img src="' + esc(variante(f.src, "medio")) + '" data-orig="' + esc(f.src) + '" alt="' + esc(alt) + '" decoding="async" draggable="false"' + (i === 0 ? ' fetchpriority="high"' : "") + (i < 3 ? "" : ' loading="lazy"') + ">" : "") +
        "</span></button>"
      );
    }
    function setRatio(s, photoRatio) {
      const R = polaroidRatio(photoRatio);
      s.dataset.r = String(R);
      s.style.setProperty("--r", String(R));
    }
    function markMissing(slide) {
      setRatio(slide, 0.8);
      const frame = slide.firstChild;
      if (frame) frame.classList.add("is-missing");
      layout();
    }
    function buildSlides() {
      el.track.innerHTML = photos.map(slideHTML).join("");
      slides = Array.from(el.track.children);
      slides.forEach((s) => {
        const img = s.querySelector("img");
        if (!img) return markMissing(s);
        const ok = () => {
          if (!img.naturalWidth) {
            if (reintentar(img)) return;
            return markMissing(s);
          }
          setRatio(s, img.naturalWidth / img.naturalHeight);
          layout();
        };
        img.addEventListener("load", ok);
        img.addEventListener("error", () => {
          if (!reintentar(img)) markMissing(s);
        });
        if (img.complete) ok();
      });
    }

    const frameW = (i) => {
      const s = slides[i];
      if (!s) return 0;
      return Math.min(s.offsetWidth, s.offsetHeight * (Number(s.dataset.r) || 0.8));
    };

    // Posiciona cada foto en el espacio 3D según su distancia a la foto central
    function layout() {
      if (!slides.length) return;
      const stageW = el.stage.clientWidth;
      const small = stageW < 640;
      const angle = small ? 50 : 58;
      const cos = Math.cos((angle * Math.PI) / 180);
      const gap = small ? 8 : 28;
      const stack = Math.max(24, Math.min(64, stageW * 0.05));
      const wc = frameW(index);

      slides.forEach((s, i) => {
        const o = i - index;
        const a = Math.abs(o);
        const d = Math.sign(o);
        let x = 0, z = 0, ry = 0;
        if (a > 0) {
          const x1 = wc / 2 + gap + (frameW(index + d) * cos) / 2;
          z = -(160 + (a - 1) * 80);
          x = d * (x1 + (a - 1) * stack) * ((P - z) / P);
          ry = -d * angle;
        }
        const visible = a <= MAX_SIDE;
        s.style.transform = "translate3d(" + x.toFixed(1) + "px,0," + z + "px) rotateY(" + ry + "deg)";
        s.style.zIndex = String(100 - a);
        s.style.opacity = visible ? String(Math.max(0.3, 1 - Math.max(0, a - 1) * 0.22)) : "0";
        s.style.visibility = visible ? "visible" : "hidden";
        s.classList.toggle("is-current", a === 0);
        s.tabIndex = a === 0 ? 0 : -1;
        const f = photos[i];
        const name = f.titulo || f.alt || "fotografía " + (i + 1);
        s.setAttribute("aria-label", a === 0 ? "Ampliar la fotografía " + (i + 1) + " de " + photos.length + ": " + name : "Ir a la fotografía " + (i + 1) + ": " + name);
      });
    }

    function updateInfo() {
      const n = photos.length;
      const f = photos[index];
      el.cfInfo.hidden = !n;
      el.cfEmpty.hidden = n > 0;
      el.cf.classList.toggle("is-empty", !n);
      if (!n || !f) return;
      el.cfTitle.textContent = f.titulo;
      el.cfTitle.hidden = !f.titulo;
      el.cfCaption.textContent = f.pie;
      el.cfCaption.hidden = !f.pie;
      el.cfCount.textContent = pad(index + 1) + " / " + pad(n);
      el.cfProgress.style.setProperty("--p", String((index + 1) / n));
      el.prev.setAttribute("aria-disabled", index === 0 ? "true" : "false");
      el.next.setAttribute("aria-disabled", index === n - 1 ? "true" : "false");
    }

    function preload(i) {
      for (let k = i - 3; k <= i + 3; k++) {
        const img = slides[k] && slides[k].querySelector("img");
        if (img && img.loading === "lazy") img.loading = "eager";
      }
    }

    function goTo(i, focus) {
      if (!slides.length) return;
      index = clamp(i, 0, slides.length - 1);
      preload(index);
      layout();
      updateInfo();
      if (focus) slides[index].focus({ preventScroll: true });
    }

    window.addEventListener("resize", () => window.requestAnimationFrame(layout));
    el.prev.addEventListener("click", () => goTo(index - 1));
    el.next.addEventListener("click", () => goTo(index + 1));

    // Arrastrar / deslizar para recorrer
    let drag = null;
    let moved = 0;
    el.stage.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      drag = { x: e.clientX, i: index, id: e.pointerId };
      moved = 0;
    });
    window.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 8) {
        el.stage.classList.add("is-dragging");
        goTo(drag.i + Math.round(-dx / 100));
      }
    });
    const endDrag = () => {
      if (!drag) return;
      drag = null;
      el.stage.classList.remove("is-dragging");
      if (moved > 8) {
        suppressClick = true;
        setTimeout(() => (suppressClick = false), 60);
      }
    };
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    // Clic en una foto: la central se amplía, las laterales pasan al centro
    el.track.addEventListener("click", (e) => {
      const s = closest(e, ".cf-slide");
      if (!s || suppressClick) return;
      const i = Number(s.dataset.i);
      if (i === index) openLightbox(i);
      else goTo(i, true);
    });

    /* ----- Galería de colección (se abre sobre el archivo) ----- */
    const gx = { open: false, closing: false, pushed: false, pile: null, scrollY: 0, timer: 0 };
    const lb = { index: 0, pushed: false, swiped: false, token: 0 };
    const isLbOpen = () => !el.lb.hidden;

    function lockScroll() {
      gx.scrollY = window.scrollY || 0;
      document.documentElement.style.overflowY = "scroll"; // mantiene el ancho: la página no "salta"
      document.body.style.position = "fixed";
      document.body.style.top = -gx.scrollY + "px";
      document.body.style.width = "100%";
    }
    function unlockScroll() {
      document.documentElement.style.overflowY = "";
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      window.scrollTo(0, gx.scrollY);
    }
    function setInert(nodes, on) {
      nodes.forEach((node) => {
        if (!node) return;
        if (on) node.setAttribute("inert", "");
        else node.removeAttribute("inert");
      });
    }
    const pageNodes = () => [document.querySelector("header.nav"), document.querySelector("main"), document.querySelector("footer")];

    function openCollection(id, pile) {
      if (gx.open || gx.closing) return;
      const col = collections.find((c) => c.id === id);
      if (!col) return;
      photos = col.fotos;
      gx.pile = pile;
      try {
        history.pushState({ gx: true }, "", "#coleccion"); // primero el historial: guarda la posición real del scroll
        gx.pushed = true;
      } catch (err) {
        gx.pushed = false;
      }
      gx.open = true;
      lockScroll();
      setInert(pageNodes(), true);

      el.gxTitle.textContent = col.nombre;
      el.gxKicker.textContent = "Colección ✦ " + pad(collections.indexOf(col) + 1) + " / " + pad(collections.length);
      el.colDesc.textContent = col.descripcion;
      el.colDesc.hidden = !col.descripcion;

      // La galería "sale" desde la pila elegida
      const b = pile.getBoundingClientRect();
      el.gxBody.style.setProperty("--fx", (b.left + b.width / 2 - window.innerWidth / 2) * 0.6 + "px");
      el.gxBody.style.setProperty("--fy", (b.top + b.height / 2 - window.innerHeight / 2) * 0.6 + "px");

      el.gx.hidden = false;
      el.gx.scrollTop = 0;
      buildSlides();
      index = 0;
      preload(0);
      layout();
      updateInfo();
      pile.classList.add("is-lifted");
      if (reduceMotion()) el.gx.classList.add("is-open");
      else window.requestAnimationFrame(() => window.requestAnimationFrame(() => el.gx.classList.add("is-open")));
      el.gxClose.focus({ preventScroll: true });
    }

    function closeCollection() {
      if (!gx.open) return;
      gx.open = false;
      gx.closing = true;
      gx.pushed = false;
      el.gx.classList.remove("is-open");
      if (gx.pile) gx.pile.classList.remove("is-lifted");
      const finish = () => {
        el.gx.hidden = true;
        el.track.innerHTML = "";
        slides = [];
        unlockScroll();
        setInert(pageNodes(), false);
        gx.closing = false;
        if (gx.pile) gx.pile.focus({ preventScroll: true });
      };
      clearTimeout(gx.timer);
      if (reduceMotion()) finish();
      else gx.timer = setTimeout(finish, 650);
    }
    // Cerrar con botón / Esc / fondo: si agregamos una entrada al historial, la sacamos con "atrás"
    function requestCloseCollection() {
      if (gx.pushed && history.state && history.state.gx && !history.state.lb) history.back();
      else closeCollection();
    }

    el.piles.addEventListener("click", (e) => {
      const p = closest(e, ".pile");
      if (p) openCollection(p.dataset.id, p);
    });
    el.gxClose.addEventListener("click", requestCloseCollection);
    // Clic en el fondo (fuera de las fotos y los botones) cierra
    el.gx.addEventListener("click", (e) => {
      if (suppressClick) return;
      if (e.target === el.gx || e.target === el.gxBody || e.target.classList.contains("gx-head")) requestCloseCollection();
    });

    /* ----- Visor (foto completa) ----- */
    function lbShow(i) {
      lb.index = clamp(i, 0, photos.length - 1);
      const f = photos[lb.index];
      el.lbCount.textContent = pad(lb.index + 1) + " / " + pad(photos.length);
      el.lbPrev.setAttribute("aria-disabled", lb.index === 0 ? "true" : "false");
      el.lbNext.setAttribute("aria-disabled", lb.index === photos.length - 1 ? "true" : "false");
      el.lbTitle.textContent = f.titulo;
      el.lbTitle.hidden = !f.titulo;
      el.lbCaption.textContent = f.pie;
      el.lbCaption.hidden = !f.pie;
      el.lbFoot.hidden = !(f.titulo || f.pie);

      const fail = () => {
        el.lbImg.hidden = true;
        el.lbMissing.hidden = false;
      };
      el.lbImg.classList.remove("is-in");
      el.lbImg.hidden = false;
      el.lbMissing.hidden = true;
      el.lbImg.alt = f.alt || f.titulo || "Fotografía " + (lb.index + 1);
      const token = ++lb.token;
      if (!f.src) fail();
      else {
        // 1) Aparece al instante la versión media (ya descargada por la galería 3D)
        // 2) En segundo plano se baja la grande y, cuando está lista, la reemplaza sin parpadeo
        el.lbImg.onload = () => el.lbImg.classList.add("is-in");
        el.lbImg.onerror = () => {
          el.lbImg.onerror = fail; // si no existe la media, se usa directamente la grande
          el.lbImg.src = f.src;
        };
        el.lbImg.src = variante(f.src, "medio");
        const big = new Image();
        big.onload = () => {
          if (token !== lb.token || el.lbImg.getAttribute("src") === f.src) return;
          el.lbImg.onerror = fail;
          el.lbImg.src = f.src;
        };
        big.src = f.src;
      }
      [lb.index - 1, lb.index + 1].forEach((k) => {
        if (photos[k] && photos[k].src) new Image().src = photos[k].src;
      });
      goTo(lb.index);
    }

    function openLightbox(i) {
      if (!photos.length || isLbOpen()) return;
      try {
        history.pushState({ gx: true, lb: true }, "", "#foto");
        lb.pushed = true;
      } catch (err) {
        lb.pushed = false;
      }
      el.lb.hidden = false;
      setInert([el.gx], true);
      lbShow(i);
      el.lbClose.focus();
    }

    function closeLightbox() {
      if (!isLbOpen()) return;
      el.lb.hidden = true;
      lb.token++; // cancela cualquier descarga pendiente de la versión grande
      el.lbImg.removeAttribute("src");
      setInert([el.gx], false);
      lb.pushed = false;
      if (slides[index]) slides[index].focus({ preventScroll: true });
    }
    function requestCloseLightbox() {
      if (lb.pushed && history.state && history.state.lb) history.back();
      else closeLightbox();
    }
    // Botón "atrás" del navegador: cierra primero el visor y después la colección
    window.addEventListener("popstate", (e) => {
      if (isLbOpen() && !(e.state && e.state.lb)) closeLightbox();
      if (gx.open && !(e.state && e.state.gx)) closeCollection();
    });

    const lbStep = (d) => {
      const next = lb.index + d;
      if (next >= 0 && next < photos.length) lbShow(next);
    };
    el.lbPrev.addEventListener("click", () => lbStep(-1));
    el.lbNext.addEventListener("click", () => lbStep(1));
    el.lbClose.addEventListener("click", requestCloseLightbox);
    el.lb.addEventListener("click", (e) => {
      if (lb.swiped) return;
      if (e.target === el.lb || (e.target.hasAttribute && e.target.hasAttribute("data-backdrop"))) requestCloseLightbox();
    });

    // Teclado: un solo manejador, con prioridad para la capa que esté arriba
    function trapTab(e, root) {
      const f = Array.from(root.querySelectorAll("button")).filter((b) => b.getAttribute("aria-disabled") !== "true" && b.tabIndex >= 0 && !b.hidden);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (!root.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", (e) => {
      if (isLbOpen()) {
        if (e.key === "Escape") {
          e.preventDefault();
          requestCloseLightbox();
        } else if (e.key === "ArrowLeft") lbStep(-1);
        else if (e.key === "ArrowRight") lbStep(1);
        else if (e.key === "Tab") trapTab(e, el.lb);
        return;
      }
      if (!gx.open) return;
      const fromSlide = !!closest(e, ".cf-slide");
      if (e.key === "Escape") requestCloseCollection();
      else if (e.key === "Tab") return trapTab(e, el.gx);
      else if (e.key === "ArrowLeft") goTo(index - 1, fromSlide);
      else if (e.key === "ArrowRight") goTo(index + 1, fromSlide);
      else if (e.key === "Home") goTo(0, fromSlide);
      else if (e.key === "End") goTo(photos.length - 1, fromSlide);
      else return;
      e.preventDefault();
    });

    // Deslizar en el visor (táctil)
    let sw = null;
    el.lbStage.addEventListener("pointerdown", (e) => {
      sw = { x: e.clientX, y: e.clientY };
    });
    el.lbStage.addEventListener("pointerup", (e) => {
      if (!sw) return;
      const dx = e.clientX - sw.x;
      const dy = e.clientY - sw.y;
      sw = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        lbStep(dx < 0 ? 1 : -1);
        lb.swiped = true;
        setTimeout(() => (lb.swiped = false), 80);
      }
    });
    el.lbStage.addEventListener("pointercancel", () => (sw = null));

    renderPiles();
  }

  initMenu();
  initGallery();
})();