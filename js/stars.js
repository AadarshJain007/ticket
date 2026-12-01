(function () {
 const { $, S, reduced, low, once } = window.BTU;
 once("stars", () => {
  const cv = $("#fx");
  const cx = cv.getContext("2d");
  const N = low ? 110 : 200;
  const stars = [];
  let W;
  let H;
  let cleared = false;
  let prevState = "";

  const COL = (c) =>
   c < 0.1 ? "255,200,120" : c < 0.2 ? "150,190,255" : c < 0.26 ? "255,110,110" : "255,255,255";

  const mk = (s) => {
   s.x = (Math.random() - 0.5) * 2;
   s.y = (Math.random() - 0.5) * 2;
   s.z = s.z === undefined ? Math.random() : 1;
   s.c = Math.random();
   s.col = COL(s.c);
   return s;
  };

  function rs() {
   W = innerWidth;
   H = innerHeight;
   cv.width = W;
   cv.height = H;
   cv.style.width = W + "px";
   cv.style.height = H + "px";
   prevState = "";
  }

  for (let i = 0; i < N; i++) stars.push(mk({}));
  addEventListener("resize", rs, { passive: true });
  rs();

  let last = 0;
  function tick(t) {
   const dt = Math.min(t - last, 50);
   last = t;
   if (document.hidden) {
    requestAnimationFrame(tick);
    return;
   }
   if (S.fade <= 0.001) {
    if (!cleared) {
     cx.clearRect(0, 0, W, H);
     cleared = true;
     prevState = "";
    }
    requestAnimationFrame(tick);
    return;
   }
   if (reduced) {
    const sig = S.fade.toFixed(2) + ":" + S.dens.toFixed(2) + ":" + W + "x" + H;
    if (sig === prevState) {
     requestAnimationFrame(tick);
     return;
    }
    prevState = sig;
   }
   cleared = false;
   S.boost *= 0.93;
   cx.clearRect(0, 0, W, H);
   const sp = reduced ? 0 : S.speed + Math.abs(S.boost);
   const n = (N * S.dens) | 0;
   const hw = W * 0.5;
   const hh = H * 0.5;
   const k = Math.min(W, H) * 0.14;
   const kx = k * (W > H ? 1.2 : 1);
   const mx = reduced ? 0 : S.mx;
   const my = reduced ? 0 : S.my;
   const streak = !reduced && sp > 1.3;
   const zOff = streak ? Math.min(0.14, sp * 0.011) : 0;
   for (let i = 0; i < n; i++) {
    const s = stars[i];
    if (!reduced) s.z -= sp * dt * 0.0004 * (0.5 + s.c);
    const inv = 1 / s.z;
    const px = hw + s.x * inv * kx + mx * (1 - s.z) * 24;
    const py = hh + s.y * inv * k + my * (1 - s.z) * 16;
    if (s.z < 0.012 || px < -20 || px > W + 20 || py < -20 || py > H + 20) {
     mk(s);
     continue;
    }
    const a = S.fade * Math.min(1, (1 - s.z) * 1.5 + 0.12);
    if (streak) {
     const inv2 = 1 / (s.z + zOff);
     const qx = hw + s.x * inv2 * kx;
     const qy = hh + s.y * inv2 * k;
     cx.strokeStyle = "rgba(" + s.col + "," + a + ")";
     cx.lineWidth = (1 - s.z) * 1.8 + 0.3;
     cx.beginPath();
     cx.moveTo(qx, qy);
     cx.lineTo(px, py);
     cx.stroke();
    } else {
     const r = (1 - s.z) * 2.2 + 0.4;
     cx.fillStyle = "rgba(" + s.col + "," + a + ")";
     cx.fillRect(px, py, r, r);
    }
   }
   requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
 });
})();
