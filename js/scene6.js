(function () {
 if (!window.gsap || !window.ScrollTrigger) return;
 const { $, $$, once } = window.BTU;
 once("scene6", () => {
  gsap.to("#ln", {
   scaleY: 1,
   ease: "none",
   scrollTrigger: { trigger: "#tl", start: "top 60%", end: "bottom 70%", scrub: true }
  });

  $$(".it").forEach((it) => {
   gsap
    .timeline({ scrollTrigger: { trigger: it, start: "top 65%", toggleActions: "play none none reverse" } })
    .from($(".yr span", it), { yPercent: 110, duration: 1.1, ease: "expo.out" })
    .from($(".dot", it), { scale: 0, duration: 0.5 }, 0)
    .from($$(".bx small, .bx h4, .bx p", it), { y: 30, opacity: 0, stagger: 0.12, duration: 0.8 }, 0.3)
    .from($(".gl", it), { opacity: 0, duration: 1.4 }, 0);
  });

  gsap.to(".t6 .big", {
   yPercent: -25,
   ease: "none",
   scrollTrigger: { trigger: ".t6", start: "top bottom", end: "bottom top", scrub: true }
  });
 });
})();
