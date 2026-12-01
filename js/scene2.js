(function () {
 if (!window.gsap || !window.ScrollTrigger) return;
 const { S, once } = window.BTU;
 once("scene2", () => {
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
 });
})();
