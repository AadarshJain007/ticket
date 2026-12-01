(function () {
 if (!window.gsap || !window.ScrollTrigger) return;
 const { $, $$, go, S, D, reduced, low, once } = window.BTU;
 once("scene4", () => {

 const ST = [
  ["SPACE", "#2f8cff", "The doorway between worlds. A cube of pure blue that folds distance into nothing."],
  ["MIND", "#ffd21f", "Thought made light. It rests inside a scepter and wakes every mind it touches."],
  ["REALITY", "#e62429", "A liquid red that rewrites what is true, and bleeds into everything."],
  ["POWER", "#9b4dff", "Violet fire sealed in an orb. It can level a planet, or raise one."],
  ["TIME", "#2fe07a", "A green eye that bends the clock and lets one choice be taken back."],
  ["SOUL", "#ff8a1f", "Hidden at the end of the world. It asks for the one thing you love."]
 ];

 const s4 = $("#s4");
 const stg = $(".stage", s4);
 const dks = $$(".dk", s4);
 let cur = -2;
 let isVis = false;
 let setC = () => {};
 let pop = () => {};
 let syncSize = () => {};
 let renderGem = null;

 if ("IntersectionObserver" in window) {
  new IntersectionObserver(
   (entries) => {
    isVis = entries[0].isIntersecting;
    s4.classList.toggle("active", isVis);
    if (isVis && renderGem) renderGem();
   },
   { threshold: 0.01 }
  ).observe(s4);
 } else {
  isVis = true;
  s4.classList.add("active");
 }

 try {
  if (window.THREE) {
   const cvs = $("#g3");
   const R = new THREE.WebGLRenderer({ canvas: cvs, alpha: true, antialias: !low, powerPreference: "high-performance" });
   R.setPixelRatio(low ? 1 : D);
   const sc = new THREE.Scene();
   const cam = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
   cam.position.z = 6.2;
   const mat = new THREE.MeshPhysicalMaterial({
    color: 0x2f8cff,
    emissive: 0x2f8cff,
    emissiveIntensity: 0.7,
    roughness: 0.18,
    metalness: 0.35,
    flatShading: true,
    transparent: true,
    opacity: 0.94
   });
   const m = new THREE.Mesh(new THREE.OctahedronGeometry(1.3, 0), mat);
   m.scale.y = 1.35;
   sc.add(m);
   const lm = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.65 });
   m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), lm));
   const inner = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.6, 0),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })
   );
   inner.scale.y = 1.35;
   sc.add(inner);
   const sh = new THREE.Group();
   sc.add(sh);
   const shm = new THREE.MeshBasicMaterial({ color: 0x2f8cff });
   for (let i = 0; i < 14; i++) {
    const q = new THREE.Mesh(new THREE.TetrahedronGeometry(0.07 + Math.random() * 0.08), shm);
    const a = Math.random() * 6.28;
    const r = 2 + Math.random() * 0.9;
    q.position.set(Math.cos(a) * r, (Math.random() - 0.5) * 2.8, Math.sin(a) * r);
    sh.add(q);
   }
   const L = new THREE.PointLight(0xffffff, 1.35, 30);
   L.position.set(3, 3, 5);
   const L2 = new THREE.PointLight(0x2f8cff, 2.2, 30);
   L2.position.set(-4, -2, 3);
   sc.add(L, L2, new THREE.AmbientLight(0xffffff, 0.25));
   const tgt = new THREE.Color(0x2f8cff);
   let kick = 0;
   setC = (c) => tgt.set(c);
   pop = () => {
    kick = 1;
   };
   syncSize = () => {
    const w = cvs.clientWidth;
    if (!w) return;
    const pr = low ? 1 : Math.min(devicePixelRatio || 1, 2);
    R.setPixelRatio(pr);
    R.setSize(w, w, false);
   };
   addEventListener("resize", syncSize, { passive: true });
   renderGem = () => {
    if (!cvs.clientWidth) return;
    const pr = low ? 1 : Math.min(devicePixelRatio || 1, 2);
    if (cvs.width !== cvs.clientWidth * pr) syncSize();
    mat.color.lerp(tgt, 0.18);
    mat.emissive.copy(mat.color);
    shm.color.copy(mat.color);
    L2.color.copy(mat.color);
    kick *= 0.92;
    m.rotation.y += (reduced ? 0.002 : 0.012) + kick * 0.12;
    m.rotation.x = S.my * 0.4;
    m.rotation.z = -S.mx * 0.25;
    m.scale.setScalar(1 + kick * 0.25);
    m.scale.y *= 1.35;
    inner.rotation.y = -m.rotation.y * 2;
    inner.scale.y = 1.35;
    sh.rotation.y += 0.01 + kick * 0.1;
    R.render(sc, cam);
   };
   gsap.ticker.add(() => {
    if (!isVis || document.hidden || cur === 6) return;
    renderGem();
   });
   $("#gem").classList.add("d3");
  }
 } catch (e) {}

 function burst(m) {
  if (reduced) return;
  pop();
  const n = low ? (m > 1 ? 16 : 10) : (m > 1 ? 36 : 20);
  for (let k = 0; k < n; k++) {
   const d = document.createElement("i");
   d.className = "sp";
   stg.appendChild(d);
   const a = Math.random() * 6.283;
   const r = (m > 1 ? 520 : 320) * (0.3 + Math.random());
   gsap.fromTo(
    d,
    { x: 0, y: 0, scale: 1, opacity: 1 },
    { x: Math.cos(a) * r, y: Math.sin(a) * r, scale: 0, opacity: 0, duration: 1 + Math.random() * 1.2, ease: "expo.out", onComplete: () => d.remove() }
   );
  }
  gsap.fromTo("#shock", { scale: 0, opacity: 0.9 }, { scale: m > 1 ? 9 : 6, opacity: 0, duration: 1.4, ease: "power3.out" });
  gsap.fromTo("#fl", { opacity: m > 1 ? 0.95 : 0.35 }, { opacity: 0, duration: m > 1 ? 1.8 : 0.7 });
  gsap.fromTo(
   stg,
   { x: () => (Math.random() - 0.5) * (m > 1 ? 36 : 16), y: () => (Math.random() - 0.5) * (m > 1 ? 36 : 16) },
   { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,.2)" }
  );
 }

 function r4(p) {
  const all = p > 0.86;
  const i = all ? 6 : Math.min(5, Math.floor((p / 0.86) * 6));
  if (i === cur) return;
  const first = cur === -2;
  cur = i;
  if (!first) burst(all ? 2 : 1);
  dks.forEach((d, j) => {
   d.classList.toggle("on", all || j <= i);
   d.classList.toggle("act", !all && j === i);
  });
  if (all) {
   s4.style.setProperty("--c", "#f1b32c");
   setC("#f1b32c");
   gsap.to("#gem, #sn, #sd", { opacity: 0, duration: 0.25, overwrite: true });
   gsap.fromTo("#ring", { opacity: 0, scale: 0.2, rotate: -120 }, { opacity: 1, scale: 1, rotate: 0, duration: 1.2, ease: "expo.out", overwrite: true });
   gsap.fromTo("#all", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.85, delay: 0.25, ease: "power3.out", overwrite: true });
   return;
  }
  const s = ST[i];
  s4.style.setProperty("--c", s[1]);
  setC(s[1]);
  $("#sn").textContent = s[0];
  $("#sd").textContent = s[2];
  gsap.to("#ring, #all", { opacity: 0, duration: 0.3, overwrite: true });
  gsap.set("#gem, #sn, #sd", { opacity: 1 });
  gsap.fromTo("#gem", { scale: 0.3, rotate: -40, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 1.1, ease: "expo.out", overwrite: true });
  gsap.fromTo("#sn, #sd", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", overwrite: true });
 }

 const ss = ScrollTrigger.create({
  trigger: "#s4",
  start: "top top",
  end: "+=700%",
  pin: true,
  onUpdate: (s) => r4(s.progress)
 });

 dks.forEach((d, j) => {
  d.onclick = () => {
   go(ss.start + ((j + 0.5) / 6) * 0.84 * (ss.end - ss.start));
  };
 });

 r4(0);
 if (!$("#gem").classList.contains("d3")) {
  gsap.to("#gem .gem", { rotateY: 360, duration: 12, repeat: -1, ease: "none" });
 }
 });
})();
