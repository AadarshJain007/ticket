(function () {
 const { $, onScene, once } = window.BTU;
 once("audio", () => {
  let ac;
  let flt;
  let on = false;

  $("#snd").onclick = () => {
   try {
    if (!ac) {
     ac = new (window.AudioContext || window.webkitAudioContext)();
     const g = ac.createGain();
     g.gain.value = 0;
     flt = ac.createBiquadFilter();
     flt.type = "lowpass";
     flt.frequency.value = 300;
     [55, 55.4, 82.5, 110.3].forEach((f, i) => {
      const o = ac.createOscillator();
      o.type = i < 2 ? "sawtooth" : "sine";
      o.frequency.value = f;
      const og = ac.createGain();
      og.gain.value = i < 2 ? 0.16 : 0.12;
      o.connect(og);
      og.connect(flt);
      o.start();
     });
     const l = ac.createOscillator();
     const lg = ac.createGain();
     l.frequency.value = 0.07;
     lg.gain.value = 140;
     l.connect(lg);
     lg.connect(flt.frequency);
     l.start();
     flt.connect(g);
     g.connect(ac.destination);
     ac.master = g;
    }
    on = !on;
    ac.resume();
    const g = ac.master.gain;
    g.cancelScheduledValues(ac.currentTime);
    g.linearRampToValueAtTime(on ? 0.35 : 0, ac.currentTime + 1.5);
    $("#snd").classList.toggle("on", on);
    $("#snd").setAttribute("aria-pressed", String(on));
    $("#sl").textContent = on ? "SOUND ON" : "SOUND OFF";
   } catch (e) {}
  };

  onScene((idx) => {
   if (flt) flt.frequency.setTargetAtTime(280 + idx * 110, ac.currentTime, 1.2);
  });
 });
})();
