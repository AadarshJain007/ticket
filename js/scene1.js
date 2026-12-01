(function () {
 if (!window.gsap || !window.ScrollTrigger) return;
 const { $$, S, onPointer, reduced, cur, once } = window.BTU;
 once("scene1", () => {
  onPointer((mx) => {
   if (!reduced && cur() === 0) gsap.to(".glow", { x: mx * 40, duration: 2, overwrite: "auto" });
  });

  $$("[data-s]").forEach((e) => {
   e.innerHTML = [...e.textContent].map((c) => '<span class="ch">' + c + "</span>").join("");
  });

  if (reduced) {
   S.fade = 1;
   gsap.set(".glow i", { opacity: 1 });
   gsap.set(".kick", { opacity: 0.45 });
   gsap.set(".kick span, .ch", { yPercent: 0 });
   gsap.set(".scr span", { opacity: 0.7 });
  } else {
   gsap.set(".kick span", { yPercent: 120 });
   gsap.set(".ch", { yPercent: 115 });

   gsap
    .timeline({ delay: 0.5 })
    .to(S, { fade: 1, duration: 3.5, ease: "power1.in" }, 0)
    .to(".glow i", { opacity: 1, duration: 4, ease: "power2.out" }, 0.4)
    .to(".kick span", { yPercent: 0, duration: 1.6, ease: "expo.out" }, 1.8)
    .to(".kick", { opacity: 0.45, duration: 1.5 }, 4.2)
    .to(".l1 .ch", { yPercent: 0, duration: 1.5, stagger: 0.07, ease: "expo.out" }, 3.4)
    .to(".l2 .ch", { yPercent: 0, duration: 1.5, stagger: 0.05, ease: "expo.out" }, 3.9)
    .to(".scr span", { opacity: 0.7, duration: 1.2 }, 5.6);
  }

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
 });
})();
