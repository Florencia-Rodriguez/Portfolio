
const CONTACTO = {

  correo: "florencia.rodriguez.av@gmail.com",

  telefono: "+54 9 11 30993043",

  asunto: "Consulta desde tu portfolio",
  mensajeCorreo: "Hola Florencia, te escribo desde tu portfolio.",
  mensajeWhatsApp: "Hola Florencia, te escribo desde tu portfolio.",


  instagram: "FlorRodriguez.foto",
  instagramUrl: "https://www.instagram.com/florrodriguez.foto/",

  estado: "Activa - En búsqueda de nuevos proyectos",

  // extras: [
  //   // { etiqueta: "Instagram", texto: "@tuusuario", url: "https://instagram.com/tuusuario" },
  // ],
};


(function () {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const clean = (v) => (v === null || v === undefined ? "" : String(v).trim());
  const esc = (v) =>
    clean(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
  const closest = (e, sel) => (e.target && typeof e.target.closest === "function" ? e.target.closest(sel) : null);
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
      if (isOpen() && e.target && !menu.contains(e.target) && !burger.contains(e.target)) setOpen(false);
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

  /* ---------- Efecto de letras del título ---------- */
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
            .map((c) => '<span class="char" aria-hidden="true" style="--i:' + i++ + '">' + esc(c) + "</span>")
            .join("") +
          "</span>",
      )
      .join(" ");
  }

  /* ---------- Copiar al portapapeles ---------- */
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) {
      /* se prueba el método alternativo */
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  }

  function bindCopy(btn, text, what) {
    if (!btn) return;
    const label = btn.textContent;
    const status = byId("ctStatus");
    let timer = 0;
    btn.addEventListener("click", async () => {
      const ok = await copyText(text);
      btn.textContent = ok ? "¡Copiado!" : "No se pudo copiar";
      if (status) status.textContent = ok ? what + " copiado." : "No se pudo copiar " + what.toLowerCase() + ".";
      clearTimeout(timer);
      timer = setTimeout(() => {
        btn.textContent = label;
        if (status) status.textContent = "";
      }, 2000);
    });
  }

  /* ---------- Instagram: valida usuario y URL (solo https y solo instagram.com) ---------- */
  function parseInstagram(c) {
    const validUser = (u) => /^[A-Za-z0-9._]{1,30}$/.test(u);
    let user = clean(c.instagram).replace(/^@/, "");
    if (!validUser(user)) user = "";
    let url = "";
    try {
      const u = new URL(clean(c.instagramUrl));
      if (u.protocol === "https:" && /(^|\.)instagram\.com$/i.test(u.hostname)) {
        url = u.href;
        if (!user) {
          const first = u.pathname.split("/").filter(Boolean)[0] || "";
          if (validUser(first)) user = first;
        }
      }
    } catch (err) {
      /* sin URL válida: se arma con el usuario */
    }
    if (!url && user) url = "https://www.instagram.com/" + user + "/";
    return user && url ? { user: user, url: url } : null;
  }

  /* ---------- Datos de contacto ---------- */
  function initContacto() {
    const c = isObj(CONTACTO) ? CONTACTO : {};
    const correo = clean(c.correo);
    const telefono = clean(c.telefono);
    const digits = telefono.replace(/\D/g, "");
    const mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
    const phoneOk = digits.length >= 8 && digits.length <= 15;
    const enc = encodeURIComponent;
    let shown = 0;

    // Correo: el link principal abre Gmail ya con destinatario, asunto y mensaje
    const mailRow = byId("ctMailRow");
    if (mailRow && correo) {
      const link = byId("ctMailLink");
      link.textContent = correo;
      if (mailOk) {
        const asunto = clean(c.asunto);
        const msg = clean(c.mensajeCorreo);
        link.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + enc(correo) + "&su=" + enc(asunto) + "&body=" + enc(msg);
        byId("ctMailApp").href = "mailto:" + correo + "?subject=" + enc(asunto) + "&body=" + enc(msg);
      } else {
        // dirección con formato raro: se muestra como texto, sin links
        link.removeAttribute("href");
        byId("ctMailHint").hidden = true;
        byId("ctMailApp").hidden = true;
      }
      bindCopy(byId("ctMailCopy"), correo, "Correo");
      mailRow.hidden = false;
      shown++;
    }

    // Teléfono: el link principal abre WhatsApp (en la computadora, WhatsApp Web; en el celular, la app)
    const phoneRow = byId("ctPhoneRow");
    if (phoneRow && telefono) {
      const link = byId("ctPhoneLink");
      link.textContent = telefono;
      if (phoneOk) {
        link.href = "https://wa.me/" + digits + "?text=" + enc(clean(c.mensajeWhatsApp));
        byId("ctPhoneCall").href = "tel:+" + digits;
      } else {
        link.removeAttribute("href");
        byId("ctPhoneHint").hidden = true;
        byId("ctPhoneCall").hidden = true;
      }
      bindCopy(byId("ctPhoneCopy"), telefono, "Teléfono");
      phoneRow.hidden = false;
      shown++;
    }

    // Instagram: fila más discreta que correo y teléfono (el usuario y la URL se escriben arriba, en CONTACTO)
    const igRow = byId("ctIgRow");
    const ig = parseInstagram(c);
    if (igRow && ig) {
      byId("ctIgName").textContent = "@" + ig.user;
      byId("ctIgLink").href = ig.url;
      igRow.hidden = false;
      shown++;
    }

    // Enlaces extra (solo http / https)
    const extras = (Array.isArray(c.extras) ? c.extras : []).filter(isObj).filter((x) => clean(x.texto));
    const extraRow = byId("ctExtraRow");
    const extraList = byId("ctExtra");
    if (extraRow && extraList && extras.length) {
      extraList.innerHTML = extras
        .map((x) => {
          const url = clean(x.url);
          const label = clean(x.etiqueta);
          const text = /^https?:\/\//i.test(url)
            ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(x.texto) + " ↗</a>"
            : "<span>" + esc(x.texto) + "</span>";
          return "<li>" + (label ? '<span class="mono">' + esc(label) + "</span>" : "") + text + "</li>";
        })
        .join("");
      extraRow.hidden = false;
      shown++;
    }

    // Estado opcional
    const state = clean(c.estado);
    if (state && byId("ctState") && byId("ctStateText")) {
      byId("ctStateText").textContent = state;
      byId("ctState").hidden = false;
    }

    if (!shown && byId("ctEmpty")) byId("ctEmpty").hidden = false;
  }

  /* ---------- GIF: pausa (accesibilidad) y detalle de movimiento ---------- */
  function initGif() {
    const frame = byId("ctFrame");
    const gif = byId("ctGif");
    const canvas = byId("ctFreeze");
    const btn = byId("ctPause");
    const figIn = byId("ctFigIn");
    const stage = document.querySelector(".ct-stage");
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
    if (figIn && stage && media("(hover: hover) and (pointer: fine)") && !reduceMotion()) {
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

  /* ---------- Barra de progreso de scroll (como en el resto del sitio) ---------- */
  function initBar() {
    const bar = document.querySelector(".bar");
    if (!bar) return;
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true },
    );
    update();
  }

  const title = byId("ctTitle");
  if (title) split(title);
  initMenu();
  initContacto();
  initGif();
  initBar();
})();