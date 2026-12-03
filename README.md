# Beyond the Universe

The idea behind this project was to celebrate Marvel in a way that feels more like experiencing a movie than visiting a normal website. I wanted to bring the excitement of the MCU to the screen through cinematic scrolling, animations, transitions, and references to iconic characters and moments, so visitors feel like they're actually part of the Marvel universe while exploring the story.

Everything is built from scratch with plain HTML, CSS, and vanilla JavaScript (using GSAP ScrollTrigger and Three.js), with no frameworks and no external images or audio files. It runs across seven pinned scroll chapters: a velocity-reactive starfield opening, a horizontal hero showcase with character art made entirely in CSS, an interactive 3D Infinity Stone selector with particle bursts, multiverse timeline fractures, a legacy timeline, and closing credits with a replay button. There's also a synthesized Web Audio soundtrack toggle in the header, plus a small Doctor Doom teaser at the very end linking to [The Doom Files](https://dooom-gamma.vercel.app/).

## Files

- `index.html` for the seven scenes and navigation
- `css/` for base styling, navigation chrome, and each scene
- `js/` for scroll/navigation logic, the starfield canvas, Web Audio synth, and scene animations

## Running it

Open `index.html` in any browser, or run a local server:

```bash
python -m http.server 8000
```

Unofficial fan project. Marvel and all related names and characters belong to their respective owners.
