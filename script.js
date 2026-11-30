(function () {
 const $ = (s, c = document) => c.querySelector(s);
 const $$ = (s, c = document) => [...c.querySelectorAll(s)];

 const NAMES = [
  "THE OPENING",
  "THE UNIVERSE",
  "THE HEROES",
  "THE INFINITY SAGA",
  "THE MULTIVERSE",
  "THE LEGACY",
  "THE FINAL MOMENT"
 ];

 const GLOWS = [
  "#e6242922",
  "#3a5fe022",
  "#f1b32c1a",
  "#f1b32c22",
  "#8a3cff2a",
  "#e6242922",
  "#00000000"
 ];

 const secs = $$(".sc");
 const topOf = (e) => {
  const p = e.parentElement;
  const o = p && p.classList.contains("pin-spacer") ? p : e;
  return o.getBoundingClientRect().top + scrollY;
 };
 const go = (y) => scrollTo({ top: y, behavior: "smooth" });

 const dots = $("#dots");
 NAMES.forEach((n, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.setAttribute("aria-label", "Scene 0" + (i + 1) + " — " + n);
  b.innerHTML = "<span>" + n + "</span><b></b>";
  b.onclick = () => go(topOf(secs[i]));
  dots.appendChild(b);
 });

 $("#logo").onclick = (e) => {
  e.preventDefault();
  go(0);
 };

 let ac;
 let flt;
 let on = false;

 $("#snd").onclick = () => {
  try {
   if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const g = ac.createGain();
    g.gain.value = 0;
    flt = ac.createBiquadFilter();
    flt.type = "lowpass";
    flt.frequency.value = 300;
    [55, 55.4, 82.5, 110.3].forEach((f, i) => {
     const o = ac.createOscillator();
     o.type = i < 2 ? "sawtooth" : "sine";
     o.frequency.value = f;
     const og = ac.createGain();
     og.gain.value = i < 2 ? 0.16 : 0.12;
     o.connect(og);
     og.connect(flt);
     o.start();
    });
    const l = ac.createOscillator();
    const lg = ac.createGain();
    l.frequency.value = 0.07;
    lg.gain.value = 140;
    l.connect(lg);
    lg.connect(flt.frequency);
    l.start();
    flt.connect(g);
    g.connect(ac.destination);
    ac.master = g;
   }
   on = !on;
   ac.resume();
   const g = ac.master.gain;
   g.cancelScheduledValues(ac.currentTime);
   g.linearRampToValueAtTime(on ? 0.35 : 0, ac.currentTime + 1.5);
   $("#snd").classList.toggle("on", on);
   $("#snd").setAttribute("aria-pressed", String(on));
   $("#sl").textContent = on ? "SOUND ON" : "SOUND OFF";
  } catch (e) {}
 };

 const cv = $("#fx");
 const cx = cv.getContext("2d");
 const D = Math.min(devicePixelRatio || 1, 2);
 const S = { fade: 0, speed: 0.15, dens: 1, boost: 0, mx: 0, my: 0 };
 const N = 340;
 const stars = [];
 let W;
 let H;

 function rs() {
  W = innerWidth;
  H = innerHeight;
  cv.width = W * D;
  cv.height = H * D;
  cv.style.width = W + "px";
  cv.style.height = H + "px";
  cx.setTransform(D, 0, 0, D, 0, 0);
 }

 const mk = (s) => {
  s.x = (Math.random() - 0.5) * 2;
  s.y = (Math.random() - 0.5) * 2;
  s.z = s.z === undefined ? Math.random() : 1;
  s.c = Math.random();
  return s;
 };

 for (let i = 0; i < N; i++) stars.push(mk({}));
 addEventListener("resize", rs);
 rs();

 const COL = (c) =>
  c < 0.1 ? "255,200,120" : c < 0.2 ? "150,190,255" : c < 0.26 ? "255,110,110" : "255,255,255";

 let last = 0;
 function tick(t) {
  const dt = Math.min(t - last, 50);
  last = t;
  S.boost *= 0.93;
  cx.clearRect(0, 0, W, H);
  const sp = S.speed + Math.abs(S.boost);
  const n = (N * S.dens) | 0;
  const k = Math.min(W, H) * 0.14;
  for (let i = 0; i < n; i++) {
   const s = stars[i];
   s.z -= sp * dt * 0.0004 * (0.5 + s.c);
   const px = W / 2 + (s.x / s.z) * k * (W / H > 1 ? 1.2 : 1) + S.mx * (1 - s.z) * 24;
   const py = H / 2 + (s.y / s.z) * k + S.my * (1 - s.z) * 16;
   if (s.z < 0.012 || px < -20 || px > W + 20 || py < -20 || py > H + 20) {
    mk(s);
    continue;
   }
   const a = S.fade * Math.min(1, (1 - s.z) * 1.5 + 0.12);
   const col = COL(s.c);
   if (sp > 1.3) {
    const z2 = s.z + Math.min(0.14, sp * 0.011);
    const qx = W / 2 + (s.x / z2) * k * (W / H > 1 ? 1.2 : 1);
    const qy = H / 2 + (s.y / z2) * k;
    cx.strokeStyle = "rgba(" + col + "," + a + ")";
    cx.lineWidth = (1 - s.z) * 1.8 + 0.3;
    cx.beginPath();
    cx.moveTo(qx, qy);
    cx.lineTo(px, py);
    cx.stroke();
   } else {
    const r = (1 - s.z) * 2.2 + 0.4;
    cx.fillStyle = "rgba(" + col + "," + a + ")";
    cx.fillRect(px, py, r, r);
   }
  }
  requestAnimationFrame(tick);
 }
 requestAnimationFrame(tick);

 const cg = $("#cg");
 let curScene = -1;

 function syncScene(idx) {
  if (idx === curScene) return;
  curScene = idx;
  $("#cn").textContent = "0" + (idx + 1);
  $("#cl").textContent = NAMES[idx];
  $$("button", dots).forEach((b, i) => b.classList.toggle("on", i === idx));
  cg.style.background = "radial-gradient(circle," + GLOWS[idx] + ",transparent 65%)";
  if (flt) flt.frequency.setTargetAtTime(280 + idx * 110, ac.currentTime, 1.2);
 }

 syncScene(0);

 if (!window.gsap || !window.ScrollTrigger) return;

 gsap.registerPlugin(ScrollTrigger);
 ScrollTrigger.config({ ignoreMobileResize: true });

 const qx = gsap.quickTo(cg, "x", { duration: 0.8 });
 const qy = gsap.quickTo(cg, "y", { duration: 0.8 });

 addEventListener("pointermove", (e) => {
  if (e.pointerType === "touch") return;
  qx(e.clientX);
  qy(e.clientY);
  S.mx = (e.clientX / innerWidth) * 2 - 1;
  S.my = (e.clientY / innerHeight) * 2 - 1;
  gsap.to(".glow", { x: S.mx * 40, duration: 2, overwrite: "auto" });
 });

 $$("[data-s]").forEach((e) => {
  e.innerHTML = [...e.textContent].map((c) => '<span class="ch">' + c + "</span>").join("");
 });
 gsap.set(".kick span", { yPercent: 120 });
 gsap.set(".ch", { yPercent: 115 });

 const intro = gsap.timeline({ delay: 0.5 });
 intro
  .to(S, { fade: 1, duration: 3.5, ease: "power1.in" }, 0)
  .to(".glow i", { opacity: 1, duration: 4, ease: "power2.out" }, 0.4)
  .to(".kick span", { yPercent: 0, duration: 1.6, ease: "expo.out" }, 1.8)
  .to(".kick", { opacity: 0.45, duration: 1.5 }, 4.2)
  .to(".l1 .ch", { yPercent: 0, duration: 1.5, stagger: 0.07, ease: "expo.out" }, 3.4)
  .to(".l2 .ch", { yPercent: 0, duration: 1.5, stagger: 0.05, ease: "expo.out" }, 3.9)
  .to(".scr span", { opacity: 0.7, duration: 1.2 }, 5.6);

 gsap
  .timeline({
   scrollTrigger: {
    trigger: "#s1",
    start: "top top",
    end: "+=120%",
    pin: true,
    scrub: 0.6
   }
  })
  .to("#h1w", { scale: 1.7, opacity: 0, filter: "blur(10px)", ease: "power2.in" }, 0)
  .to(".glow", { scale: 1.6, opacity: 0.2 }, 0)
  .to(".scr", { opacity: 0 }, 0)
  .to(S, { speed: 1.2 }, 0);

 gsap
  .timeline({
   scrollTrigger: {
    trigger: "#s2",
    start: "top top",
    end: "+=260%",
    pin: true,
    scrub: 0.6
   }
  })
  .fromTo("#uni", { scale: 0.45, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2 }, 0)
  .fromTo(".c2 .lab", { opacity: 0 }, { opacity: 0.85, duration: 0.6 }, 0.3)
  .fromTo(S, { speed: 1.2 }, { speed: 3, duration: 1.6, immediateRender: false }, 0)
  .fromTo("#u2", { opacity: 0, y: 30 }, { opacity: 0.85, y: 0, duration: 0.8 }, 1)
  .to(".n1", { scale: 2.4, xPercent: -6, yPercent: 4, duration: 3, ease: "none" }, 0)
  .to(".n2", { scale: 2.5, xPercent: 7, yPercent: -5, duration: 3, ease: "none" }, 0.1)
  .to(".n3", { scale: 2.3, xPercent: -4, yPercent: -6, duration: 3, ease: "none" }, 0.2)
  .to(S, { speed: 9, duration: 1.2 }, 2)
  .to("#uni, #u2, .c2 .lab", { scale: 7, opacity: 0, duration: 1.4, ease: "power3.in" }, 2.2)
  .to(S, { speed: 0.7, duration: 1 }, 3.6);

 ScrollTrigger.create({
  onUpdate: (s) => {
   S.boost = gsap.utils.clamp(-3, 3, s.getVelocity() / 800);
   const mx = document.documentElement.scrollHeight - innerHeight;
   gsap.set("#bar", { scaleX: mx > 0 ? scrollY / mx : 0 });
   let a = 0;
   secs.forEach((e, i) => {
    if (topOf(e) <= scrollY + innerHeight * 0.5) a = i;
   });
   syncScene(a);
  }
 });

 addEventListener("load", () => ScrollTrigger.refresh());
})();
