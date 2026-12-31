# Salt Bay (鹽灣快遞)

A 3D open-world driving game that runs in the browser. You are the new courier in Salt Bay, an island city: borrow any car, take any shortcut, get the delivery there on time, and deal with anyone who stands in the way.

**[Play it now](https://ga1ou.github.io/gta/)** on a phone or a computer. Nothing to install.

No build step: the game is `index.html` plus the `assets` folder.

![Title screen](screenshots/title.jpg)

| Rain | Helicopter |
|---|---|
| ![Rain](screenshots/rain.jpg) | ![Helicopter](screenshots/helicopter.jpg) |

| Combat | Street |
|---|---|
| ![Combat](screenshots/combat.jpg) | ![Street](screenshots/street.jpg) |

## How to play

Open the [live demo](https://ga1ou.github.io/gta/) and press the start button (開始遊戲). To run your own copy, download the repository and serve the folder with any web server, for example `python -m http.server`. Opening the file directly does not work, because browsers block it from loading the models. You need an internet connection, because the 3D engine and the font load from a CDN. The in-game text is in Traditional Chinese.

### Computer

| Key | Action |
|---|---|
| `W A S D` or arrow keys | Move, drive |
| `F` | Get in or out of a vehicle |
| `Space` | Handbrake drift, jump |
| `Shift` | Nitro, run |
| Mouse | Look around |
| Left click or `J` | Punch, slash, shoot |
| Right click or `E` | Aim |
| `1` to `4` or `Q` | Fists, knife, pistol, SMG |
| `T` | Reload |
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
| 攻擊 / 射擊 | Attack on foot / shoot from a car (auto-aim, drag to look) |
| 瞄準 / 換武器 | Aim on or off / switch weapon |
| 跑 / 跳 | Run / jump (on foot) |
| 視角 / 地圖 / 電台 / 翻正 | Camera / map / radio / put the car back on the road |
| 喇叭 | Horn |

On foot, use the stick on the left to walk. Drag on the screen to look around.

## Features

- Realistic people with motion-captured walking and running, a detailed car model, and walls made from photographs of real brick and concrete
- An island city of 81 blocks: downtown, shopping streets, houses, a harbour, parks and beaches
- 5 types of car plus scooters, and you can borrow any of them on the road
- 2 helicopters (teal dots on the map). Land on a rooftop and step out
- Rain and lightning, with wet roads that mirror the city lights and grip less
- Drifting refills your nitro, and there are 7 jump ramps on the beach
- Combat with fists, a knife, a pistol and an SMG. Vehicles take damage, burn and explode
- Gangs that fight back, and police who get out of their cars. Health recovers when you stay out of trouble
- 7 story missions, including a flight through the skyline and a dockside shoot-out, followed by randomly generated delivery jobs
- Traffic that obeys the lights, pedestrians that jump out of the way, and police that chase you
- A day and night cycle of about 13 minutes
- Progress is saved in your browser (localStorage)

## Content note

Cartoon action violence with guns and explosions. No blood or gore: people are knocked out, and pedestrians get back up.

## Tech

- [three.js](https://threejs.org/) r160, MIT licensed
- The city layout, buildings, trees, scooters, helicopters and effects are generated in code
- People are skinned on the GPU, with one draw call per model and detail level
- Hand-written shaders for bloom, ambient occlusion, colour grading, the road mirror and the 3D rooms behind every window
- Car paint reflects the street around you in real time
- Engine sounds, sirens, rain and radio music are synthesised live with Web Audio
- Effects and resolution drop automatically when the computer cannot keep up

## Known limitations

- Buildings cannot be entered, and there is no voice acting
- Not yet fully tested across different graphics cards and phones

## About

Made with Claude. The city, story and shop names are original. The people, the car body and the photo materials come from free libraries, listed with their authors and licences in [assets/CREDITS.md](assets/CREDITS.md). This project is not affiliated with any existing game or its publisher.
