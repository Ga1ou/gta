# Salt Bay (鹽灣快遞)

A 3D open-world driving game that runs in the browser. You are the new courier in Salt Bay, an island city: borrow any car, take any shortcut, and get the delivery there on time.

The whole game is a single `index.html`. Nothing to install, nothing to build.

![Title screen](screenshots/title.jpg)

| Street | Night | Ramp |
|---|---|---|
| ![Street](screenshots/street.jpg) | ![Night](screenshots/night.jpg) | ![Ramp](screenshots/jump.jpg) |

## How to play

Download `index.html`, open it in a browser, and press the start button (開始遊戲). You need an internet connection, because the 3D engine and the font load from a CDN. The in-game text is in Traditional Chinese.

| Key | Action |
|---|---|
| `W A S D` or arrow keys | Move, drive |
| `F` | Get in or out of a car |
| `Space` | Handbrake drift, jump |
| `Shift` | Nitro, run |
| Mouse | Look around |
| `C` | Change camera |
| `N` | Change radio station |
| `H` | Horn |
| `R` | Put the car back on the road |
| `M` or `P` | Map, pause |

Touch controls appear on phones and tablets. Landscape works best.

## Features

- An island city of 81 blocks: downtown, shopping streets, houses, a harbour, parks and beaches
- 5 types of car, and you can borrow any car on the road
- Drifting refills your nitro, and there are 7 jump ramps on the beach
- 5 story missions, followed by randomly generated delivery jobs
- Traffic that obeys the lights, pedestrians that jump out of the way, and police that chase you
- A day and night cycle of about 13 minutes
- Progress is saved in your browser (localStorage)

## Tech

- [three.js](https://threejs.org/) r160, MIT licensed
- The city, cars, characters and textures are all generated in code, with no external models or images
- Engine sounds, sirens and radio music are synthesised live with Web Audio
- Resolution drops automatically when the computer cannot keep up

## Known limitations

- Buildings cannot be entered, characters are simple shapes, and there is no voice acting
- Not yet fully tested across different graphics cards and phones

## About

Made with Claude. The city, characters, shop names and cars are original. This project is not affiliated with any existing game or its publisher.
