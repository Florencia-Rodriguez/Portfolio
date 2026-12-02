const DURACION_SEGUNDOS = 180;

(function () {
  "use strict";

  const pad = (n) => String(n).padStart(2, "0");
  const byId = (id) => document.getElementById(id);
  const clean = (v) => (v === null || v === undefined ? "" : String(v).trim());
  const esc = (v) =>
    clean(v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  const closest = (e, sel) =>
    e.target && typeof e.target.closest === "function"
      ? e.target.closest(sel)
      : null;
  const media = (q) => !!(window.matchMedia && window.matchMedia(q).matches);
  const reduceMotion = () => media("(prefers-reduced-motion: reduce)");

  /* ---------- Menú hamburguesa (celulares) ---------- */
  function initMenu() {
    const burger = byId("burger");
    const menu = byId("menu");
    if (!burger || !menu) return; // si falta algo, el menú queda visible como siempre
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
      if (
        isOpen() &&
        e.target &&
        !menu.contains(e.target) &&
        !burger.contains(e.target)
      )
        setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen()) {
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

  /* ---------- Efecto de letras del título (igual que en las otras páginas) ---------- */
  function split(el) {
    const text = clean(el.textContent);
    let i = 0;
    el.setAttribute("aria-label", text);
    el.innerHTML = text
      .split(/\s+/)
      .filter(Boolean)
      .map(
        (w) =>
          '<span class="w">' +
          Array.from(w)
            .map(
              (c) =>
                '<span class="char" aria-hidden="true" style="--i:' +
                i++ +
                '">' +
                esc(c) +
                "</span>",
            )
            .join("") +
          "</span>",
      )
      .join(" ");
  }

  /* ---------- Cinta de disciplinas: se repite sola para que el bucle no tenga cortes ---------- */
  function initTicker() {
    const track = byId("smTrack");
    if (!track) return;
    const list = track.querySelector("ul");
    if (!list) return;

    function build() {
      Array.from(track.querySelectorAll("ul[data-clone]")).forEach((n) =>
        n.remove(),
      );
      const w = list.getBoundingClientRect().width;
      if (!w) return;
      const copies = Math.ceil(window.innerWidth / w) + 1;
      for (let i = 1; i < copies; i++) {
        const c = list.cloneNode(true);
        c.setAttribute("aria-hidden", "true");
        c.setAttribute("data-clone", "");
        track.appendChild(c);
      }
      track.style.setProperty("--sm-shift", w + "px");
      track.style.animationDuration = Math.max(12, w / 45) + "s"; // ~45 px por segundo
    }
    build();
    let t = 0;
    window.addEventListener("resize", () => {
      clearTimeout(t);
      t = setTimeout(build, 200);
    });
  }

  /* ---------- Escenas, timecode y barra de progreso (todo guiado por el scroll) ---------- */
  function initScroll() {
    const scenes = Array.from(document.querySelectorAll(".sm-scene"));
    const sceneLabel = byId("smScene");
    const tc = byId("smTc");
    const bar = document.querySelector(".bar");
    const frames = 24; // fotogramas por segundo del timecode

    // Numeración automática de las escenas
    scenes.forEach((s, i) => {
      const n = s.querySelector(".sm-n");
      if (n) n.textContent = pad(i + 1);
    });

    let active = -1;
    function setActive(i) {
      if (i === active) return;
      active = i;
      scenes.forEach((s, k) => s.classList.toggle("is-active", k === i));
      if (sceneLabel && scenes[i]) {
        const name = scenes[i].querySelector(".sm-name");
        sceneLabel.textContent =
          "Esc. " +
          pad(i + 1) +
          " / " +
          pad(scenes.length) +
          (name ? " · " + clean(name.textContent) : "");
      }
    }

    function formatTc(p) {
      const total = Math.round(
        Math.max(0, Math.min(1, p)) * DURACION_SEGUNDOS * frames,
      );
      const ff = total % frames;
      const s = Math.floor(total / frames);
      return (
        pad(Math.floor(s / 3600)) +
        ":" +
        pad(Math.floor((s % 3600) / 60)) +
        ":" +
        pad(s % 60) +
        ":" +
        pad(ff)
      );
    }

    function update() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (bar) bar.style.transform = "scaleX(" + Math.min(p, 1) + ")";
      if (tc) tc.textContent = formatTc(p);
      if (scenes.length) {
        // la escena activa es la más cercana al 55% de la altura de la pantalla
        const focus = window.innerHeight * 0.55;
        let best = 0;
        let bestD = Infinity;
        scenes.forEach((s, i) => {
          const r = s.getBoundingClientRect();
          const d = Math.abs(r.top + r.height / 2 - focus);
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        });
        setActive(best);
      }
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ---------- GIF: pausa (accesibilidad) y detalle de movimiento ---------- */
  function initGif() {
    const frame = byId("smFrame");
    const gif = byId("smGif");
    const canvas = byId("smFreeze");
    const btn = byId("smPause");
    const figIn = byId("smFigIn");
    const stage = byId("smStage");
    if (!frame || !gif) return;

    let paused = false;
    function setPaused(on) {
      if (on === paused) return;
      if (on) {
        // Congela el fotograma actual dibujándolo en un canvas
        if (!canvas || !gif.naturalWidth) return;
        try {
          canvas.width = gif.naturalWidth;
          canvas.height = gif.naturalHeight;
          canvas.getContext("2d").drawImage(gif, 0, 0);
        } catch (err) {
          return;
        }
      }
      paused = on;
      frame.classList.toggle("is-paused", on);
      if (btn) {
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        btn.textContent = on ? "Reanudar animación" : "Pausar animación";
      }
    }

    function missing() {
      frame.classList.add("is-missing");
      if (btn) btn.hidden = true;
    }
    function loaded() {
      if (!gif.naturalWidth) return missing();
      // Si la persona pidió menos movimiento en su dispositivo, el GIF arranca en pausa
      if (reduceMotion()) setPaused(true);
    }
    gif.addEventListener("load", loaded);
    gif.addEventListener("error", missing);
    if (gif.complete) loaded();
    if (btn) btn.addEventListener("click", () => setPaused(!paused));

    // Detalle: el GIF acompaña muy suavemente al cursor (solo con mouse y sin "menos movimiento")
    if (
      figIn &&
      stage &&
      media("(hover: hover) and (pointer: fine)") &&
      !reduceMotion()
    ) {
      let raf = 0;
      stage.addEventListener("pointermove", (e) => {
        if (raf) return;
        raf = window.requestAnimationFrame(() => {
          raf = 0;
          const r = stage.getBoundingClientRect();
          const nx = (e.clientX - (r.left + r.width / 2)) / r.width;
          const ny = (e.clientY - (r.top + r.height / 2)) / r.height;
          figIn.style.setProperty("--tx", (-nx * 16).toFixed(1) + "px");
          figIn.style.setProperty("--ty", (-ny * 10).toFixed(1) + "px");
          figIn.style.setProperty("--rz", (nx * 1.2).toFixed(2) + "deg");
        });
      });
      stage.addEventListener("pointerleave", () => {
        figIn.style.setProperty("--tx", "0px");
        figIn.style.setProperty("--ty", "0px");
        figIn.style.setProperty("--rz", "0deg");
      });
    }
  }

  const title = byId("smTitle");
  if (title) split(title);
  initMenu();
  initTicker();
  initScroll();
  initGif();
})();
