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
  const stage = $("#stage");
  const pages = $$(".page", stage);
  const dotsBox = $("#dots");
  const label = $("#pageLabel");
  const prevBtn = $("#prevBtn");
  const nextBtn = $("#nextBtn");
  const doves = $("#doves");
  const music = $("#music");
  const musicBtn = $("#musicBtn");

  /* ---------- Lauriers dorés (générés) ---------- */
  function laurelSVG(side) {
    // tige courbe : du bas (près du médaillon) vers le haut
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
  $$("[data-laurel]").forEach((m) => {
    m.insertAdjacentHTML("afterbegin", laurelSVG("l") + laurelSVG("r"));
  });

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
    el.className = "dove" + (x1 < x0 ? " is-left" : "");
    el.innerHTML = DOVE;
    const tilt = Math.max(-25, Math.min(25, ((y1 - y0) / Math.abs(x1 - x0 || 1)) * 30));
    el.style.cssText = `--x0:${x0}px;--y0:${y0}px;--x1:${x1}px;--y1:${y1}px;--w:${w}px;--dur:${dur}s;--delay:${delay}s;--op:${op};--r0:${x1 < x0 ? -tilt : tilt}deg;--r1:${x1 < x0 ? -tilt : tilt}deg;--flap:${rand(0.42, 0.62).toFixed(2)}s`;
    el.addEventListener("animationend", (e) => { if (e.animationName === "fly") el.remove(); });
    doves.appendChild(el);
  }

  function ambientDove() {
    if (document.hidden || doves.childElementCount > 6) return;
    const W = innerWidth, H = innerHeight;
    const toLeft = Math.random() < 0.4;
    const w = rand(38, W < 600 ? 62 : 84);
    const y0 = rand(0.04, 0.6) * H;
    spawnDove({
      x0: toLeft ? W + 40 : -w - 40,
      x1: toLeft ? -w - 60 : W + 60,
      y0,
      y1: y0 + rand(-0.25, 0.12) * H,
      w,
      dur: rand(14, 22) * (W < 600 ? 0.7 : 1),
      op: rand(0.55, 0.95),
    });
  }

  function burstDoves(originEl) {
    const r = originEl.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height * 0.4;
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
        delay: 0.35 + i * 0.12,
      });
    }
  }

  if (!reduceMotion) {
    setTimeout(ambientDove, 900);
    setTimeout(ambientDove, 3500);
    setInterval(ambientDove, 6500);
  }

  /* ---------- Particules dorées ---------- */
  const canvas = $("#particles");
  const ctx = canvas.getContext("2d");
  let parts = [];
  function sizeCanvas() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, (innerWidth * innerHeight) / 22000));
    parts = Array.from({ length: n }, () => newPart(true));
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
  function tick() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const q of parts) {
      q.y -= q.vy;
      q.x += q.vx + Math.sin(q.p) * 0.15;
      q.p += 0.015;
      if (q.y < -10) Object.assign(q, newPart(false));
      const alpha = q.a * (0.6 + 0.4 * Math.sin(q.p * 2));
      ctx.beginPath();
      ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(232, 190, 90, ${alpha})`;
      ctx.shadowColor = "rgba(232, 190, 90, .8)";
      ctx.shadowBlur = 6;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  if (!reduceMotion) {
    sizeCanvas();
    addEventListener("resize", sizeCanvas);
    requestAnimationFrame(tick);
  }

  /* ---------- Livret ---------- */
  let current = 0;

  pages.forEach((p, pi) => {
    $$(".r", p).forEach((el, i) => el.style.setProperty("--i", i));
    const d = document.createElement("button");
    d.type = "button";
    d.className = "dot";
    d.setAttribute("role", "tab");
    d.setAttribute("aria-label", `Page ${pi + 1} : ${p.dataset.title}`);
    d.addEventListener("click", () => go(pi));
    dotsBox.appendChild(d);
  });
  const dots = $$(".dot", dotsBox);

  function go(n) {
    n = Math.max(0, Math.min(pages.length - 1, n));
    current = n;
    pages.forEach((p, i) => {
      p.classList.toggle("is-active", i === n);
      p.classList.toggle("is-before", i < n);
      p.setAttribute("aria-hidden", i === n ? "false" : "true");
      p.inert = i !== n;
    });
    const sc = $(".page__scroll", pages[n]);
    if (sc) sc.scrollTop = 0;
    dots.forEach((d, i) => {
      d.classList.toggle("is-active", i === n);
      d.setAttribute("aria-selected", i === n);
    });
    label.textContent = `${n + 1} / ${pages.length} · ${pages[n].dataset.title}`;
    prevBtn.disabled = n === 0;
    nextBtn.disabled = n === pages.length - 1;
    history.replaceState(null, "", `#page-${n + 1}`);
  }

  prevBtn.addEventListener("click", () => go(current - 1));
  nextBtn.addEventListener("click", () => go(current + 1));

  addEventListener("keydown", (e) => {
    if (book.hidden || !lightbox.hidden) return;
    if (e.key === "ArrowRight") go(current + 1);
    if (e.key === "ArrowLeft") go(current - 1);
  });

  // Glisser du doigt
  let sx = 0, sy = 0, st = 0;
  stage.addEventListener("touchstart", (e) => {
    const t = e.changedTouches[0];
    sx = t.clientX; sy = t.clientY; st = Date.now();
  }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    const t = e.changedTouches[0];
    const dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4 && Date.now() - st < 800) {
      go(current + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  function showBook(instant) {
    book.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => book.classList.add("is-visible")));
    go(current);
    if (instant) intro.hidden = true;
  }

  /* ---------- Ouverture de l'enveloppe ---------- */
  let opened = false;
  envelope.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    envelope.classList.add("is-open");
    intro.classList.add("is-opening");
    if (!reduceMotion) burstDoves(envelope);
    playMusic();
    setTimeout(() => {
      intro.classList.add("is-leaving");
      showBook(false);
      setTimeout(() => (intro.hidden = true), 1100);
    }, reduceMotion ? 300 : 2100);
  });

  // Lien direct vers une page (#page-4 = programme)
  const m = location.hash.match(/^#page-(\d+)$/);
  if (m) {
    current = Math.max(0, Math.min(pages.length - 1, +m[1] - 1));
    opened = true;
    showBook(true);
  }

  /* ---------- Musique (facultative) ---------- */
  let musicReady = false;
  if (music.dataset.src) {
    music.src = music.dataset.src;
    musicReady = true;
    musicBtn.hidden = false;
    music.addEventListener("error", () => { musicReady = false; musicBtn.hidden = true; });
  }

  function playMusic() {
    if (!musicReady) return;
    music.volume = 0.45;
    music.play().then(() => musicBtn.classList.add("is-on")).catch(() => {});
  }
  musicBtn.addEventListener("click", () => {
    if (music.paused) playMusic();
    else { music.pause(); musicBtn.classList.remove("is-on"); }
  });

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
