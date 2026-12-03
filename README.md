# Beyond the Universe

The idea behind this project was to celebrate Marvel in a way that feels more like experiencing a movie than just visiting a website. I wanted to bring that MCU feeling to the screen with cinematic scrolling, animations, transitions and references to iconic characters and moments. Basically, I wanted people to feel like they're stepping into the Marvel universe while exploring the website.

## How I built it

I built everything from scratch using plain HTML, CSS and vanilla JavaScript, with GSAP ScrollTrigger and Three.js for the animations and 3D elements. No frameworks and no external image or audio files.

The experience is divided into seven scroll-based chapters. It starts with a starfield that reacts to scrolling speed, followed by a horizontal showcase of heroes with CSS-made character art. There's also an interactive 3D Infinity Stone selector with particle effects, multiverse timeline fractures, a legacy timeline and closing credits with a replay option.

I also added a Web Audio soundtrack that visitors can turn on or off from the header. And just when the experience seems to end, there's a small Doctor Doom teaser that leads to [The Doom Files](https://dooom-gamma.vercel.app/).

## Project structure

- `index.html` – Main structure containing all seven scenes and navigation.
- `css/` – Styling for the base layout, navigation and individual scenes.
- `js/` – Scroll logic, starfield canvas, audio synthesis and scene animations.

## Running locally

You can simply open `index.html` in your browser or start a local server:

```bash
python -m http.server 8000
```

## AI usage

AI tools were used to help visualize concepts and scene ideas during planning, as well as to write this README.

## Disclaimer

This is an unofficial, fan-based project created purely for creative exploration. It is not affiliated with, endorsed by, or connected to Marvel Studios, The Walt Disney Company, or any official movie or series production or producer. All related characters, names, and trademarks belong to their respective owners.
