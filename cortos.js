const FILMS = [
  {
    t: "Ley Primera",
    g: "Terror - Trailer",
    y: 2026,
    m: 15,
    img: "assets/portadas/leypri.webp",
    yt: "https://youtu.be/1SAuIiKxHl8",

    d: "Cortometraje en etapa de postproducción - Producción general.",
    awards: [
      "El cortometraje se encuentra actualmente en etapa de postproducción, es por eso que solo se puede visualizar el trailer.",
    ],
    notes: "",
    role: "Producción general",
    roleText:
      "Una experiencia que me permitió profundizar en la organización y coordinación de un rodaje en locaciones de características muy particulares. Filmado en su mayoría en exteriores de La Matanza y en un frigorífico abandonado, el proyecto presentó distintos desafíos relacionados con la planificación, la logística y la adaptación a cada espacio de trabajo.",
  },
  {
    t: "Se lo que hicieron el asado pasado",
    g: "Ficción, Bizarro, Parodia",
    y: 2025,
    m: 8,
    img: "assets/portadas/asado-pasado1.webp",
    yt: "https://youtu.be/Jnebv1aYsoo",

    d: 'Ganador del premio "Sala Lúcida", ganador del "Voto del público" y mención especial en el festival "Mitonka" - Jefa de producción.',
    //s: "Un accidente mortal corrompe a un grupo de amigos al hacer un pacto de silencio en plena tarde de asado. La venganza llegará desde las profundidades de una Pelopincho, cuando los muertos vivos se levanten para gritar: Sé lo que hicieron el asado pasado!",

    awards: [
      'Premio "Sala Lúcida" en el festival "Nieve Roja"',
      'Ganador del "Voto del público" en el festival "TAFIC"',
      'Mención Especial en el festival "Mitonkia"',
      'Selección oficial en el festival "Buenos Aires Rojo Sangre (BARS)"',
      'Selección oficial en el festival "CIM Sueca"',
      'Selección oficial en el festival de "Cine de Terror y Fantástico de Berisso y Ensenada"',
    ],
    notes:
      "Realizado en el marco del festival Buenos Aires Rojo Sangre (BARS), este cortometraje se desarrolló en solo 72 horas, abarcando desde el guion hasta la entrega final en contra reloj.",
    role: "Jefa de producción.",
    roleText:
      "Asumir este proyecto fue una verdadera escuela intensiva. Me permitió potenciar la resolución rápida de imprevistos, la gestión y optimización eficiente de recursos como también la coordinación del equipo bajo alta presión, reafirmando mi capacidad para liderar logísticas complejas en plazos ajustados.",
  },
  {
    t: "El último viaje",
    g: "Drama, Suspenso - Trailer",
    y: 2026,
    m: 29,
    img: "assets/portadas/ultimo-viaje1.webp",
    yt: "https://youtu.be/lXfF18Y8xTU",

    d: "Proyecto de tesis, actualmente en etapa de distribución - Jefa de producción.",
    s: "",

    awards: [
      "El cortometraje se encuentra actualmente en etapa de distribución, es por eso que solo se puede visualizar el trailer.",
    ],
    notes:
      "Este cortometraje fue mi proyecto de tesis en la Universidad de Buenos Aires (UBA) y representó un hito fundamental en mi formación. Llevar adelante una producción de esta magnitud implicó un gran desafío creativo y logístico, al desarrollarse con un presupuesto acotado y un equipo reducido. Superar estas limitaciones requerió encontrar soluciones creativas en cada etapa para lograr la visión planteada sin comprometer la calidad del resultado final.",
    role: "Jefa de producción.",
    roleText:
      "Asumí la gestión integral del proyecto desde las etapas iniciales hasta el cierre. Estuve a cargo del casting, el scouting de locaciones, la planificación del rodaje y la coordinación logística en set, asegurando la optimización de los recursos disponibles. Asimismo, gestioné el marco legal, incluyendo permisos de rodaje y contratos de cesión de derechos de imagen. Fue una experiencia de aprendizaje intensivo que fortaleció mi capacidad de resolución, liderazgo y gestión de producción independiente.",
  },
  {
    t: "Yuki",
    g: "Ficción",
    y: 2024,
    m: 11,
    img: "assets/portadas/yuki1.webp",
    yt: "https://youtu.be/x1ily5szSqs",

    d: "Proyecto universitario - Dirección de arte.",
    s: "",

    awards: [],
    notes:
      "Realizado en el marco del tercer año de la carrera de Diseño de Imagen y Sonido (UBA). Mi objetivo principal fue construir una estética coherente donde cada elemento trabajara en función del relato, buscando una atmósfera inmersiva que represente tanto a la historia como a sus personajes.",
    role: "Directora de Arte",
    roleText:
      "Lideré el universo visual del cortometraje. Seleccioné los vestuarios, la utilería y la escenografía sin dejar ningún detalle al azar. Cada elemento fue seleccionado intencionalmente para asegurar que la paleta de color y cada objeto aportaran a la narrativa y reforzaran la identidad psicológica de los personajes.",
  },
  {
    t: "Si se viaja con el alma",
    g: "Documental",
    y: 2024,
    m: 6,
    img: "assets/portadas/si-se-viaja1.webp",
    yt: "https://youtu.be/25-HGEE1EA8",

    d: "Proyecto universitario - Co-Creadora y Montajista.",
    s: "",

    awards: [],
    notes:
      "Realizado durante el tercer año de la carrera de Diseño de Imagen y Sonido (UBA), este cortometraje documental explora la historia de la bisabuela de una compañera de equipo. Aunque partió de un universo familiar ajeno, el proceso de trabajo en equipo me permitió conectar profundamente con el relato, apropiarme de la memoria del personaje y asumirla con el mismo compromiso y sensibilidad como si fuera propia.",
    role: "Co-Creadora y Montajista.",
    roleText:
      "Asumí la responsabilidad de darle forma y ritmo a una vivencia íntima. Mi labor consistió en entrelazar el material de archivo y los testimonios con una mirada cuidada, encontrando en la isla de edición el equilibrio entre el respeto por la historia familiar y la búsqueda de una estructura narrativa colectiva, emotiva y sólida.",
  },
  {
    t: "Siamesas",
    g: "Ficción",
    y: 2023,
    m: 2,
    img: "assets/portadas/siamesas1.webp",
    yt: "https://youtu.be/ZCCnWwd4l_E",

    d: "Proyecto universitario - Co-Creadora y Montajista.",
    s: "",

    awards: [],
    notes:
      'Realizado durante el 2do año de la carrera DIyS (UBA) para la materia Iluminación y Cámara. El desafío principal consistió en recrear de forma precisa una fotografía de referencia, transformando una imagen fija en una "fotografía viva" que mantuviera la atmósfera, la composición y el tratamiento de luz del material original.',
    role: "Co-Creadora y Montajista.",
    roleText:
      "Participé activamente en la propuesta conceptual y asumí el montaje del cortometraje. Mi labor en edición consistió en articular el tiempo y la continuidad para dar vida a la imagen fija, cuidando que el ritmo de los cortes respetara el clima contemplativo y el detalle fotográfico de la puesta.",
  },
  {
    t: "Hoy no quiero comprarte nada",
    g: "Crítica",
    y: 2022,
    m: 2,
    img: "assets/portadas/hoy-no-quiero1.webp",
    yt: "https://youtu.be/bXll-exg3jE",

    d: "Proyecto universitario - Co-Creadora y Montajista.",
    s: "",

    awards: [],
    notes:
      'Un ejercicio de corte experimental que propone una crítica social a la sobreexposición publicitaria y al bombardeo comunicacional que invade el espacio urbano. Bajo la premisa "Hoy no quiero comprarte nada", el proyecto busca generar una pausa reflexiva frente a la saturación cotidiana de mensajes y estímulos visuales.',
    role: "Co-Creadora y Montajista.",
    roleText:
      "El proceso de edición fue el pilar fundamental para construir la experiencia sensorial del cortometraje. Trabajar sobre un concepto experimental me permitió explorar el montaje rítmico, el choque de estímulos visuales y el acompañamiento sonoro para transmitir la sensación de agobio y saturación que exige la crítica social de la obra.",
  },
];

/*  LÓGICA  */
(function () {
  "use strict";

  /* ---------- Utilidades ---------- */
  const pad = (n) => String(n).padStart(2, "0");
  const byId = (id) => document.getElementById(id);

  // Devuelve el valor como texto sin espacios sobrantes. null / undefined / solo espacios → ""
  const clean = (v) => (v === null || v === undefined ? "" : String(v).trim());

  // Escapa un texto para insertarlo en el HTML de forma segura
  const esc = (v) =>
    clean(v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  // Texto plano; los saltos de línea (\n) se convierten en <br>
  const rich = (v) => esc(v).replace(/\r?\n/g, "<br>");

  // Acepta un texto o una lista de textos y descarta los vacíos
  const toList = (v) => (Array.isArray(v) ? v : [v]).map(clean).filter(Boolean);

  // Busca el elemento más cercano que coincida con el selector (sin romper si el target no es un elemento)
  const closest = (e, sel) =>
    e.target && typeof e.target.closest === "function"
      ? e.target.closest(sel)
      : null;

  /* ---------- Menú hamburguesa (celulares) ---------- */
  function initMenu() {
    const burger = byId("burger");
    const menu = byId("menu");
    if (!burger || !menu) return; // si falta algo, el menú queda visible como siempre

    document.documentElement.classList.add("js"); // activa los estilos de la hamburguesa

    const isOpen = () => menu.classList.contains("open");
    function setOpen(open) {
      menu.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    }

    burger.addEventListener("click", () => setOpen(!isOpen()));

    // Al tocar una opción del menú, se cierra
    menu.addEventListener("click", (e) => {
      if (closest(e, "a")) setOpen(false);
    });

    // Al tocar fuera del menú, se cierra
    document.addEventListener("click", (e) => {
      if (
        isOpen() &&
        e.target &&
        !menu.contains(e.target) &&
        !burger.contains(e.target)
      )
        setOpen(false);
    });

    // Con Esc se cierra (y no se dispara el Esc de la vista de detalle)
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen()) {
        e.stopImmediatePropagation();
        setOpen(false);
        burger.focus();
      }
    });

    // Si se agranda la pantalla (tablet / escritorio), el menú vuelve a su estado normal
    if (window.matchMedia) {
      const mq = window.matchMedia("(min-width: 768px)");
      const onChange = (ev) => {
        if (ev.matches) setOpen(false);
      };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  /* ---------- YouTube ---------- */
  // Acepta un link (watch?v=, youtu.be, embed, shorts) o el ID de 11 caracteres. Si no es válido → ""
  function ytId(value) {
    const v = clean(value);
    if (!v) return "";
    if (/^[\w-]{11}$/.test(v)) return v;
    const m = v.match(
      /(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/,
    );
    return m ? m[1] : "";
  }

  /* ---------- Efecto de letras ---------- */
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

  /* ---------- Galería y vista de detalle ---------- */
  function initGallery() {
    // Si falta algún elemento del HTML, se avisa en la consola y no se rompe nada más
    const REQUIRED = [
      "cartelera",
      "detalle",
      "grid",
      "player",
      "back",
      "dNum",
      "dTitle",
      "dChips",
      "dAwardsBox",
      "dAwards",
      "dSynBox",
      "dSyn",
      "dNotesBox",
      "dNotes",
      "dRol",
      "dRolName",
      "dRolText",
      "dLink",
    ];
    const missing = REQUIRED.filter((id) => !byId(id));
    if (missing.length) {
      console.error(
        "cortosjs.js: faltan estos elementos en cortos.html → " +
          missing.join(", "),
      );
      return;
    }

    const cartelera = byId("cartelera");
    const detalle = byId("detalle");
    const grid = byId("grid");
    const player = byId("player");
    const link = byId("dLink");
    const rol = byId("dRol");
    const rolText = byId("dRolText");
    const info = document.querySelector(".info");
    const bar = document.querySelector(".bar");
    const heroTitle = byId("hTitle");
    const baseTitle = document.title;

    // Solo se usan los cortos que sean objetos válidos
    const films =
      typeof FILMS !== "undefined" && Array.isArray(FILMS)
        ? FILMS.filter((f) => f && typeof f === "object")
        : [];

    let lastCard = null;
    let scrollMemo = 0; // posición de la galería, para volver al mismo lugar

    if (heroTitle) split(heroTitle, heroTitle.textContent);

    /* ----- Tarjetas ----- */
    function cardHTML(f, i) {
      const title = clean(f.t) || "Sin título";
      const year = clean(f.y);
      const img = clean(f.img);
      const desc = clean(f.d);
      const tag = [esc(f.g), clean(f.m) ? esc(f.m) + " min" : ""]
        .filter(Boolean)
        .join(" ✦ ");
      return (
        '\n  <a href="#corto-' +
        (i + 1) +
        '" class="card" data-i="' +
        i +
        '" aria-label="Ver ' +
        esc(title) +
        '">' +
        '\n    <div class="thumb' +
        (img ? "" : " is-missing") +
        '">' +
        (img
          ? '\n      <img src="' +
            esc(img) +
            '" alt="Cartelera de ' +
            esc(title) +
            '" loading="lazy" decoding="async">'
          : "") +
        '\n      <span class="glow"></span><span class="play"></span>' +
        '\n      <span class="lab l">' +
        pad(i + 1) +
        "</span>" +
        (year ? '<span class="lab r">' + esc(year) + "</span>" : "") +
        "\n    </div>" +
        '\n    <div class="meta">' +
        (tag ? '\n      <span class="tag mono">' + tag + "</span>" : "") +
        "\n      <h2>" +
        esc(title) +
        "</h2>" +
        (desc ? "\n      <p>" + rich(desc) + "</p>" : "") +
        "\n    </div>\n  </a>"
      );
    }

    function renderGrid() {
      if (!films.length) {
        grid.innerHTML =
          '<p class="empty">Próximamente: estoy preparando esta sección.</p>';
        return;
      }
      grid.innerHTML = films.map(cardHTML).join("");
      // Si una portada no carga (ruta mal escrita, mala conexión, etc.), se muestra un fondo oscuro
      grid.querySelectorAll(".thumb img").forEach((img) => {
        const mark = () => {
          const t = img.closest(".thumb");
          if (t) t.classList.add("is-missing");
        };
        img.addEventListener("error", mark);
        if (img.complete && img.naturalWidth === 0) mark();
      });
    }

    try {
      renderGrid();
    } catch (err) {
      console.error(err);
      grid.innerHTML =
        '<p class="empty">No se pudieron cargar los cortometrajes. Probá recargar la página.</p>';
    }

    // Efecto de luz que sigue al cursor
    grid.addEventListener("mousemove", (e) => {
      const t = closest(e, ".thumb");
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty("--mx", e.clientX - r.left + "px");
      t.style.setProperty("--my", e.clientY - r.top + "px");
    });

    // Clic en una tarjeta → abre el corto (con Ctrl/Cmd + clic el navegador abre el link en otra pestaña)
    grid.addEventListener("click", (e) => {
      const c = closest(e, ".card");
      if (!c) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      e.preventDefault();
      lastCard = c;
      openFilm(Number(c.dataset.i));
    });

    /* ----- Vista de detalle ----- */
    function showFilm(i) {
      const f = films[i];
      if (!f) {
        backToList();
        return;
      }

      const title = clean(f.t) || "Sin título";
      const awards = toList(f.awards);
      const syn = clean(f.s);
      const notes = clean(f.notes);
      const role = clean(f.role);
      const roleDesc = clean(f.roleText);
      const id = ytId(f.yt);
      const chips = [
        clean(f.g),
        clean(f.y),
        clean(f.m) ? clean(f.m) + " min" : "",
      ].filter(Boolean);

      byId("dNum").textContent =
        "Corto " + pad(i + 1) + " / " + pad(films.length);
      split(byId("dTitle"), title);
      byId("dChips").innerHTML = chips
        .map((x) => "<span>" + esc(x) + "</span>")
        .join("");
      byId("dChips").hidden = chips.length === 0;

      // Cada sección aparece SOLO si tiene contenido (vacío, null, undefined o solo espacios → se oculta entera)
      byId("dAwardsBox").hidden = awards.length === 0;
      byId("dAwards").innerHTML = awards
        .map((a) => "<li>" + rich(a) + "</li>")
        .join("");

      byId("dSynBox").hidden = !syn;
      byId("dSyn").innerHTML = syn ? "<p>" + rich(syn) + "</p>" : "";

      byId("dNotesBox").hidden = !notes;
      byId("dNotes").innerHTML = notes ? "<p>" + rich(notes) + "</p>" : "";

      rol.hidden = !role;
      if (info) info.classList.toggle("sin-rol", !role);
      byId("dRolName").innerHTML = rich(role);
      rolText.innerHTML = rich(roleDesc);
      rolText.hidden = !roleDesc;

      // Video: el iframe se crea nuevo cada vez (así no ensucia el historial del navegador)
      if (id) {
        player.innerHTML =
          '<iframe title="Reproductor de YouTube: ' +
          esc(title) +
          '"' +
          ' src="https://www.youtube-nocookie.com/embed/' +
          id +
          '?rel=0"' +
          ' allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"' +
          ' allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
        link.href = "https://www.youtube.com/watch?v=" + id;
      } else {
        player.innerHTML =
          '<div class="no-video"><p class="mono">Video no disponible por el momento</p></div>';
        link.removeAttribute("href");
      }
      link.hidden = !id;

      // Si no hay nada para mostrar debajo del video, se oculta el bloque crema completo
      if (info) info.hidden = !(awards.length || syn || notes || role || id);

      cartelera.hidden = true;
      detalle.hidden = false;
      document.title = title + " — " + baseTitle;
      window.scrollTo(0, 0);
      byId("back").focus({ preventScroll: true });
    }

    function backToList() {
      player.innerHTML = ""; // quita el iframe: detiene el video
      detalle.hidden = true;
      cartelera.hidden = false;
      document.title = baseTitle;
      window.scrollTo(0, scrollMemo);
      scrollMemo = 0;
      if (lastCard && typeof lastCard.focus === "function")
        lastCard.focus({ preventScroll: true });
    }

    function openFilm(i) {
      scrollMemo = window.scrollY || 0;
      try {
        history.pushState({ film: i }, "", "#corto-" + (i + 1));
      } catch (err) {
        // si el navegador no lo permite, el corto igual se muestra
      }
      showFilm(i);
    }

    // Botón "Volver" de la página y tecla Esc: hacen lo mismo que la flecha "Atrás"
    function goBack() {
      if (history.state && history.state.film !== undefined)
        history.back(); // dispara "popstate"
      else backToList();
    }

    window.addEventListener("popstate", (e) => {
      const i = e.state ? e.state.film : undefined;
      if (typeof i === "number" && films[i]) showFilm(i);
      else backToList();
    });

    byId("back").addEventListener("click", goBack);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !detalle.hidden) goBack();
    });

    // Si la página se abre directo con #corto-N (link compartido), se muestra ese corto
    // dejando la galería como entrada anterior del historial.
    (function openFromHash() {
      const m = location.hash.match(/^#corto-(\d+)$/);
      const i = m ? Number(m[1]) - 1 : -1;
      if (!films[i]) return;
      if (history.state && history.state.film === i) {
        showFilm(i); // recarga estando dentro de un corto: el historial ya está bien
        return;
      }
      try {
        history.replaceState(null, "", location.href.split("#")[0]);
        history.pushState({ film: i }, "", "#corto-" + (i + 1));
      } catch (err) {
        // sin historial: igual se muestra el corto
      }
      showFilm(i);
    })();

    /* ----- Barra de progreso de scroll (como la de la home) ----- */
    if (bar) {
      let ticking = false;
      const update = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform =
          "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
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
    }
  }

  initMenu();
  initGallery();
})();
