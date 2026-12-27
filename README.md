# Wishes of Yi Peng

A 3D browser game about carrying wishes into the night sky.

**Play:** https://raeeda246.github.io/Wishes-Of-Yi-Peng/

## Overview and objectives
Release a paper lantern in time with the music, then fly it and gather as many wishes as you can before the flame dies. The aim is a calm, emotional game that still asks for skill.

## Festival theme and concept
Yi Peng is a lantern festival of northern Thailand, held around the full moon of the second month of the Lanna calendar, alongside Loy Krathong. People release paper sky lanterns (khom loi) to make merit and let go of misfortune. Here each wish you collect makes your lantern shine brighter.

## Screenshots
| Title | Release |
|---|---|
| ![Title](docs/screenshots/1-title.png) | ![Release](docs/screenshots/2-release.png) |
| **Flight** | **Ending** |
| ![Flight](docs/screenshots/3-flight.png) | ![Ending](docs/screenshots/4-ending.png) |

## Features and mechanics
- **Release on the swell:** fill the lantern, then let go as the music peaks for a steady start and 20 points.
- **One continuous camera:** it leaves your eyes, flies into the lantern and looks down at the crowd.
- **Flame as fuel:** it burns down; rising, rain and collisions drain it, and rare embers restore it.
- **Risk and reward:** common wishes (10) follow a gentle path; golden wishes (30) sit in wind and lantern clusters.
- **Your own wish:** type one and it circles your lantern at the end.
- Fireworks, moonlit sky, temple spires, a crowd releasing lanterns and a saved best score.

## Controls
| Action | Touch or mouse | Keyboard |
|---|---|---|
| Fill and release | Hold, then let go | Space |
| Rise | Hold | Space, W or Up |
| Steer | Slide sideways (mouse: or just move it) | A/D or Left/Right |
| Dive | Slide down | S or Down |
| Drift down | Let go | Let go |

## Technology stack
JavaScript, HTML5 and CSS; Three.js r128 (WebGL, instancing, bloom on desktop); Web Audio API for synthesised music; localStorage for the best score. No build step.

## Architecture
A small state machine (`title, hold, float, transition, flight, end`) runs one update function per frame. Scripts share the global scope and load in the order listed in `index.html`.

```
index.html          page and overlay UI
css/style.css       styling
js/config.js        tuning values, wish lines, helpers
js/renderer.js      renderer, camera, bloom
js/assets.js        procedural textures and lantern models
js/environment.js   sky, moon, spires, distant lanterns
js/fireworks.js     pooled particle bursts
js/crowd.js         instanced crowd and their lanterns
js/audio.js         music and swell timing
js/world.js         wishes, wind, rain, embers, obstacles
js/state.js         run state and reset
js/input.js         keyboard, mouse and touch
js/phases.js        logic for each game phase
js/main.js          game loop
vendor/three/       Three.js and its licence
```

**Performance:** instanced crowd, point-cloud distant lanterns, capped pixel ratio, no bloom on phones.

## Installation and running
1. `git clone https://github.com/raeeda246/Wishes-Of-Yi-Peng`
2. Open `index.html` in a modern browser, or run `python -m http.server` in the folder and visit `http://localhost:8000`.

No dependencies to install.

## Credits and references
- [Three.js](https://threejs.org) r128, MIT licence (see `vendor/three/LICENSE`).
- Textures, models and music are generated in code; no external art or audio files.
- Built with help from Claude (Anthropic), an AI tool.

## License
MIT, see `LICENSE`.
