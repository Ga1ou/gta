# Salt Bay (鹽灣快遞)

A 3D open-world driving game that runs in the browser. You are the new courier in Salt Bay, an island city: borrow any car, take any shortcut, get the delivery there on time, and deal with anyone who stands in the way. When work is done, race five rivals on the circuit across the bay.

**[Play it now](https://ga1ou.github.io/gta/)** on a phone or a computer. Nothing to install.

![Race start](screenshots/race-start.jpg)

| Corner | Bridge |
|---|---|
| ![Racing through a corner](screenshots/race-corner.jpg) | ![Bridge at 209 km/h](screenshots/race-bridge.jpg) |

| Crash damage | Dockside fight |
|---|---|
| ![Crash damage](screenshots/race-damage.jpg) | ![Dockside fight](screenshots/fight.jpg) |

| City | Rain |
|---|---|
| ![City street](screenshots/street.jpg) | ![Rain at night](screenshots/rain.jpg) |

| Helicopter | Title screen |
|---|---|
| ![Helicopter](screenshots/helicopter.jpg) | ![Title screen](screenshots/title.jpg) |

## How to play

Open the [live demo](https://ga1ou.github.io/gta/) and pick one of three ways in:

| Button | What it does |
|---|---|
| 開始遊戲 | Start the story |
| 直接賽車 | Go straight to a race |
| 直接打架 | Go straight to a dockside fight, wave after wave |

To run your own copy, download the repository and serve the folder with any web server, for example `python -m http.server`. Opening the file directly does not work, because browsers block it from loading the models. You need an internet connection, because the 3D engine and the font load from a CDN. The in-game text is in Traditional Chinese.

### Computer

| Key | Action |
|---|---|
| `W A S D` or arrow keys | Move, drive |
| `F` | Get in or out of a vehicle |
| `Space` | Handbrake drift, jump |
| `Shift` | Nitro, run |
| Mouse | Look around |
| Left click or `J` | Punch, slash, shoot |
| Right click or `E` | Aim, or block with fists or a knife |
| `1` to `5` or `Q` | Fists, knife, pistol, SMG, shotgun |
| `T` | Reload |
| `C` | Change camera |
| `B` | Look behind while driving |
| `N` | Change radio station |
| `H` | Horn |
| `R` | Put the car back on the road |
| `M` or `P` | Map, pause, leave a race |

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

**Racing**

- A 2.45 km seaside circuit with a tunnel, a cable-stayed bridge, kerbs, gravel traps, tyre walls and a full grandstand
- Five rivals who drive with the same physics as you, take their own lines, overtake and make mistakes
- Three difficulty levels, 1 to 3 laps, and two race cars to choose from
- Slipstreaming, a launch boost for good timing at the start lights, and nitro that refills when you drift
- Tyres that grip and slide, a car body that leans and dives, and a gearbox you can hear. Stability control keeps the car catchable on a keyboard, and the handbrake still breaks it loose
- Motion blur, camera shake, tyre smoke, sparks, spray in the rain and skid marks that stay
- Bodywork that dents where it was hit

**Fighting**

- Fists, a knife, a pistol, an SMG and a shotgun, with combos, and blocking on both sides
- People react to where they are hit, fall with physical ragdolls and get back up if they can
- Blood on clothes, walls and the ground. It can be switched off
- Gangs that fight back, and police who get out of their cars. Health recovers when you stay out of trouble

**City**

- 81 blocks: downtown, shopping streets, houses, a container harbour, parks and beaches
- Five types of road car, two race cars, police cars and scooters, and you can borrow any of them on the road
- 2 helicopters (teal dots on the map). Land on a rooftop and step out
- Rain and lightning, with wet roads that mirror the city lights and grip less
- 8 story missions, from noodle deliveries to a flight through the skyline and a race final, followed by randomly generated jobs
- Traffic that obeys the lights, pedestrians that jump out of the way, and police that chase you
- A day and night cycle of about 13 minutes, and 7 jump ramps on the beach
- Progress and your best lap are saved in your browser (localStorage)

## Content note

Violence with guns, knives and explosions, and blood. Not suitable for young children. To turn the blood off, open the pause menu and press 血：開 so that it reads 血：關. All people and places are fictional.

## Tech

- [three.js](https://threejs.org/) r160, MIT licensed. No build step: `index.html`, the `js` folder and the `assets` folder are the whole game
- The city, the circuit, the helicopters, the scooters and all effects are generated in code
- Two-axle tyre model with a friction circle, weight transfer, traction control and aerodynamic grip
- The racing line is computed from the shape of the track, together with how fast every metre can be taken
- People blend motion-captured clips on the CPU and are skinned on the GPU, with one draw call per model and detail level. Falls are simulated with Verlet integration
- Wounds are stored on the body itself, so they move with the skin and clothes
- Hand-written shaders for per-object motion blur, bloom, ambient occlusion, colour grading, the road mirror and the 3D rooms behind every window
- Engine notes are synthesised from the firing order of 4, 8 and 12 cylinder engines. Guns, tyres, crowds, rain and radio music are made live with Web Audio too
- About 4.5 MB to start. On a computer, another 5 MB of sharper people loads during play
- Effects and resolution drop automatically when the graphics card cannot keep up

## Known limitations

- Buildings cannot be entered, and there is no voice acting
- Not yet fully tested across different graphics cards and phones

## About

Made with Claude. The city, story, team and shop names are original. The people, the car bodies, the tree branches and the photo materials come from free libraries, listed with their authors and licences in [assets/CREDITS.md](assets/CREDITS.md). This project is not affiliated with any existing game or its publisher.
