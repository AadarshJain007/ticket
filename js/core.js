(function () {
 if (window.__BTU_INIT) return;
 window.__BTU_INIT = true;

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
 const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
 const low = matchMedia("(pointer: coarse)").matches || innerWidth <= 760 || (navigator.hardwareConcurrency || 8) <= 4;
 const topOf = (e) => {
  const p = e.parentElement;
  const o = p && p.classList.contains("pin-spacer") ? p : e;
  return o.getBoundingClientRect().top + scrollY;
 };
 const go = (y) => scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });

 const dots = $("#dots");
 dots.replaceChildren();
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

 const S = { fade: 0, speed: 0.15, dens: 1, boost: 0, mx: 0, my: 0 };
 const cg = $("#cg");
 const pointerHooks = [];
 const sceneHooks = [];
 let curScene = -1;

 function syncScene(idx) {
  if (idx === curScene) return;
  curScene = idx;
  $("#cn").textContent = "0" + (idx + 1);
  $("#cl").textContent = NAMES[idx];
  $$("button", dots).forEach((b, i) => {
   const act = i === idx;
   b.classList.toggle("on", act);
   if (act) b.setAttribute("aria-current", "true");
   else b.removeAttribute("aria-current");
  });
  cg.style.background = "radial-gradient(circle," + GLOWS[idx] + ",transparent 65%)";
  sceneHooks.forEach((fn) => fn(idx));
 }

 syncScene(0);

 if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const qx = gsap.quickTo(cg, "x", { duration: 0.8 });
  const qy = gsap.quickTo(cg, "y", { duration: 0.8 });

  addEventListener(
   "pointermove",
   (e) => {
    if (e.pointerType === "touch") return;
    qx(e.clientX);
    qy(e.clientY);
    S.mx = (e.clientX / innerWidth) * 2 - 1;
    S.my = (e.clientY / innerHeight) * 2 - 1;
    pointerHooks.forEach((fn) => fn(S.mx, S.my));
   },
   { passive: true }
  );

  let secTops = secs.map(topOf);
  let halfH = innerHeight * 0.5;
  const cacheLayout = () => {
   secTops = secs.map(topOf);
   halfH = innerHeight * 0.5;
  };
  ScrollTrigger.addEventListener("refresh", cacheLayout);
  const setBar = gsap.quickSetter("#bar", "scaleX");

  ScrollTrigger.create({
   start: 0,
   end: "max",
   refreshPriority: -1,
   onUpdate: (s) => {
    S.boost = gsap.utils.clamp(-3, 3, s.getVelocity() / 800);
    setBar(s.progress);
    const y = scrollY + halfH;
    let a = 0;
    for (let i = 0; i < secTops.length; i++) {
     if (secTops[i] <= y) a = i;
    }
    syncScene(a);
   }
  });

  addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
 }

 const modules = {};

 window.BTU = {
  $,
  $$,
  S,
  go,
  topOf,
  reduced,
  low,
  cur: () => curScene,
  D: Math.min(devicePixelRatio || 1, 2),
  onPointer: (fn) => pointerHooks.push(fn),
  onScene: (fn) => sceneHooks.push(fn),
  once: (k, fn) => {
   if (modules[k]) return;
   modules[k] = true;
   fn();
  }
 };
})();
