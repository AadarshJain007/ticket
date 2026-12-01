(function () {
 if (!window.gsap || !window.ScrollTrigger) return;
 const { $, $$, reduced, once } = window.BTU;
 once("scene5", () => {
  const s5 = $("#s5");
  gsap.set(".po", { xPercent: -50, yPercent: -50 });
  const spins = reduced
   ? []
   : $$(".po").map((p, i) =>
      gsap.to(p, { rotation: i % 2 ? -360 : 360, duration: 18 + i * 8, repeat: -1, ease: "none", paused: true })
     );

  function setActive(active) {
   s5.classList.toggle("active", active);
   spins.forEach((t) => (active ? t.play() : t.pause()));
  }

  if ("IntersectionObserver" in window) {
   new IntersectionObserver((entries) => setActive(entries[0].isIntersecting), { threshold: 0.01 }).observe(s5);
  } else {
   setActive(true);
  }

  gsap
   .timeline({
    scrollTrigger: {
     trigger: "#s5",
     start: "top top",
     end: "+=320%",
     pin: true,
     scrub: 0.5
    }
   })
   .fromTo(".cr path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1 })
   .fromTo(".sh1", { x: "-60vw", opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: "power3.out" }, 0.9)
   .fromTo(".sh2", { y: "-80vh", opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, 1.1)
   .fromTo(".sh3", { x: "60vw", y: "60vh", opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 1, ease: "power3.out" }, 1.3)
   .fromTo(".po", { scale: 0 }, { scale: 1, stagger: 0.25, duration: 1.4, ease: "power2.out" }, 1.4)
   .fromTo(".glitch", { opacity: 0, scale: 2.4 }, { opacity: 1, scale: 1, duration: 1.1, ease: "expo.out" }, 2.1)
   .fromTo(".alt span", { opacity: 0, y: 30 }, { opacity: 0.85, y: 0, stagger: 0.15, duration: 0.6 }, 2.7)
   .to(".sh1", { x: -50, rotate: -3, duration: 2 }, 3.4)
   .to(".sh2", { y: 30, scale: 1.08, duration: 2 }, 3.4)
   .to(".sh3", { x: 60, y: 50, rotate: 4, duration: 2 }, 3.4)
   .to(".po", { scale: 1.25, duration: 2 }, 3.4)
   .to(".cr", { opacity: 0, duration: 0.5 }, 3.4);
 });
})();
