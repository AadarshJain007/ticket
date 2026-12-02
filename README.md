# Beyond the Universe

An interactive, scroll-driven tribute to the Marvel Cinematic Universe, built with plain HTML, CSS, vanilla JavaScript, GSAP (ScrollTrigger), and Three.js. No frameworks, bundlers, or build tools.

## Scenes

1. **01 — The Opening:** Title reveal, ambient starfield, and scroll cue.
2. **02 — The Universe:** Cosmic transition into the narrative.
3. **03 — The Heroes:** Horizontal pinned showcase with CSS-crafted character artwork.
4. **04 — Infinity Saga:** Interactive Three.js 3D gemstone and Infinity Stone selector.
5. **05 — The Multiverse:** Branching timelines and dimensional rift visuals.
6. **06 — The Legacy:** Vertical milestone timeline.
7. **07 — The Final Moment:** Closing credits, replay control, and a post-credits teaser for [The Doom Files](https://dooom-gamma.vercel.app/).

## Structure

- `index.html` — Markup for all seven scenes and fixed navigation chrome.
- `css/` — Base styles, fixed header/dots/progress bar (`chrome.css`), and per-scene stylesheets (`scene1.css`–`scene7.css`).
- `js/` — Core scroll/navigation state (`core.js`), starfield canvas (`stars.js`), Web Audio synth toggle (`audio.js`), and per-scene scripts (`scene1.js`–`scene7.js`).

## Running Locally

Open `index.html` directly in a browser, or serve the folder with any static server:

```bash
python -m http.server 8000
```

## Disclaimer

Unofficial fan project. Marvel and all related names and characters belong to their respective owners.
