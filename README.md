# Salt Bay (鹽灣快遞)

A 3D open-world driving game that runs in the browser. You are the new courier in Salt Bay, an island city: borrow any car, take any shortcut, and get the delivery there on time.

**[Play it now](https://ga1ou.github.io/gta/)** on a phone or a computer. Nothing to install.

The whole game is a single `index.html`, with no build step.

![Title screen](screenshots/title.jpg)

| Rain | Helicopter |
|---|---|
| ![Rain](screenshots/rain.jpg) | ![Helicopter](screenshots/helicopter.jpg) |

| Scooter | Ramp |
|---|---|
| ![Scooter](screenshots/scooter.jpg) | ![Ramp](screenshots/jump.jpg) |

## How to play

Open the [live demo](https://ga1ou.github.io/gta/) and press the start button (開始遊戲). To run your own copy, download `index.html` and open it in a browser. You need an internet connection, because the 3D engine and the font load from a CDN. The in-game text is in Traditional Chinese.

### Computer

| Key | Action |
|---|---|
| `W A S D` or arrow keys | Move, drive |
| `F` | Get in or out of a vehicle |
| `Space` | Handbrake drift, jump |
| `Shift` | Nitro, run |
| Mouse | Look around |
| `C` | Change camera |
| `N` | Change radio station |
| `H` | Horn |
| `R` | Put the car back on the road |
| `M` or `P` | Map, pause |

In a helicopter, `Space` climbs, `Shift` descends and `W A S D` flies.

### Phone

![Phone controls](screenshots/phone.jpg)

Touch controls appear automatically. Landscape works best.

| Button | Action |
|---|---|
| ◀ ▶ | Steer |
| 油門 / 煞車 | Gas / brake and reverse |
| 甩尾 | Handbrake drift |
| 氮氣 | Nitro |
| 上車 / 下車 | Get in / get out |
| 跑 / 跳 | Run / jump (on foot) |
| 視角 / 地圖 | Camera / map |

On foot, use the stick on the left to walk. Drag on the screen to look around.

## Features

- An island city of 81 blocks: downtown, shopping streets, houses, a harbour, parks and beaches
- 5 types of car plus scooters, and you can borrow any of them on the road
- 2 helicopters (teal dots on the map). Land on a rooftop and step out
- Rain and lightning, with wet roads that mirror the city lights and grip less
- Drifting refills your nitro, and there are 7 jump ramps on the beach
- 6 story missions, including a flight through the skyline, followed by randomly generated delivery jobs
- Traffic that obeys the lights, pedestrians that jump out of the way, and police that chase you
- A day and night cycle of about 13 minutes
- Progress is saved in your browser (localStorage)

## Tech

- [three.js](https://threejs.org/) r160, MIT licensed
- The city, cars, characters and textures are all generated in code, with no external models or images
- Bloom, colour grading and the road mirror are hand-written shaders
- Engine sounds, sirens, rain and radio music are synthesised live with Web Audio
- Effects and resolution drop automatically when the computer cannot keep up

## Known limitations

- Buildings cannot be entered, characters are simple shapes, and there is no voice acting
- Not yet fully tested across different graphics cards and phones

## About

Made with Claude. The city, characters, shop names and cars are original. This project is not affiliated with any existing game or its publisher.
