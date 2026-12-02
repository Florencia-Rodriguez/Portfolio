(function () {
  /* ==========================================================================
     CELULARES: acá NO hay que scrollear para llegar al menú.
     La portada corre sola (≈3 s), termina en el menú, y tocando la pantalla
     se salta directo al final. En compu/tablet queda el efecto con scroll.
     Para cambiar qué cuenta como "celular", editá la consulta de abajo.
     ========================================================================== */
  const MOBILE = !!(
    window.matchMedia &&
    window.matchMedia("(max-width: 767px), (pointer: coarse) and (max-height: 520px)").matches
  );
  const REDUCE_MOTION = !!(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  if (MOBILE) document.documentElement.classList.add("hero-mobile");

  if (
    typeof gsap === "undefined" ||
    (!MOBILE && (typeof Lenis === "undefined" || typeof ScrollTrigger === "undefined"))
  ) {
    document.documentElement.classList.add("no-anim");
    console.warn(
      "[HERO] Faltan librerías de animación (Lenis / GSAP / ScrollTrigger): se muestra la versión simple.",
    );
    return;
  }

  /* Lenis smooth scroll (solo compu/tablet: en celular no hay scroll) */
  if (!MOBILE) {
    const lenis = new Lenis({
      duration: 1.15,
      easing: function (t) {
        return Math.min(1, 1.001 - Math.pow(2, -10 * t));
      },
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add(function (time) {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
  }

  function initNonaLandingHero() {
    if (typeof gsap === "undefined" || (!MOBILE && typeof ScrollTrigger === "undefined")) {
      console.warn("[NONATIZED HERO] GSAP or ScrollTrigger is missing.");
      return;
    }

    const hero = document.querySelector("[data-nona-hero]");
    if (!hero || hero.dataset.ready === "true") return;

    hero.dataset.ready = "true";

    if (!MOBILE) gsap.registerPlugin(ScrollTrigger);

    if (typeof CustomEase !== "undefined") {
      gsap.registerPlugin(CustomEase);
      CustomEase.create("nonaHeroEase", "0.6, 0.01, 0.05, 1");
      CustomEase.create("nonaHeroSoft", "0.16, 1, 0.3, 1");
      CustomEase.create("nonaHeroSnap", "0.77, 0, 0.175, 1");
    }

    const videoFrame = hero.querySelector(".nona-hero-video-frame");
    const video = hero.querySelector(".nona-hero-video");
    const darkOverlay = hero.querySelector(".nona-hero-dark-overlay");
    const overlay = hero.querySelector(".nona-hero-overlay");
    const overlayInner = hero.querySelector(".nona-hero-overlay-inner");

    const introCopy = hero.querySelector(".nona-hero-center-copy");
    const introOverline = hero.querySelector(".nona-hero-overline");
    const introText = hero.querySelector(".nona-hero-intro-text");

    const prelude = hero.querySelector(".nona-hero-prelude");
    const sideLeft = hero.querySelector(".nona-hero-sidecopy-left");
    const sideRight = hero.querySelector(".nona-hero-sidecopy-right");
    const sideLeftItems = hero.querySelectorAll(
      ".nona-hero-sidecopy-left span",
    );
    const sideRightItems = hero.querySelectorAll(
      ".nona-hero-sidecopy-right span",
    );

    const frameLabels = hero.querySelectorAll(".nona-hero-frame-label");
    const progressBar = hero.querySelector(".nona-hero-progress-bar");
    const bottomNote = hero.querySelector(".nona-hero-bottom-note");
    const dateElement = hero.querySelector(".nona-hero-date");

    if (!videoFrame || !video || !darkOverlay || !overlay || !overlayInner) {
      console.warn("[NONATIZED HERO] Missing hero elements.");
      return;
    }

    video.muted = true;
    video.playsInline = true;

    video.play().catch(function (error) {
      console.log("[NONATIZED HERO] Video autoplay failed:", error);
    });

    // Texto fijo del encabezado (antes se actualizaba cada segundo sin necesidad)
    if (dateElement) dateElement.textContent = " :) ";

    let splitIntro = null;
    let splitOverlay = null;

    if (typeof SplitType !== "undefined") {
      const introTitle = hero.querySelector(
        ".nona-hero-intro-title[data-split]",
      );
      const overlayTitle = hero.querySelector(
        ".nona-hero-overlay-title[data-split]",
      );

      if (introTitle) {
        splitIntro = new SplitType(introTitle, {
          types: "chars, words",
        });
      }

      if (overlayTitle) {
        splitOverlay = new SplitType(overlayTitle, {
          types: "chars, words",
        });
      }
    }

    const introChars = splitIntro
      ? hero.querySelectorAll(".nona-hero-intro-title .char")
      : [];

    const overlayChars = splitOverlay
      ? hero.querySelectorAll(".nona-hero-overlay-title .char")
      : [];

    /* ---------- CELULAR: intro automática, sin scroll ---------- */
    function runMobile() {
      const overlayKicker = hero.querySelector(".nona-hero-overlay-kicker");
      const overlayText = hero.querySelector(".nona-hero-overlay-text");
      const menuLinks = Array.from(hero.querySelectorAll(".nona-hero-menu a"));
      const reveal = [overlayKicker, overlayText].concat(menuLinks).filter(Boolean);
      const hint = hero.querySelector(".nona-hero-prelude .nona-hero-kicker:last-child");
      if (hint) hint.textContent = "Tocá para entrar";

      gsap.set(videoFrame, { width: 220, height: 220 });
      gsap.set(overlay, { opacity: 0, clipPath: "inset(100% 0 0 0)" });
      gsap.set(overlayInner, { filter: "blur(14px)", scale: 1.06 });
      gsap.set(reveal, { opacity: 0, y: 14 });
      gsap.set([introOverline, introText], { y: 18, opacity: 0, filter: "blur(8px)" });
      if (introChars.length) gsap.set(introChars, { yPercent: 120, opacity: 0, rotateX: -40, filter: "blur(8px)" });
      if (overlayChars.length) gsap.set(overlayChars, { yPercent: 120, opacity: 0, rotateX: -22, filter: "blur(8px)" });

      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: function () {
          hero.classList.add("is-open");
        },
      });

      if (introChars.length) {
        tl.to(introChars, { yPercent: 0, opacity: 1, rotateX: 0, filter: "blur(0px)", stagger: 0.018, duration: 0.9 }, 0);
      }
      tl.to([introOverline, introText], { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.8, stagger: 0.08 }, 0.05)

        /* pausa de lectura y salida del texto de portada */
        .to([introCopy, sideLeft, sideRight, prelude], { opacity: 0, filter: "blur(6px)", duration: 0.45, ease: "power2.inOut" }, 1.4)

        /* el video se abre a pantalla completa */
        .to(videoFrame, { width: "100vw", height: "100svh", duration: 0.95, ease: "expo.inOut" }, 1.45)
        .to(video, { scale: 1.12, duration: 1.3, ease: "power2.out" }, 1.45)
        .to(darkOverlay, { backgroundColor: "rgba(0,0,0,0.6)", duration: 0.7, ease: "power3.inOut" }, 1.85)

        /* aparecen el nombre y el menú */
        .to(overlay, { opacity: 1, clipPath: "inset(0% 0 0 0)", duration: 0.7 }, 1.95)
        .to(overlayInner, { filter: "blur(0px)", scale: 1, duration: 0.8 }, 2.0);
      if (overlayChars.length) {
        tl.to(overlayChars, { yPercent: 0, opacity: 1, rotateX: 0, filter: "blur(0px)", stagger: { each: 0.012, from: "center" }, duration: 0.8 }, 2.05);
      }
      tl.to(reveal, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" }, 2.3);

      // Tocar la pantalla salta directo al menú
      hero.addEventListener(
        "pointerdown",
        function () {
          if (tl.progress() < 1) tl.progress(1);
        },
        { once: true },
      );

      // Sin animación si el celular lo pide, o si ya vio la intro en esta visita (al volver a "Inicio")
      let visto = false;
      try {
        visto = sessionStorage.getItem("heroVisto") === "1";
        sessionStorage.setItem("heroVisto", "1");
      } catch (err) {}
      if (REDUCE_MOTION || visto) tl.progress(1);
    }

    if (MOBILE) {
      runMobile();
      return;
    }

    /* Initial states */
    gsap.set(videoFrame, {
      width: "300px",
      height: "300px",
      x: 0,
      y: 0,
      rotate: 0.001,
      transformOrigin: "50% 50%",
    });

    gsap.set(video, {
      scale: 1,
    });

    gsap.set(overlay, {
      opacity: 0,
      clipPath: "inset(100% 0 0 0)",
    });

    gsap.set(overlayInner, {
      filter: "blur(14px)",
      scale: 1.06,
    });

    gsap.set(progressBar, {
      width: "0%",
    });

    if (introChars.length) {
      gsap.set(introChars, {
        yPercent: 120,
        opacity: 0,
        rotateX: -40,
        filter: "blur(8px)",
      });

      gsap.to(introChars, {
        yPercent: 0,
        opacity: 1,
        rotateX: 0,
        filter: "blur(0px)",
        stagger: 0.018,
        duration: 1,
        ease: "nonaHeroSoft",
      });
    }

    gsap.set(overlayChars, {
      yPercent: 120,
      opacity: 0,
      rotateX: -22,
      filter: "blur(8px)",
    });

    gsap.set([introOverline, introText], {
      y: 18,
      opacity: 0,
      filter: "blur(8px)",
    });

    gsap.to([introOverline, introText], {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 0.9,
      stagger: 0.08,
      ease: "nonaHeroSoft",
    });

    /* Ambient breathing */
    gsap.to(videoFrame, {
      scale: 1.035,
      duration: 2.4,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.45,
        markers: false,
        invalidateOnRefresh: true,
        onEnter: function () {
          video.play().catch(function () {});
        },
        onEnterBack: function () {
          video.play().catch(function () {});
        },
        onUpdate: function (self) {
          if (progressBar) {
            gsap.set(progressBar, {
              width: self.progress * 100 + "%",
            });
          }
        },
      },
    });

    tl.to(
      sideLeftItems,
      {
        xPercent: -260,
        opacity: 0.9,
        stagger: 0.06,
        ease: "none",
        duration: 0.28,
      },
      0,
    )
      .to(
        sideRightItems,
        {
          xPercent: 260,
          opacity: 0.9,
          stagger: 0.06,
          ease: "none",
          duration: 0.28,
        },
        0,
      )
      .to(
        prelude,
        {
          y: -18,
          opacity: 0.55,
          ease: "none",
          duration: 0.2,
        },
        0,
      )
      .to(
        bottomNote,
        {
          y: 18,
          opacity: 0.6,
          ease: "none",
          duration: 0.2,
        },
        0,
      )
      .to(
        introCopy,
        {
          y: -36,
          scale: 0.96,
          filter: "blur(2px)",
          ease: "none",
          duration: 0.22,
        },
        0.02,
      )
      .to(
        introChars,
        {
          x: function (i) {
            return i % 2 === 0 ? -18 : 18;
          },
          y: function (i) {
            return i % 3 === 0 ? -28 : 18;
          },
          rotate: function (i) {
            return i % 2 === 0 ? -4 : 4;
          },
          opacity: 0.82,
          filter: "blur(1px)",
          stagger: {
            each: 0.004,
            from: "center",
          },
          ease: "none",
          duration: 0.24,
        },
        0.04,
      )

      /* Reel spin */
      .to(
        videoFrame,
        {
          width: "380px",
          height: "380px",
          rotate: 1080,
          x: 56,
          y: -42,
          ease: "none",
          duration: 0.26,
        },
        0.05,
      )
      .to(
        video,
        {
          scale: 1.16,
          ease: "none",
          duration: 0.26,
        },
        0.05,
      )
      .to(
        frameLabels,
        {
          y: function (i) {
            return i === 0 ? 14 : -14;
          },
          opacity: 0.75,
          ease: "none",
          duration: 0.2,
        },
        0.06,
      )

      /* Title breaks apart */
      .to(
        introChars,
        {
          x: function (i) {
            return (i - introChars.length / 2) * 7;
          },
          y: function (i) {
            return i % 2 === 0 ? -120 : 120;
          },
          rotate: function (i) {
            return i % 2 === 0 ? -18 : 18;
          },
          opacity: 0,
          filter: "blur(10px)",
          stagger: {
            each: 0.003,
            from: "edges",
          },
          ease: "power2.inOut",
          duration: 0.22,
        },
        0.22,
      )
      .to(
        introOverline,
        {
          x: -80,
          opacity: 0,
          filter: "blur(8px)",
          ease: "power2.inOut",
          duration: 0.18,
        },
        0.24,
      )
      .to(
        introText,
        {
          x: 80,
          opacity: 0,
          filter: "blur(8px)",
          ease: "power2.inOut",
          duration: 0.18,
        },
        0.24,
      )
      .to(
        sideLeft,
        {
          x: -120,
          opacity: 0,
          filter: "blur(8px)",
          ease: "power2.inOut",
          duration: 0.18,
        },
        0.3,
      )
      .to(
        sideRight,
        {
          x: 120,
          opacity: 0,
          filter: "blur(8px)",
          ease: "power2.inOut",
          duration: 0.18,
        },
        0.3,
      )
      .to(
        prelude,
        {
          opacity: 0,
          y: -38,
          filter: "blur(6px)",
          ease: "power2.inOut",
          duration: 0.16,
        },
        0.32,
      )

      /* One-direction snap forward */
      .to(
        videoFrame,
        {
          rotate: 1440,
          x: 0,
          y: 0,
          width: "420px",
          height: "420px",
          ease: "power3.inOut",
          duration: 0.16,
        },
        0.34,
      )

      /* Fullscreen expansion */
      .to(
        videoFrame,
        {
          width: "100vw",
          height: "100svh",
          rotate: 1440,
          x: 0,
          y: 0,
          borderColor: "rgba(255,255,255,0)",
          boxShadow: "0 0 0 rgba(0,0,0,0)",
          ease: "expo.out",
          duration: 0.5,
        },
        0.42,
      )
      .to(
        video,
        {
          scale: 1.42,
          ease: "expo.out",
          duration: 0.5,
        },
        0.42,
      )
      .to(
        frameLabels,
        {
          opacity: 0,
          ease: "power2.out",
          duration: 0.12,
        },
        0.46,
      )
      .to(
        darkOverlay,
        {
          backgroundColor: "rgba(0,0,0,0.6)",
          ease: "power3.inOut",
          duration: 0.38,
        },
        0.56,
      )

      /* Overlay reveal */
      .to(
        overlay,
        {
          opacity: 1,
          clipPath: "inset(0% 0 0 0)",
          ease: "expo.out",
          duration: 0.32,
        },
        0.7,
      )
      .to(
        overlayInner,
        {
          filter: "blur(0px)",
          scale: 1,
          ease: "expo.out",
          duration: 0.34,
        },
        0.72,
      )
      .to(
        overlayChars,
        {
          yPercent: 0,
          opacity: 1,
          rotateX: 0,
          filter: "blur(0px)",
          stagger: {
            each: 0.012,
            from: "center",
          },
          ease: "expo.out",
          duration: 0.38,
        },
        0.74,
      )
      .to(
        bottomNote,
        {
          opacity: 0,
          y: 26,
          ease: "power2.out",
          duration: 0.12,
        },
        0.82,
      );

    /* Extra scroll-reactive ticker motion */
    gsap.to(sideLeftItems, {
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "45% top",
        scrub: true,
      },
      xPercent: -120,
      stagger: 0.04,
      ease: "none",
    });

    gsap.to(sideRightItems, {
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "45% top",
        scrub: true,
      },
      xPercent: 120,
      stagger: 0.04,
      ease: "none",
    });

    setTimeout(function () {
      ScrollTrigger.refresh();
    }, 300);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNonaLandingHero);
  } else {
    initNonaLandingHero();
  }

  window.addEventListener("load", function () {
    setTimeout(initNonaLandingHero, 300);
  });
})();
