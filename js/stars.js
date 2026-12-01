(function () {
 const { $, S, D, once } = window.BTU;
 once("stars", () => {
  const cv = $("#fx");
  const cx = cv.getContext("2d");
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
   if (document.hidden) {
    requestAnimationFrame(tick);
    return;
   }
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
 });
})();
