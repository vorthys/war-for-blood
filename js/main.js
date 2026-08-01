/* ═══════════════════════════════════════════════════════
   WAR FOR BLOOD — main.js
   WPvP гильдия Орды · WoW Ascension
   ═══════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ───────── Ворота ───────── */
  const gate = $("#gate");
  const gateBtn = $("#gateBtn");

  function openGate() {
    if (!gate) return;
    gate.classList.add("is-gone");
    document.body.classList.remove("is-locked");
    setTimeout(() => gate.remove(), 800);
  }

  if (gate) {
    document.body.classList.add("is-locked");
    gateBtn.addEventListener("click", openGate);
    const gateKeys = (e) => {
      if (!gate.isConnected) {
        document.removeEventListener("keydown", gateKeys);
        return;
      }
      if (e.key === "Escape" || e.key === "Enter") openGate();
    };
    document.addEventListener("keydown", gateKeys);
  }

  /* ───────── Видео ─────────
     Атрибут autoplay настройку "меньше движения" не спрашивает,
     поэтому глушим руками и оставляем постер-кадр. */
  if (reduced) {
    $$("video").forEach((v) => {
      v.autoplay = false;
      v.removeAttribute("autoplay");
      v.pause();
    });
  }

  /* ───────── Шапка ───────── */
  const hdr = $("#hdr");
  const onScroll = () => {
    hdr.classList.toggle("is-stuck", window.scrollY > 40);
    spy();
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ───────── Бургер ───────── */
  const burger = $("#burger");
  const menu = $("#menu");
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  $$("#menu a").forEach((a) =>
    a.addEventListener("click", () => {
      menu.classList.remove("is-open");
      burger.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    })
  );

  /* ───────── Активный пункт меню ───────── */
  const links = $$("#menu a[href^='#']");
  const targets = links
    .map((a) => ({ a, el: $(a.getAttribute("href")) }))
    .filter((t) => t.el);

  function spy() {
    const y = window.scrollY + window.innerHeight * 0.32;
    let cur = null;
    targets.forEach((t) => {
      if (t.el.offsetTop <= y) cur = t.a;
    });
    links.forEach((a) => a.classList.toggle("is-active", a === cur));
  }

  /* ───────── Появление блоков ───────── */
  const revealSel = [
    ".take__in",
    ".sec__head",
    ".about > *",
    ".side",
    ".vs__mid",
    ".war__foot",
    ".sec__lead",
    ".tile",
    ".card",
    ".plan",
    ".risk",
    ".cls",
    ".lore__banners",
    ".lore__step",
    ".lore__foot",
    ".roles-note",
    ".role",
    ".old__cta",
    ".vid",
    ".join__panel",
  ].join(",");

  const items = $$(revealSel);
  if (!reduced && "IntersectionObserver" in window) {
    items.forEach((el) => el.classList.add("rv"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const sibs = [...(e.target.parentElement?.children || [])].filter(
            (n) => n.classList.contains("rv")
          );
          const i = Math.max(0, sibs.indexOf(e.target));
          e.target.style.transitionDelay = Math.min(i * 90, 450) + "ms";
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    items.forEach((el) => io.observe(el));
  }

  /* ───────── Модалка ───────── */
  const mdl = $("#mdl");
  const mdlBody = $("#mdlBody");

  const CONTENT = {
    join: `
      <h3>Го залетим</h3>
      <p class="mdl__sub">Война ради крови · Орда · Волджин</p>
      <p style="text-align:center;color:var(--txt-dim);margin-bottom:20px">
        Что мы просим от бойца:
      </p>
      <ul class="list">
        <li>Активность на сражениях в открытом мире</li>
        <li>Ходить на БГ и арены общим составом</li>
        <li>Ношение гильдейской накидки</li>
        <li>Ворваться на реалм Волджин вместе со всеми</li>
        <li>Дружелюбность к товарищам по оружию</li>
        <li>Discord — для сбора и боя голосом</li>
      </ul>
      <div class="mdl__btns">
        <a class="btn btn--dis" href="https://discord.gg/rxbsSjx6t" target="_blank" rel="noopener">
          <img src="./images/discord.svg" alt="" aria-hidden="true"><span>Вступить в Discord</span>
        </a>
      </div>`,
  };

  let lastFocus = null;

  function openModal(key) {
    if (!CONTENT[key]) return;
    lastFocus = document.activeElement;
    mdlBody.innerHTML = CONTENT[key];
    mdl.hidden = false;
    document.body.classList.add("is-locked");
    $(".mdl__x").focus();
  }

  function closeModal() {
    mdl.hidden = true;
    mdlBody.innerHTML = "";
    document.body.classList.remove("is-locked");
    if (lastFocus) lastFocus.focus();
  }

  $$("[data-modal]").forEach((b) =>
    b.addEventListener("click", () => openModal(b.dataset.modal))
  );
  mdl.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !mdl.hidden) closeModal();
  });

  /* ───────── Угли (canvas) ───────── */
  const cvs = $("#sparks");
  if (cvs && !reduced) {
    const ctx = cvs.getContext("2d");
    let w, h, dpr, sparks;

    const rnd = (a, b) => a + Math.random() * (b - a);

    function make() {
      return {
        x: rnd(0, w),
        y: rnd(0, h) + h * 0.2,
        r: rnd(0.6, 2.3),
        vy: rnd(-0.55, -0.14),
        vx: rnd(-0.24, 0.24),
        a: rnd(0.2, 0.9),
        life: rnd(0.0015, 0.005),
        hue: rnd(12, 40),
        sway: rnd(0, Math.PI * 2),
      };
    }

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cvs.clientWidth;
      h = cvs.clientHeight;
      cvs.width = w * dpr;
      cvs.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(120, (w * h) / 14000));
      sparks = Array.from({ length: n }, make);
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const s of sparks) {
        s.sway += 0.02;
        s.x += s.vx + Math.sin(s.sway) * 0.28;
        s.y += s.vy;
        s.a -= s.life;
        if (s.a <= 0 || s.y < -20) {
          Object.assign(s, make(), { y: h + rnd(0, 60), a: rnd(0.5, 1) });
        }
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4);
        g.addColorStop(0, `hsla(${s.hue},100%,66%,${s.a})`);
        g.addColorStop(0.4, `hsla(${s.hue - 6},100%,48%,${s.a * 0.45})`);
        g.addColorStop(1, "hsla(10,100%,40%,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      requestAnimationFrame(tick);
    }

    size();
    window.addEventListener("resize", size);
    tick();
  }

  /* ───────── Лёгкий параллакс фона ───────── */
  const gif = $(".stage__gif");
  if (gif && !reduced) {
    let raf = 0;
    window.addEventListener(
      "scroll",
      () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, 1400);
          gif.style.transform = `scale(1.06) translateY(${y * 0.06}px)`;
          raf = 0;
        });
      },
      { passive: true }
    );
  }

  onScroll();
})();
