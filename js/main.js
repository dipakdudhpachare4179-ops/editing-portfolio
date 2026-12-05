/* =========================================================
   PARAS — Portfolio interactions (GSAP + ScrollTrigger + Lenis)
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const isFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Content ---------------- */
  const VIDEOS = [
    { id: "v5", title: "Podcast Trailer",       cat: "Podcast",        dur: "1:07" },
    { id: "v1", title: "Agent Brand Reel",      cat: "Kinetic captions", dur: "0:22" },
    { id: "v4", title: "Before → After",        cat: "Color grade",    dur: "0:43" },
    { id: "v3", title: "Creator Talking Head",  cat: "Talking head",   dur: "0:41" },
    { id: "v6", title: "Motion Graphics Promo", cat: "Motion",         dur: "0:28" },
    { id: "v9", title: "Trader Reel",           cat: "Grade + pacing", dur: "0:59" },
    { id: "v2", title: "Podcast Moment",        cat: "Typography",     dur: "0:14" },
    { id: "v7", title: "Raw → Story",           cat: "Storytelling",   dur: "0:22" },
    { id: "v8", title: "Trading Truth",         cat: "Short-form",     dur: "0:41" },
  ];

  const THUMBS = [
    { id: "t8", tag: "A/B Concept" },
    { id: "t2", tag: "Cinematic" },
    { id: "t1", tag: "Before / After" },
    { id: "t5", tag: "Podcast" },
    { id: "t6", tag: "A/B Concept" },
    { id: "t4", tag: "Commentary" },
    { id: "t7", tag: "Before / After" },
    { id: "t3", tag: "A/B Concept" },
  ];

  /* ---------------- Build: work cards ---------------- */
  const track = $(".work__track");
  VIDEOS.forEach((v, i) => {
    const el = document.createElement("article");
    el.className = "card";
    el.dataset.cursor = "media";
    el.dataset.label = "Play";
    el.dataset.video = `assets/videos/${v.id}.mp4`;
    el.dataset.caption = `${String(i + 1).padStart(2, "0")} — ${v.title}`;
    el.innerHTML = `
      <div class="card__media">
        <img src="assets/posters/${v.id}.jpg" alt="${v.title} — ${v.cat}" loading="lazy" />
        <video muted loop playsinline preload="none"></video>
        <div class="card__top"><span class="chip">${String(i + 1).padStart(2, "0")}</span><span class="chip">${v.dur}</span></div>
        <span class="card__play" aria-hidden="true"></span>
      </div>
      <div class="card__info"><h3 class="card__title">${v.title}</h3><span class="card__cat">${v.cat}</span></div>`;
    track.appendChild(el);
  });
  const endCard = document.createElement("a");
  endCard.href = "#contact";
  endCard.className = "card--end";
  endCard.setAttribute("data-scroll", "");
  endCard.innerHTML = `<span class="mono">Your project</span><h3>Your footage<br/>could be <em>next.</em></h3><span class="big-arrow"><i data-lucide="arrow-up-right"></i></span>`;
  track.appendChild(endCard);

  if (!isFine) $(".work__hint").textContent = "Swipe to browse · Tap to watch with sound";

  /* ---------------- Build: thumbnails ---------------- */
  const masonry = $(".masonry");
  THUMBS.forEach((t) => {
    const el = document.createElement("figure");
    el.className = "thumb";
    el.dataset.cursor = "media";
    el.dataset.label = "View";
    el.dataset.image = `assets/thumbs/${t.id}.jpg`;
    el.dataset.caption = t.tag;
    el.innerHTML = `<img src="assets/thumbs/${t.id}.jpg" alt="YouTube thumbnail — ${t.tag}" loading="lazy" /><span class="chip thumb__tag">${t.tag}</span>`;
    masonry.appendChild(el);
  });

  /* ---------------- Icons (Lucide) ---------------- */
  if (window.lucide) window.lucide.createIcons();

  /* ---------------- Lenis + GSAP ---------------- */
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  lenis.stop();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor links
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-scroll]");
    if (!a) return;
    const id = a.getAttribute("href");
    if (!id || !id.startsWith("#")) return;
    e.preventDefault();
    closeMenu();
    const target = id === "#top" ? 0 : $(id);
    lenis.scrollTo(target, { offset: 0, duration: 1.6 });
  });

  /* ---------------- Timecode ---------------- */
  const tcEls = $$(".js-timecode, .loader__tc");
  const t0 = performance.now();
  const pad = (n) => String(n).padStart(2, "0");
  const tickTC = () => {
    const ms = performance.now() - t0;
    const f = Math.floor((ms / 40) % 25);
    const s = Math.floor(ms / 1000);
    const str = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f)}`;
    tcEls.forEach((el) => (el.textContent = str));
  };
  gsap.ticker.add(tickTC);

  /* ---------------- Preloader + intro ---------------- */
  const heroVideos = $$(".hero__reels video");
  const counter = { v: 0 };
  const num = $(".loader__num");

  gsap.set(".reveal-line:not(.reveal-line--sel) > span", { yPercent: 110 });
  gsap.set(".rotator-wrap", { y: 30, opacity: 0 });
  gsap.set(".sel", { scale: 0.92, opacity: 0 });
  gsap.set(".mcursor", { opacity: 0 });
  gsap.set(".reel", { y: 140, opacity: 0 });
  gsap.set(".fbadge", { scale: 0.6, opacity: 0 });
  gsap.set([".hero__badge", ".hero__sub", ".hero__ctas", ".trust li"], { y: 30, opacity: 0 });
  gsap.set([".hero__meta", ".hero__foot", ".nav"], { opacity: 0 });

  const loaderTl = gsap.timeline();
  loaderTl
    .to(counter, {
      v: 100,
      duration: reduce ? 0.4 : 2.1,
      ease: "power2.inOut",
      onUpdate: () => (num.textContent = Math.round(counter.v)),
    })
    .to(".loader__bar span", { scaleX: 1, duration: reduce ? 0.4 : 2.1, ease: "power2.inOut" }, 0);

  Promise.all([
    new Promise((r) => loaderTl.eventCallback("onComplete", r)),
    document.fonts ? document.fonts.ready : Promise.resolve(),
  ]).then(intro);

  function intro() {
    const tl = gsap.timeline({
      defaults: { ease: "expo.out" },
      onComplete: () => {
        document.body.classList.remove("is-loading");
        lenis.start();
        ScrollTrigger.refresh();
      },
    });
    tl.to(".loader", { yPercent: -100, duration: 1.1, ease: "expo.inOut" })
      .set(".loader", { display: "none" })
      .to(".hero__badge", { y: 0, opacity: 1, duration: 1 }, "-=0.45")
      .to(".hero__h .reveal-line:not(.reveal-line--sel) > span", { yPercent: 0, duration: 1.3, stagger: 0.2 }, "<0.05")
      .to(".rotator-wrap", { y: 0, opacity: 1, duration: 1.2 }, "<0.1")
      .to(".sel", { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(2)" }, "<0.6")
      .to(".reel", {
        y: 0, opacity: 1, duration: 1.4, stagger: 0.1,
        onStart: () => heroVideos.forEach((v) => v.play().catch(() => {})),
      }, "<0.1")
      .to([".hero__sub", ".hero__ctas"], { y: 0, opacity: 1, duration: 1.1, stagger: 0.1 }, "<0.3")
      .to(".trust li", { y: 0, opacity: 1, duration: 1, stagger: 0.07 }, "<0.2")
      .to(".fbadge", { scale: 1, opacity: 1, duration: 0.9, stagger: 0.12, ease: "back.out(2)" }, "<0.1")
      .to([".hero__meta", ".hero__foot", ".nav"], { opacity: 1, duration: 1, onComplete: startRotator }, "<0.1")
      .to(".mcursor", { opacity: 1, duration: 0.5, onComplete: moveCursor }, "<0.3");
  }

  /* ---------------- Multiplayer-style cursor wandering over the reels ---------------- */
  function moveCursor() {
    const el = $(".mcursor");
    if (!el || reduce) return;
    const spots = [[62, 58], [38, 30], [70, 22], [24, 66], [55, 78]];
    let k = 0;
    const go = () => {
      k = (k + 1) % spots.length;
      gsap.to(el, { left: spots[k][0] + "%", top: spots[k][1] + "%", duration: 1.6, ease: "power2.inOut", onComplete: () => gsap.delayedCall(1.2, go) });
    };
    gsap.delayedCall(1, go);
  }

  /* ---------------- Rotating hero word ---------------- */
  function startRotator() {
    const words = $$(".rotator__word");
    if (words.length < 2 || reduce) return;
    gsap.set(words.slice(1), { opacity: 1, yPercent: 110 });
    let i = 0;
    const next = () => {
      const cur = words[i];
      i = (i + 1) % words.length;
      const nxt = words[i];
      gsap.timeline()
        .to(cur, { yPercent: -110, duration: 0.8, ease: "expo.inOut" })
        .fromTo(nxt, { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: "expo.inOut" }, 0);
    };
    gsap.delayedCall(1.6, function loop() { next(); gsap.delayedCall(2.4, loop); });
  }

  // Floating badges idle motion
  $$(".fbadge").forEach((b, i) => {
    gsap.to(b, { y: i % 2 ? 10 : -10, duration: 2.4 + i * 0.3, ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.2 });
  });

  /* ---------------- Hero parallax ---------------- */
  gsap.to(".hero__visual", {
    y: -120, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });
  gsap.to(".hero__text", {
    y: -60, opacity: 0.2, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "30% top", end: "bottom top", scrub: true },
  });

  if (isFine && !reduce) {
    const reels = $$(".reel").map((el) => ({
      el,
      d: parseFloat(el.dataset.depth) || 1,
      x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
      ry: gsap.quickTo(el, "rotationY", { duration: 1.2, ease: "power3.out" }),
      rx: gsap.quickTo(el, "rotationX", { duration: 1.2, ease: "power3.out" }),
    }));
    $(".hero").addEventListener("mousemove", (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      reels.forEach((r) => {
        r.x(nx * 40 * r.d);
        r.ry(nx * 12 * r.d);
        r.rx(-ny * 10 * r.d);
      });
    });
  }

  // Pause hero videos when off-screen (performance)
  ScrollTrigger.create({
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    onLeave: () => heroVideos.forEach((v) => v.pause()),
    onEnterBack: () => heroVideos.forEach((v) => v.play().catch(() => {})),
  });

  /* ---------------- Nav behaviour ---------------- */
  const nav = $(".nav");
  let lastY = 0;
  lenis.on("scroll", ({ scroll }) => {
    nav.classList.toggle("is-scrolled", scroll > 40);
    if (!menu.classList.contains("is-open")) {
      nav.classList.toggle("is-hidden", scroll > lastY && scroll > 400);
    }
    lastY = scroll;
  });

  const burger = $(".nav__burger");
  const menu = $(".menu");
  function closeMenu() {
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    burger.setAttribute("aria-expanded", "false");
  }
  burger.addEventListener("click", () => {
    const open = !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    burger.setAttribute("aria-expanded", String(open));
    open ? lenis.stop() : lenis.start();
    if (!open) return;
    gsap.fromTo(".menu a", { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: "expo.out", delay: 0.2 });
  });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) lenis.start(); });

  /* ---------------- About: word-by-word reveal ---------------- */
  $$(".js-words").forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(" ");
    gsap.to($$(".w", el), {
      opacity: 1, stagger: 0.08, ease: "none",
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
    });
  });

  $$(".js-count").forEach((el) => {
    const to = +el.dataset.to;
    const o = { v: 0 };
    gsap.to(o, {
      v: to, duration: 1.6, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
      onUpdate: () => (el.textContent = Math.round(o.v)),
    });
  });

  /* ---------------- Generic reveals ---------------- */
  $$(".section__label, .display, .thumbs__note, .work__hint").forEach((el) => {
    gsap.from(el, {
      y: 60, opacity: 0, duration: 1.3, ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  gsap.from(".stat", {
    y: 40, opacity: 0, duration: 1.1, stagger: 0.1, ease: "expo.out",
    scrollTrigger: { trigger: ".about__stats", start: "top 85%" },
  });
  gsap.from(".tools li", {
    y: 24, opacity: 0, duration: 0.9, stagger: 0.06, ease: "expo.out",
    scrollTrigger: { trigger: ".tools", start: "top 90%" },
  });
  gsap.from("[data-panel='single'] .pcard", {
    y: 70, opacity: 0, duration: 1.1, stagger: 0.07, ease: "expo.out", clearProps: "transform,opacity",
    scrollTrigger: { trigger: ".pgrid", start: "top 85%" },
  });
  gsap.from([".ptabs", ".pricing__note"], {
    y: 30, opacity: 0, duration: 1, ease: "expo.out",
    scrollTrigger: { trigger: ".pricing", start: "top 75%" },
  });
  gsap.from(".cform", {
    y: 60, opacity: 0, duration: 1.2, ease: "expo.out",
    scrollTrigger: { trigger: ".contact__layout", start: "top 88%" },
  });
  gsap.from(".step", {
    y: 50, opacity: 0, duration: 1.1, stagger: 0.12, ease: "expo.out",
    scrollTrigger: { trigger: ".process__grid", start: "top 82%" },
  });
  gsap.from(".contact__card", {
    y: 60, opacity: 0, duration: 1.1, stagger: 0.1, ease: "expo.out",
    scrollTrigger: { trigger: ".contact__side", start: "top 90%" },
  });
  gsap.to(".contact .reveal-line > span", {
    yPercent: 0, duration: 1.3, stagger: 0.1, ease: "expo.out",
    scrollTrigger: { trigger: ".contact__title", start: "top 80%" },
  });

  // Thumbnails: cinematic clip reveal
  $$(".thumb").forEach((el) => {
    gsap.fromTo(el,
      { clipPath: "inset(18% 0% 18% 0% round 14px)", opacity: 0 },
      {
        clipPath: "inset(0% 0% 0% 0% round 14px)", opacity: 1, duration: 1.4, ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 92%" },
      });
    gsap.fromTo($("img", el), { scale: 1.2 }, {
      scale: 1, duration: 1.8, ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 92%" },
      clearProps: "transform",
    });
  });

  /* ---------------- Work: horizontal pinned scroll ---------------- */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px)", () => {
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const bar = $(".work__progress span");
    const tween = gsap.to(track, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: {
        trigger: ".work",
        start: "top top",
        end: () => "+=" + dist(),
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
      },
    });
    gsap.from(".card, .card--end", {
      y: 120, opacity: 0, duration: 1.4, stagger: 0.08, ease: "expo.out",
      scrollTrigger: { trigger: ".work", start: "top 70%" },
    });
    return () => tween.kill();
  });

  /* ---------------- Card hover previews ---------------- */
  $$(".card").forEach((card) => {
    const video = $("video", card);
    const play = () => {
      if (!isFine) return;
      if (!video.src) video.src = card.dataset.video;
      video.currentTime = 0;
      const p = video.play();
      if (p) p.then(() => card.classList.add("is-playing")).catch(() => {});
    };
    const stop = () => {
      card.classList.remove("is-playing");
      video.pause();
    };
    card.addEventListener("mouseenter", play);
    card.addEventListener("mouseleave", stop);
    card.addEventListener("click", () => {
      stop();
      openLightbox({ video: card.dataset.video, caption: card.dataset.caption });
    });
  });

  $$(".thumb").forEach((t) =>
    t.addEventListener("click", () => openLightbox({ image: t.dataset.image, caption: t.dataset.caption }))
  );

  /* ---------------- Lightbox ---------------- */
  const lb = $(".lightbox");
  const stage = $(".lightbox__stage");
  const cap = $(".lightbox__caption");

  function openLightbox({ video, image, caption }) {
    stage.innerHTML = "";
    if (video) {
      const v = document.createElement("video");
      Object.assign(v, { src: video, controls: true, autoplay: true, playsInline: true, loop: true });
      stage.appendChild(v);
      v.play().catch(() => {});
    } else if (image) {
      const img = document.createElement("img");
      img.src = image;
      img.alt = caption || "";
      stage.appendChild(img);
    }
    cap.textContent = caption || "";
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    lenis.stop();
    heroVideos.forEach((v) => v.pause());
    $(".lightbox__close").focus({ preventScroll: true });
  }
  function closeLightbox() {
    if (!lb.classList.contains("is-open")) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    const v = $("video", stage);
    if (v) v.pause();
    setTimeout(() => (stage.innerHTML = ""), 500);
    lenis.start();
  }
  $(".lightbox__close").addEventListener("click", closeLightbox);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeLightbox(); closeMenu(); lenis.start(); }
  });

  /* ---------------- Cursor ---------------- */
  if (isFine) {
    const cur = $(".cursor");
    const dot = $(".cursor-dot");
    const label = $(".cursor__label");
    const cx = gsap.quickTo(cur, "x", { duration: 0.55, ease: "power3.out" });
    const cy = gsap.quickTo(cur, "y", { duration: 0.55, ease: "power3.out" });
    const dx = gsap.quickTo(dot, "x", { duration: 0.1 });
    const dy = gsap.quickTo(dot, "y", { duration: 0.1 });
    window.addEventListener("mousemove", (e) => { cx(e.clientX); cy(e.clientY); dx(e.clientX); dy(e.clientY); });

    document.addEventListener("mouseover", (e) => {
      const media = e.target.closest("[data-cursor='media']");
      const link = e.target.closest("a, button, .svc__row, .tools li");
      cur.classList.toggle("is-media", !!media);
      cur.classList.toggle("is-hover", !media && !!link);
      dot.style.opacity = media ? 0 : 1;
      if (media) label.textContent = media.dataset.label || "View";
    });
    document.addEventListener("mouseleave", () => gsap.to([cur, dot], { opacity: 0, duration: 0.3 }));
    document.addEventListener("mouseenter", () => gsap.to([cur, dot], { opacity: 1, duration: 0.3 }));

    // Magnetic elements
    $$(".magnetic, .nav__cta").forEach((el) => {
      const mx = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      const my = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.12);
        my((e.clientY - r.top - r.height / 2) * 0.18);
      });
      el.addEventListener("mouseleave", () => { mx(0); my(0); });
    });
  }

  /* ---------------- Pricing tabs ---------------- */
  const tabs = $$(".ptab");
  const pill = $(".ptabs__pill");
  const movePill = (tab) => {
    pill.style.width = tab.offsetWidth + "px";
    pill.style.transform = `translateX(${tab.offsetLeft - 6}px)`;
  };
  movePill($(".ptab.is-active"));
  window.addEventListener("resize", () => movePill($(".ptab.is-active")));
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.classList.contains("is-active")) return;
      tabs.forEach((t) => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-selected", String(t === tab)); });
      movePill(tab);
      $$("[data-panel]").forEach((p) => (p.hidden = p.dataset.panel !== tab.dataset.tab));
      const panel = $(`[data-panel='${tab.dataset.tab}']`);
      gsap.fromTo($$(".pcard", panel), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.07, ease: "expo.out", clearProps: "transform,opacity" });
      ScrollTrigger.refresh();
    });
  });

  /* ---------------- Book buttons -> contact form ---------------- */
  const form = $(".cform");
  const serviceSel = form.elements.service;
  $$(".pcard__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.service;
      const opt = [...serviceSel.options].find((o) => o.value === val || o.text === val);
      if (opt) serviceSel.value = opt.value;
      serviceSel.closest(".field").classList.remove("is-error");
      lenis.scrollTo(form, { offset: -100, duration: 1.6, onComplete: () => form.elements.name.focus({ preventScroll: true }) });
    });
  });

  /* ---------------- Contact form ---------------- */
  const status = $(".cform__status");
  let via = "whatsapp";
  $$(".cform [type=submit]").forEach((b) => b.addEventListener("click", () => (via = b.dataset.via)));
  form.addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("is-error"));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = form.elements;
    const required = ["name", "contact", "service", "message"];
    let ok = true;
    required.forEach((n) => {
      const bad = !f[n].value.trim();
      f[n].closest(".field").classList.toggle("is-error", bad);
      if (bad) ok = false;
    });
    if (!ok) {
      status.className = "cform__status mono is-error";
      status.textContent = "Please fill in all the required fields (*).";
      return;
    }
    const lines = [
      `Hi Paras! I'd like to work with you.`,
      ``,
      `Name: ${f.name.value.trim()}`,
      `Contact: ${f.contact.value.trim()}`,
      `Service: ${f.service.value}`,
      f.deadline.value.trim() ? `Deadline: ${f.deadline.value.trim()}` : null,
      ``,
      `Project: ${f.message.value.trim()}`,
    ].filter((l) => l !== null);
    const text = lines.join("\n");
    if (via === "email") {
      sendEmail(f, text);
      return;
    }
    window.open(`https://wa.me/919022216695?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    status.className = "cform__status mono is-ok";
    status.textContent = "Opening WhatsApp — just hit send.";
  });

  // Email is delivered straight to the inbox through FormSubmit (no mail app needed).
  const EMAIL_TO = "parasdudhapachare42@gmail.com";
  const emailBtn = $(".cform [data-via=email]");
  async function sendEmail(f, text) {
    const contact = f.contact.value.trim();
    const payload = {
      name: f.name.value.trim(),
      contact,
      service: f.service.value,
      deadline: f.deadline.value.trim() || "—",
      message: f.message.value.trim(),
      _subject: `New project enquiry — ${f.service.value}`,
      _template: "table",
      _captcha: "false",
    };
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) payload._replyto = contact;

    const label = emailBtn.innerHTML;
    emailBtn.disabled = true;
    emailBtn.textContent = "Sending…";
    status.className = "cform__status mono";
    status.textContent = "Sending your message…";
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL_TO}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== "true") throw new Error(data.message || "Send failed");
      status.className = "cform__status mono is-ok";
      status.textContent = "Message sent! I'll get back to you soon.";
      form.reset();
    } catch (err) {
      status.className = "cform__status mono is-error";
      status.innerHTML = `Couldn't send right now. Please email <a href="mailto:${EMAIL_TO}" style="text-decoration:underline">${EMAIL_TO}</a> or use WhatsApp.`;
    } finally {
      emailBtn.disabled = false;
      emailBtn.innerHTML = label;
    }
  }

  /* ---------------- Copy email ---------------- */
  const copyBtn = $(".copy-btn");
  copyBtn.addEventListener("click", async () => {
    const txt = copyBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(txt);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch {}
      ta.remove();
    }
    const t = $(".copy-btn__text", copyBtn);
    copyBtn.classList.add("is-copied");
    t.textContent = "Copied";
    setTimeout(() => { copyBtn.classList.remove("is-copied"); t.textContent = "Copy email"; }, 1800);
  });

  /* ---------------- Clock + year ---------------- */
  const clock = $(".js-clock");
  const fmt = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });
  const tickClock = () => (clock.textContent = fmt.format(new Date()));
  tickClock();
  setInterval(tickClock, 15000);
  $(".js-year").textContent = new Date().getFullYear();

  window.addEventListener("load", () => { movePill($(".ptab.is-active")); ScrollTrigger.refresh(); });
  if (document.fonts) document.fonts.ready.then(() => movePill($(".ptab.is-active")));
})();
