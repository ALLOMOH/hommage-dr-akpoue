/* ==========================================================
   In Memoriam · Dr AKPOUE BROU Jean-Marie
   ========================================================== */
(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const intro = $("#intro");
  const envelope = $("#envelope");
  const book = $("#book");
  const sections = $$(".page");
  const doves = $("#doves");
  const music = $("#music");
  const musicBtn = $("#musicBtn");
  const currentLabel = $("#current");
  const progress = $("#progress");

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  /* ---------- Lauriers dorés (générés) ---------- */
  function laurelSVG(side) {
    const P0 = [92, 196], P1 = [-4, 150], P2 = [44, 6];
    const at = (t) => [
      (1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0],
      (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1],
    ];
    let leaves = "";
    let n = 0;
    const steps = 9;
    for (let k = 0; k < steps; k++) {
      const t = 0.08 + (k / (steps - 1)) * 0.84;
      const [x, y] = at(t);
      const [x2, y2] = at(t + 0.01);
      const ang = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI;
      const len = 26 - k * 1.6;
      const w = len * 0.36;
      const leaf = `M0 0 C ${w} ${-len * 0.3}, ${w} ${-len * 0.75}, 0 ${-len} C ${-w} ${-len * 0.75}, ${-w} ${-len * 0.3}, 0 0 Z`;
      for (const off of [-42, 42]) {
        leaves += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(ang + 90 + off).toFixed(1)})"><path class="leaf" style="--n:${n++}" d="${leaf}" fill="url(#goldGrad)"/></g>`;
      }
    }
    const [tx, ty] = at(0.97);
    leaves += `<g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) rotate(-20)"><path class="leaf" style="--n:${n++}" d="M0 0 C 5 -6, 5 -14, 0 -20 C -5 -14, -5 -6, 0 0 Z" fill="url(#goldGrad)"/></g>`;
    const stem = `<path d="M${P0} Q${P1} ${P2}" fill="none" stroke="url(#goldGrad)" stroke-width="2.4" stroke-linecap="round"/>`;
    return `<svg class="laurel laurel--${side}" viewBox="-20 -10 130 215" aria-hidden="true">${stem}${leaves}</svg>`;
  }
  $$("[data-laurel]").forEach((m) => m.insertAdjacentHTML("afterbegin", laurelSVG("l") + laurelSVG("r")));

  /* ---------- Colombes ---------- */
  const DOVE = `
    <svg viewBox="0 0 100 60" aria-hidden="true">
      <g class="bob">
        <path class="wing wing--back" d="M47 31 C 44 14, 36 4, 24 -2 C 30 10, 33 22, 38 32 Z" fill="#d9d6cf"/>
        <path d="M24 35 L 3 27 L 8 35 L 3 44 Z" fill="#ece9e2"/>
        <path d="M20 35 C 30 27, 55 26, 68 30 C 73 24, 81 22, 87 25 L 96 27.5 L 88 30.5 C 86 36, 78 40, 68 41 C 55 46, 35 45, 20 35 Z" fill="#fbfaf6"/>
        <circle cx="84" cy="26.5" r="1.3" fill="#2b2b2b"/>
        <path class="wing" d="M45 31 C 40 12, 30 2, 14 -4 C 24 8, 30 22, 36 33 Z" fill="#ffffff"/>
        <path class="wing" d="M45 31 C 40 12, 30 2, 14 -4" fill="none" stroke="#e2ded4" stroke-width=".8"/>
      </g>
    </svg>`;

  function spawnDove({ x0, y0, x1, y1, w, dur, delay = 0, op = 0.95 }) {
    const el = document.createElement("div");
    const left = x1 < x0;
    el.className = "dove" + (left ? " is-left" : "");
    el.innerHTML = DOVE;
    const tilt = Math.max(-25, Math.min(25, ((y1 - y0) / Math.abs(x1 - x0 || 1)) * 30));
    const r = left ? -tilt : tilt;
    el.style.cssText = `--x0:${x0}px;--y0:${y0}px;--x1:${x1}px;--y1:${y1}px;--w:${w}px;--dur:${dur}s;--delay:${delay}s;--op:${op};--r0:${r}deg;--r1:${r}deg;--flap:${rand(0.42, 0.62).toFixed(2)}s`;
    el.addEventListener("animationend", (e) => { if (e.animationName === "fly") el.remove(); });
    doves.appendChild(el);
  }

  function ambientDove() {
    if (document.hidden || doves.childElementCount > 5) return;
    const W = innerWidth, H = innerHeight;
    const toLeft = Math.random() < 0.4;
    const w = rand(38, W < 600 ? 60 : 80);
    const y0 = rand(0.06, 0.6) * H;
    spawnDove({
      x0: toLeft ? W + 40 : -w - 40,
      x1: toLeft ? -w - 60 : W + 60,
      y0,
      y1: y0 + rand(-0.25, 0.12) * H,
      w,
      dur: rand(14, 22) * (W < 600 ? 0.7 : 1),
      op: document.body.classList.contains("is-reading") ? rand(0.25, 0.45) : rand(0.55, 0.95),
    });
  }

  function burstDoves(originEl) {
    const r = originEl.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height * 0.45;
    const count = innerWidth < 600 ? 6 : 9;
    for (let i = 0; i < count; i++) {
      const w = rand(44, innerWidth < 600 ? 70 : 96);
      spawnDove({
        x0: cx - w / 2 + rand(-30, 30),
        y0: cy + rand(-10, 20),
        x1: cx + rand(-0.75, 0.75) * innerWidth,
        y1: -rand(0.25, 0.45) * innerHeight,
        w,
        dur: rand(3.6, 5.6),
        delay: 0.45 + i * 0.12,
      });
    }
  }

  if (!reduceMotion) {
    setTimeout(ambientDove, 900);
    setTimeout(ambientDove, 3500);
    setInterval(ambientDove, 7000);
  }

  /* ---------- Particules dorées (+ éclats à l'ouverture) ---------- */
  const canvas = $("#particles");
  const ctx = canvas.getContext("2d");
  let parts = [];
  let sparks = [];
  let lastW = 0;
  function sizeCanvas() {
    // ne pas tout régénérer quand seule la hauteur change (barre d'adresse mobile)
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (innerWidth !== lastW) {
      lastW = innerWidth;
      const n = Math.round(Math.min(70, (innerWidth * innerHeight) / 22000));
      parts = Array.from({ length: n }, () => newPart(true));
    }
  }
  function newPart(anywhere) {
    return {
      x: rand(0, innerWidth),
      y: anywhere ? rand(0, innerHeight) : innerHeight + 10,
      r: rand(0.5, 1.9),
      vy: rand(0.12, 0.45),
      vx: rand(-0.12, 0.12),
      a: rand(0.15, 0.7),
      p: rand(0, Math.PI * 2),
    };
  }
  function sparkBurst(x, y) {
    for (let i = 0; i < 46; i++) {
      const ang = rand(0, Math.PI * 2), sp = rand(1.2, 4.6);
      sparks.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 1, r: rand(0.8, 2.4), life: 1 });
    }
  }
  function tick() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.shadowColor = "rgba(232, 190, 90, .8)";
    ctx.shadowBlur = 6;
    for (const q of parts) {
      q.y -= q.vy;
      q.x += q.vx + Math.sin(q.p) * 0.15;
      q.p += 0.015;
      if (q.y < -10) Object.assign(q, newPart(false));
      ctx.beginPath();
      ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(232, 190, 90, ${q.a * (0.6 + 0.4 * Math.sin(q.p * 2))})`;
      ctx.fill();
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx; s.y += s.vy;
      s.vx *= 0.97; s.vy = s.vy * 0.97 + 0.04;
      s.life -= 0.016;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * s.life + 0.3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 220, 130, ${s.life})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  if (!reduceMotion) {
    sizeCanvas();
    addEventListener("resize", sizeCanvas);
    requestAnimationFrame(tick);
  }

  /* ---------- Apparition au défilement ---------- */
  const revealIO = new IntersectionObserver((entries) => {
    let k = 0;
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.style.setProperty("--d", `${Math.min(k++, 6) * 80}ms`);
      e.target.classList.add("is-in");
      revealIO.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

  /* ---------- Sommaire + page en cours ---------- */
  const tocList = $("#toc");
  sections.forEach((s) => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="#${s.id}">${s.dataset.title}</a>`;
    tocList.appendChild(li);
  });
  const tocLinks = $$("a", tocList);

  let activeId = "";
  function setActive(id) {
    if (id === activeId) return;
    activeId = id;
    const s = document.getElementById(id);
    currentLabel.textContent = s.dataset.title;
    currentLabel.classList.remove("is-changing");
    void currentLabel.offsetWidth;
    currentLabel.classList.add("is-changing");
    tocLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + id));
  }

  // la section qui croise le milieu de l'écran est la page en cours
  const spyIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px" });

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
      ticking = false;
    });
  }

  $("#toTop").addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  function showBook(targetId) {
    book.hidden = false;
    document.body.classList.remove("is-locked");
    document.body.classList.add("is-reading");
    $$(".r").forEach((el) => revealIO.observe(el));
    sections.forEach((s) => spyIO.observe(s));
    addEventListener("scroll", onScroll, { passive: true });
    setActive(sections[0].id);
    if (targetId) {
      const t = document.getElementById(targetId);
      if (t) t.scrollIntoView({ behavior: "auto", block: "start" });
    } else {
      scrollTo(0, 0);
    }
    onScroll();
    requestAnimationFrame(() => requestAnimationFrame(() => book.classList.add("is-visible")));
  }

  /* ---------- Ouverture de l'enveloppe ---------- */
  let opened = false;
  envelope.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    envelope.classList.add("is-open");
    intro.classList.add("is-opening");
    if (!reduceMotion) {
      const seal = $(".envelope__seal").getBoundingClientRect();
      sparkBurst(seal.left + seal.width / 2, seal.top + seal.height / 2);
      burstDoves(envelope);
    }
    playMusic();
    setTimeout(() => {
      intro.classList.add("is-leaving");
      showBook(null);
      setTimeout(() => (intro.hidden = true), 1100);
    }, reduceMotion ? 300 : 2200);
  });

  // Lien direct vers une page (#page-4 = programme) : on saute l'enveloppe
  const m = location.hash.match(/^#page-(\d+)$/);
  if (m && document.getElementById(`page-${m[1]}`)) {
    opened = true;
    intro.hidden = true;
    showBook(`page-${m[1]}`);
  }

  /* ---------- Musique de fond ---------- */
  const MUSIC_VOL = 0.4;
  let musicReady = false;
  let fadeRaf = 0;
  if (music.dataset.src) {
    music.src = music.dataset.src;
    musicReady = true;
    musicBtn.hidden = false;
    music.addEventListener("error", () => { musicReady = false; musicBtn.hidden = true; });
  }
  // Fondu doux du volume (ignoré sur iPhone, où le volume est fixé par l'appareil)
  function fadeTo(target, ms, done) {
    cancelAnimationFrame(fadeRaf);
    const from = music.volume, t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      music.volume = from + (target - from) * k;
      if (k < 1) fadeRaf = requestAnimationFrame(step);
      else if (done) done();
    };
    fadeRaf = requestAnimationFrame(step);
  }
  function setMusicState(on) {
    musicBtn.classList.toggle("is-on", on);
    musicBtn.setAttribute("aria-pressed", on ? "true" : "false");
    musicBtn.setAttribute("aria-label", on ? "Couper la musique" : "Écouter la musique");
    musicBtn.title = on ? "Couper la musique" : "Écouter la musique";
  }
  setMusicState(false);
  function playMusic() {
    if (!musicReady || !music.paused) return;
    music.volume = 0;
    music.play().then(() => { setMusicState(true); fadeTo(MUSIC_VOL, 2500); }).catch(() => {});
  }
  function stopMusic() {
    setMusicState(false);
    fadeTo(0, 600, () => music.pause());
  }
  musicBtn.addEventListener("click", () => {
    musicBtn.dataset.touched = "1";
    if (musicBtn.classList.contains("is-on")) stopMusic(); else playMusic();
  });
  // Arrivée par un lien direct (sans enveloppe) : la musique démarre au premier geste du visiteur
  if (intro.hidden && musicReady) {
    const firstGesture = (e) => {
      if (e.target.closest && e.target.closest("#musicBtn")) return;
      if (!musicBtn.dataset.touched) playMusic();
    };
    ["pointerdown", "keydown"].forEach((ev) => document.addEventListener(ev, firstGesture, { once: true, capture: true }));
  }

  /* ---------- Partage ---------- */
  const toast = $("#toast");
  let toastT;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove("is-on"), 2600);
  }
  $("#shareBtn").addEventListener("click", async () => {
    const data = {
      title: "In Memoriam · Dr AKPOUE BROU Jean-Marie",
      text: "Hommage au Dr AKPOUE BROU Jean-Marie (1957 – 2026) : faire-part et programme des obsèques.",
      url: location.href.split("#")[0],
    };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(data.url);
      say("Lien copié");
    } catch (err) {
      if (err && err.name !== "AbortError") say("Copiez l'adresse de la page pour la partager");
    }
  });

  /* ---------- Visionneuse ---------- */
  const lightbox = $("#lightbox");
  const lbImg = $("img", lightbox);
  $$(".ph").forEach((b) =>
    b.addEventListener("click", () => {
      lbImg.src = b.dataset.full;
      lbImg.alt = $("img", b).alt;
      lightbox.hidden = false;
    })
  );
  const closeLb = () => { lightbox.hidden = true; lbImg.src = ""; };
  lightbox.addEventListener("click", (e) => { if (e.target !== lbImg) closeLb(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !lightbox.hidden) closeLb(); });
})();
