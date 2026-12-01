(function () {
 if (!window.gsap || !window.ScrollTrigger) return;
 const { $, $$, go, onPointer, cur, once } = window.BTU;
 once("scene3", () => {
  onPointer((mx, my) => {
   if (cur() !== 2) return;
   gsap.to(".art", {
    x: mx * 18,
    y: my * 12,
    rotationY: mx * 16,
    rotationX: -my * 16,
    transformPerspective: 900,
    duration: 1.2,
    overwrite: "auto"
   });
  });

  const track = $("#track");
  const hsel = $("#hsel");
  const hBtns = $$("button", hsel);

  const tw = gsap.to(track, {
   x: () => -(track.scrollWidth - innerWidth),
   ease: "none",
   scrollTrigger: {
    trigger: "#s3",
    start: "top top",
    end: () => "+=" + (track.scrollWidth - innerWidth) * 1.1,
    pin: true,
    scrub: 0.6,
    invalidateOnRefresh: true,
    onUpdate: (s) => {
     const i = Math.round(s.progress * 5);
     hBtns.forEach((b, j) => b.classList.toggle("on", j === i));
    }
   }
  });

  hBtns.forEach((b, i) => {
   b.onclick = () => {
    const s = tw.scrollTrigger;
    go(s.start + (i / 5) * (s.end - s.start));
   };
  });

  const RV = [
   ["circle(0% at 50% 50%)", "circle(110% at 50% 50%)"],
   ["inset(-35% 135% -35% -35%)", "inset(-35% -35% -35% -35%)"],
   ["polygon(50% -35%,50% -35%,50% 135%,50% 135%)", "polygon(-35% -35%,135% -35%,135% 135%,-35% 135%)"],
   ["circle(0% at 0% 100%)", "circle(165% at 0% 100%)"],
   ["inset(-35% -35% 135% -35%)", "inset(-35% -35% -35% -35%)"],
   ["polygon(135% -35%,135% -35%,135% 135%,135% 135%)", "polygon(-35% -35%,135% -35%,135% 135%,-35% 135%)"]
  ];

  $$(".hp").forEach((p, i) => {
   const triggerCfg =
    i === 0
     ? { trigger: "#s3", start: "top 60%", toggleActions: "play none none reverse" }
     : { trigger: p, containerAnimation: tw, start: "left 72%", toggleActions: "play none none reverse" };
   gsap
    .timeline({ scrollTrigger: triggerCfg })
    .fromTo($(".aw", p), { clipPath: RV[i][0], scale: 1.35, rotate: i % 2 ? 4 : -4 }, { clipPath: RV[i][1], scale: 1, rotate: 0, duration: 1.4, ease: "expo.out" }, 0)
    .from($$(".ht > *", p), { yPercent: 60, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out" }, 0.3);
  });
 });
})();
