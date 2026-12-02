(function () {
 if (!window.gsap || !window.ScrollTrigger) return;
 const { $, S, go, once } = window.BTU;
 once("scene7", () => {
  const t7 = gsap.timeline({
   scrollTrigger: {
    trigger: "#s7",
    start: "top top",
    end: "+=520%",
    pin: true,
    scrub: 0.6
   }
  });

  t7
   .fromTo(S, { dens: 1, speed: 0.7 }, { dens: 0.08, speed: 0.08, duration: 3, immediateRender: false }, 0)
   .to(".dark", { opacity: 0.88, duration: 3 }, 0)
   .fromTo("#st1", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6 }, 0.3)
   .to("#st1", { opacity: 0, duration: 0.5 }, 1.4)
   .fromTo("#st2", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6 }, 1.9)
   .to("#st2", { opacity: 0, duration: 0.5 }, 3)
   .fromTo(".fin", { opacity: 0, scale: 1.3, filter: "blur(18px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.2 }, 3.5)
   .to(".fin", { y: "-32vh", scale: 0.5, duration: 1 }, 5)
   .fromTo("#cred", { y: "100vh" }, { y: "-105%", duration: 4, ease: "none" }, 5.2)
   .to(".fin", { opacity: 0, duration: 0.8 }, 8.6)
   .to(".dark", { opacity: 0.96, duration: 0.8 }, 8.8)
   .fromTo("#doom", { opacity: 0, y: 20 }, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.8 }, 8.9)
   .to("#again", { opacity: 1, pointerEvents: "auto", duration: 0.4 }, 9.2);

  $("#again").onclick = () => go(0);
 });
})();
