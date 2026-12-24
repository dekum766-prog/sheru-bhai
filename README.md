# Sheru Bhai: Turban Turban — Ghop Ghop City

An open-world comedy parody browser game (Three.js + Vite + TypeScript) playable on PC and phone. You are **Sheru Bhai** — a bulky white lion in a white suit with aviators and a gold chain — roaming a 13-district city of chaos, parodying every "big boss" you know.

**Play now:** https://dekum766-prog.github.io/sheru-bhai/

![Menu](docs/screenshot-menu.jpg)
![Gameplay](docs/screenshot-game.jpg)

## Features

- **Open world** — 13 districts (Chai Chowk, Duck City, TuskX Rocket Nagar, Mota Mahal, Suckercuck Colony, Sarkar Chowk, Ghotam Port, Cricket Stadium and more), ring road, sea port with cranes and ships.
- **Infinite outskirts** — the authored city sits at the centre of an endless seeded countryside: ring-road grid, fields, villages, groves, rocky badlands, godowns, bustees, maidans and the Ghotam Coast beach, streamed in chunks with colliders, mixed ambient highway traffic, region names and map/minimap support.
- **Story missions** — 12 main missions across 3 acts (Chai Chowk → Duck City, TuskX, Ghotam Port, Sarkar Chowk, Mota Mahal, Suckercuck, Vantara Zoo, Stadium, Big Boss finale) with dialogue, chases, timed deliveries, races and goon fights, then free roam with street goons and pedestrians dropping Ĝ$.
- **Side missions** — 12 authored side missions (☕ Chai Express, 🛺 Kaali-Peeli, 🚀 Robo-Taxi, 🦆 Duck Audit, ⚓ Port Heist, 🦁 Zoo Escape, 📻 Ring Road Rush, 🧠 Nividiya Drop, 👍 Cable Gully, 🏛️ Sarkar Rally, 🏖️ Beach Courier, 🏏 Sixer Sprint) unlocked one after another.
- **Ghop Gigs (endless auto-generated missions)** — press **G** (or the 📋 GIGS chip) to open the gig board: a seeded generator builds a fresh gig from 5 templates (Express Delivery, Bounty, Street Race, Photo Freelance, Multi-Drop), scaling reward and timers with your gig level. Finish or 🔀 reroll for a new one — forever.
- **Guns** — 4 slots: Turban Slap, Ghop Gun, Ghop Ghop Blaster, Bara Bhai. GTA-style over-the-shoulder aim with auto lock-on, crosshair, hitmarkers, tracers and recoil.
- **Vehicles** — 23 drivable vehicles: bike, scooter, cycle, auto, golf cart, tractor, buggy, hatchback, taxi, SUV, muscle, sports, supercar, lowrider (hops), pickup, van, bus, truck, monster truck, police, ambulance, limo and a flyable heli (Space = up, Shift/C = down).
- **Mixed street traffic + sound** — autos, kaali-peelis, hatchbacks, buses, lorries, bikes, cops and more cruise the city roads and outskirts highways with visible, procedurally dressed drivers in every open ride (auto, bike, scooter, tractor), each with its own soft, warm engine voice spatialized by distance and direction. Every drivable ride has a distinct engine (mellow single-cylinder bike, putt-putt auto, diesel bus, V8 muscle, screaming supercar, chopper rotor…), a breeze that only wakes up at speed (silent at rest), and footsteps that change on concrete, grass, dirt, sand and gravel.
- **Ghop Auto Taxi** — steal the auto and ride it, or use the in-auto taxi to fast-travel to any district for Ĝ$ (fare depends on distance).
- **Full map** (M), minimap, district tags, day-night warm city lighting, synthesized SFX, save/continue via localStorage.
- **Celebration** — every passed mission plays the bundled "Turban Turban" meme clip.
- **Desktop + touch** — keyboard/mouse with pointer-lock aim on PC; virtual joystick, drag-look and on-screen buttons on phone.

## Controls

| Action | PC | Phone |
| --- | --- | --- |
| Move | WASD / Arrows | Left joystick |
| Camera | Mouse (click the view or go fullscreen to capture the cursor) | Drag the view |
| Sprint | Shift | Push joystick fully |
| Jump | Space | JUMP |
| Fire / Aim | LMB / RMB (hold) | FIRE (hold = aim + lock-on) |
| Turban Slap | F | FIRE with slot 1 |
| Weapons | 1–4, Q swap, R reload | Weapon chips / SWAP |
| Interact / Vehicle | E | ACT |
| Full map | M | MAP chip |
| Ghop Gigs (side + generated missions) | G | 📋 GIGS chip |
| Auto Taxi | T (inside the auto) | AUTO TAXI button |
| Heli climb / descend | Space / Shift or C | UP / DOWN |

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Tech

Three.js, Vite, TypeScript. Everything is procedural: city geometry, characters, vehicles, textures, audio and the full map are generated in code — no external models or map services. The only bundled media are portraits, the poster and the celebration clip.

## Deploy

The live site at <https://dekum766-prog.github.io/sheru-bhai/> is served by GitHub Pages from the `gh-pages` branch. To publish a new build:

```bash
npm run build
# copy the contents of dist/ (plus an empty .nojekyll) to the gh-pages branch and push it
```

`vite.config.ts` uses `base: './'`, so the build works from any sub-path.
