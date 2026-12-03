# Beyond the Universe

A scroll-driven MCU fan site built from scratch with plain HTML, CSS, and vanilla JavaScript (using GSAP ScrollTrigger and Three.js). No React, no build tools, and no external images or audio files.

Everything runs across seven pinned scroll chapters: an opening starfield that reacts to how fast you scroll, a horizontal hero showcase with artwork drawn purely in CSS, a Three.js Infinity Stone section where you can switch between all six stones, multiverse timeline fractures, a legacy timeline, and closing credits with a replay button. There's also an optional Web Audio synth soundtrack toggle in the header, and a post-credits teaser at the very end linking to [The Doom Files](https://dooom-gamma.vercel.app/).

## Files

The project is split into `index.html`, per-scene stylesheets under `css/`, and per-scene scripts under `js/` (alongside `core.js` for navigation/scroll state, `stars.js` for the canvas background, and `audio.js` for the synth).

## Running it

Just open `index.html` in a browser, or run a quick local server if you prefer:

```bash
python -m http.server 8000
```

Unofficial fan project. Marvel and all related names and characters belong to their respective owners.
