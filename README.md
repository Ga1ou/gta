# Salt Bay (鹽灣快遞)

A 3D open-world game that runs in the browser. You are the new courier in Salt Bay, an island city: borrow any car, boat or helicopter, take any shortcut, get the delivery there on time, and deal with anyone who stands in the way. When work is done, race five rivals on the circuit across the bay.

**[Play it now](https://ga1ou.github.io/gta/)** on a phone or a computer. Nothing to install.

![Twelve seconds of Salt Bay: the skyline, a walk past the shops, the courier, a drive, a race and the beach road in the rain](screenshots/demo.webp)

All pictures on this page were taken in the game.

| The pier at sunset | A street fight draws a crowd |
|---|---|
| ![The pier at sunset](screenshots/pier.jpg) | ![A street fight draws a crowd](screenshots/brawl.jpg) |

| At anchor in the bay | The beach bar in the evening |
|---|---|
| ![At anchor in the bay](screenshots/yacht.jpg) | ![The beach bar in the evening](screenshots/beach-bar.jpg) |

| Shop windows in the evening | The same kind of street at night |
|---|---|
| ![Shop windows in the evening](screenshots/windows.jpg) | ![Shops at night](screenshots/shops-night.jpg) |

| The courier | A street corner at noon |
|---|---|
| ![The courier](screenshots/portrait.jpg) | ![A street corner at noon](screenshots/corner.jpg) |

| Film camera: beside the car | Film camera: at the wheel |
|---|---|
| ![Film camera beside the car](screenshots/film-side.jpg) | ![Film camera at the wheel](screenshots/film-wheel.jpg) |

![Neon hotels and a wet road at night](screenshots/night.jpg)

| Night drive along the beach | Boxed in by the police |
|---|---|
| ![Night drive along the beach](screenshots/night-drive.jpg) | ![Boxed in by the police](screenshots/police.jpg) |

| First steps on the job | Everyday traffic |
|---|---|
| ![First steps on the job](screenshots/street.jpg) | ![Everyday traffic](screenshots/traffic.jpg) |

| Rain in the daytime | A rainy night |
|---|---|
| ![Rain in the daytime](screenshots/rain-day.jpg) | ![A rainy night](screenshots/rain.jpg) |

| The promenade at night | Police chase at night |
|---|---|
| ![The promenade at night](screenshots/promenade.jpg) | ![Police chase at night](screenshots/chase.jpg) |

| Downtown at night | Behind the wheel in the rain |
|---|---|
| ![Downtown at night](screenshots/night-walk.jpg) | ![Behind the wheel in the rain](screenshots/cockpit.jpg) |

| The beach | Speedboat at sunset |
|---|---|
| ![The beach](screenshots/beach.jpg) | ![Speedboat at sunset](screenshots/boat.jpg) |

| The city at night | From the helicopter |
|---|---|
| ![The city at night](screenshots/city-night.jpg) | ![From the helicopter](screenshots/helicopter.jpg) |

| Dockside fight | Hand grenade |
|---|---|
| ![Dockside fight](screenshots/fight.jpg) | ![Hand grenade](screenshots/grenade.jpg) |

| First person | Robbing a store |
|---|---|
| ![First person](screenshots/first-person.jpg) | ![Robbing a store](screenshots/robbery.jpg) |

| Inside the noodle shop | The hardware shop, with more behind the counter |
|---|---|
| ![Inside the noodle shop](screenshots/noodles.jpg) | ![The hardware shop, with more behind the counter](screenshots/hardware.jpg) |

| People in the street | The clothes shop |
|---|---|
| ![People in the street](screenshots/people.jpg) | ![The clothes shop](screenshots/clothes.jpg) |

| Race start | Racing through a corner |
|---|---|
| ![Race start](screenshots/race-start.jpg) | ![Racing through a corner](screenshots/race-corner.jpg) |

| In the tunnel at 188 km/h | Crash damage |
|---|---|
| ![In the tunnel at 188 km/h](screenshots/race-tunnel.jpg) | ![Crash damage](screenshots/race-damage.jpg) |

| The opening scene | Title screen |
|---|---|
| ![The opening scene](screenshots/scene.jpg) | ![Title screen](screenshots/title.jpg) |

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
| `W A S D` or arrow keys | Move, drive, swim |
| `F` | Get in or out of a car, boat or helicopter, and in or out of a shop. At speed you jump out |
| `Space` in a car | Handbrake drift |
| `Space` on foot | Jump. In a fist fight: step aside. While aiming a gun: roll. In the water: climb onto the pier |
| `Shift` | Nitro, run, swim faster |
| Mouse | Look around |
| Left click or `J` | Punch, slash, swing, shoot |
| Right click or `E` | Aim, or block with fists, a knife or the bat. A block at the last moment parries |
| `1` to `0`, `Q` or the mouse wheel | Fists, knife, pistol, rifle, shotgun, bat, sniper rifle, hand grenades, petrol bombs, rocket launcher |
| `G` | Throw a hand grenade, whatever you are holding. Hold right click with grenades or petrol bombs in hand to see where one will land: it goes where you look |
| Hold `Tab` | Weapon wheel, with time slowed down |
| `T` | Reload |
| `C` | Change camera. In a car: close, far, driver's seat, bonnet, film camera. On foot: behind you or through your own eyes |
| `V` | Film camera while driving: long lenses at the roadside, shots at the wheel, beside the car and from the air, cut together as you go. Press it again to leave |
| `L` | Photo mode, also in the pause menu. The world stands still and you fly the camera: time of day, weather, lens, depth of field, filters and ten poses. `Enter` saves the picture |
| `B` | Look behind while driving |
| `N` | Change radio station |
| `H` | Horn |
| `R` | Put the car back on the road |
| `M` or `P` | Map, pause, leave a race, switch blood and voices on or off, choose how many police there are, fix the picture quality |
| `Space`, `Enter` or a click during a scene | Skip it |

In a helicopter, `Space` climbs, `Shift` descends and `W A S D` flies. In a boat, `W` and `S` are the throttle and `A` and `D` steer.

### Phone

![Phone controls](screenshots/phone.jpg)

Touch controls appear automatically. Landscape works best.

| Button | Action |
|---|---|
| ◀ ▶ | Steer |
| 油門 / 煞車 | Gas / brake and reverse |
| 甩尾 | Handbrake drift |
| 氮氣 | Nitro |
| 上車 / 下車 | Get in / get out, boats and helicopters too. At a shop door it reads 進店 (enter), inside 離開 (leave) |
| 攻擊 / 射擊 | Attack on foot / shoot from a car (auto-aim, drag to look) |
| 瞄準 / 換武器 | Aim on or off / switch weapon |
| 跑 / 跳 | Run / jump (on foot), climb onto the pier |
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
- A replay after the race, cut like a television broadcast: long lenses at the barriers, a camera at the wheel, one in the air. With slow motion, and for every car in the field
- A driver's seat view in every car: hands that turn the wheel, dials that move, a map on the screen, mirrors that show what is behind you, and wipers that clear the rain
- Motion blur, camera shake, tyre smoke, sparks, spray in the rain and skid marks that stay
- Cars that crumple where they were hit. Doors, bonnets and bumpers hang loose and fly off, glass shatters, wheels bend, and a badly damaged engine smokes and burns

**Fighting**

- Fists, a knife, a nail bat, a pistol, a rifle, a pump shotgun, a sniper rifle, hand grenades, petrol bombs and a rocket launcher, with combos, blocking, parries, side steps and combat rolls
- A petrol bomb leaves a burning puddle. Fire clings to people, walls and cars. Whoever is alight runs without knowing where to, beats at the flames, sets others on fire, then sinks to the knees and lies there, charred and smoking. If it is you: roll, or jump into the water
- The launcher lies on your shoulder and blows dust out of its back. One rocket is enough for a car or the police helicopter, and the next one is pushed in from the front
- Guns are held properly with both hands, by you and by everybody else. Slides, bolts and pumps move, and magazines come out when you reload
- First person on foot: aim along the sights, feel the kick, look down at your own feet. The sniper rifle has a scope you zoom with the mouse wheel
- Finishing blows on somebody who is dazed, and stamping on somebody who is down
- People react to where they are hit: they stumble, double over, press a hand on the wound, sway after a blow to the head, crash into the wall behind them, leave a trail of blood. They fall as physical ragdolls or sink to their knees, reach for the ground to break the fall, and sit up or push themselves up again if they can. Others limp, crawl or put their hands up
- Not everybody runs away. Some passers-by hit back, and a fist fight draws people who watch from a safe distance or hold up a phone
- Enemies bring knives, bats and guns. What they drop, you can pick up
- Bodies dent cars and break windows, and parked cars sound their alarm
- Blood on clothes, walls and the ground. It can be switched off

**City**

- 81 blocks: downtown, shopping streets, houses, a container harbour, parks and beaches
- Streets you can look at up close: brick and plaster houses with porches, chimneys, tiled roofs and gardens, shop fronts with awnings, roller shutters, fire escapes and air conditioners, utility poles with wires, and vending machines that light up at night
- Shop windows full of what the shop sells: bookshelves, records, flowers, fruit, cakes, shoes, glasses, washing machines, and dummies in tweed. 24 different displays with real depth behind the glass, and doors with handles, opening hours and a sign that says 營業中 (open)
- Pavements from photographed stone, different in every block, with kerbstones, yellow tactile tiles at the crossings, gutters, drains, dirt and chewing gum. In the rain they turn dark and shine
- Sunbeams in the haze between houses and trees, worked out from the shadow maps
- Shadows that are sharp at your feet and grow softer the further away the thing is that casts them. The ground gets darker under cars, around shoes and next to everything that stands on it, in the sun and in the shade
- Sunlight that bounces: bright walls and bright ground light up the shaded side of the street
- Towers with glass balconies, rounded corners, fins, pillars and plant on the roofs
- A beach road with pastel hotels, neon that comes on at dusk, cafe terraces under the arcades, and the sun going down over the sea
- Four beaches with waves that roll in, break and run up the sand: umbrellas, loungers, towels, lifeguard huts, straw bars, volleyball nets, catamarans, a boardwalk, a lighthouse and a big wheel that lights up at night. Most of it can be knocked over. On a computer the busy stretches are full of people in swimwear: lying and sitting on towels, talking in groups, strolling, swimming, playing volleyball
- Feather palms and tall fan palms with a skirt of dead leaves. Their leaves were modelled blade by blade
- Grass made of single blades on lawns, in parks and along the race track. It moves in the wind and bends under feet and wheels
- More than 1,200 parked cars and about 80 vehicles in traffic: saloons, estates, hatchbacks, people carriers, off-roaders, pickups, taxis, supercars, box trucks, scooters and city buses with passengers on board. They have number plates, interiors and drivers, they indicate before they turn, and every one of them can be yours
- 18 kinds of people in the streets and on the beach, each person with their own clothes, hair colour and height. They blink, look at you, talk, smile, and look angry or frightened when they have reason to. Skin lets light through, hair shines along its strands, and cloth shows its threads close up
- People chat in groups, sit on benches and at cafe tables, listen to buskers, dance at the beach, work out, fish from the pier and put up umbrellas when it rains. Run into them and they tell you what they think, out loud
- Ten shops you can walk into, marked on the map: noodles that heal you, ammunition and a bulletproof vest, five outfits to try on in front of a mirror, coffee and scratch cards. They are furnished with photo-scanned tables, stools, lamps and tools, and lit like real rooms, with soft shadows and light that comes back from the walls. What you see through the glass is the real shop
- Point a gun at the person behind the counter and they empty the till. Then the alarm goes off, and the longer you stay, the more police wait outside
- Scooters lean into bends, and their riders put a foot on the ground when they stop
- Pigeons that peck on the squares and take off when you, a car or a shot comes too near, leaves and newspapers that tumble in the wind of passing cars, and steam from the drains at night
- People wait at the lights, press on over the zebra stripes when it is their turn, and drivers stop for them. About 300 are around near you, each with a walk of their own: nine gaits, from a stroll to a hurry. They text, make calls, film, stretch and look around
- Traffic that obeys the lights, and a street full of things you can knock over: benches, post boxes, parking meters, menu boards, cafe tables with cups on them, garden fences, potted plants, rubbish bins, vending machines, bus shelters with people waiting, and hydrants that burst
- Volumetric clouds that drift with the wind, turn orange in the evening, are mirrored in the sea and throw moving shadows on the city. Across the bay stand real mountains: grown in a small simulation of uplift, rivers and landslides, with woods, rock faces, cloud shadows, winding roads, villages that light up at night, an observatory and the name of the city in big white letters
- Rain and lightning, with wet roads that mirror the city lights and grip less
- A day and night cycle of about 27 minutes, with warm light and cool shade when the sun is low, and 7 jump ramps on the beach
- A title screen filmed live in the city: six places at six times of day
- A film camera for driving and a photo mode that saves pictures of up to 3840 pixels width. Put the controls down for a while and the camera looks at you from here and there, like in a film

**On the water and in the air**

- Wade in and swim, climb onto the pier in the west, or take a speedboat or a jet ski from there
- Drive a car into the sea and it goes down, while you swim back
- 2 helicopters (teal dots on the map, like the boats). Land on a rooftop and step out

**Sound**

- Recorded sound everywhere: 260 recordings of engines, tyres, guns, impacts, glass, sirens, waves, birds, crowds and rain
- Nine different engines, recorded from real cars, trucks, motorcycles and boats at several speeds. The race cars do not all have the same one
- Steps that change with the ground, echoes between tall buildings and in the tunnel, and muffled sound behind walls or inside a car
- Three radio stations with music by independent artists and a host who talks between the songs
- Passers-by, drivers and officers who say something when you bump into them, block them or frighten them, and a police radio that follows the chase

**Police**

- Nobody comes unless somebody saw it. An officer nearby reacts at once. A passer-by needs a few seconds on the phone, and if you stop the call, nobody comes
- Five wanted levels. Officers get out of their cars, later there are road blocks, and at the top a helicopter with a searchlight and a marksman hunts you
- Get out of sight and they search the place where they last saw you, then they give up
- Choose how many there are in the pause menu: 警察：關 (none), 少 (few, the default) or 正常 (normal)

**Story**

- Short films between the jobs, with close-ups, subtitles and spoken lines. Every character has a voice of their own, and the lips follow it
- 10 missions, from noodle deliveries to a flight through the skyline, a race final, a delivery by boat and an island-wide chase, followed by randomly generated jobs
- A garage that repairs and repaints your car
- Progress and your best lap are saved in your browser (localStorage)

## Content note

Violence with guns, knives, a bat, fire and explosions, and blood. Not suitable for young children. To turn the blood off, open the pause menu and press 血：開 so that it reads 血：關. All people and places are fictional.

## Tech

- [three.js](https://threejs.org/) r160, MIT licensed. No build step: `index.html`, the `js` folder and the `assets` folder are the whole game
- The city plan, the circuit, the helicopters, the speedboats and all effects are generated in code. House fronts and many street objects are put together from photo-scanned parts out of the free Poly Haven library. The scooters, buses, trucks, jet skis, street lamps, traffic lights, the street furniture, the big wheel, the lighthouse, the yachts, the sailing boats and everything on the beach are our own models: smooth surfaces written as Python functions, cut into panels, shaded in Blender
- Two-axle tyre model with a friction circle, weight transfer, traction control and aerodynamic grip
- The racing line is computed from the shape of the track, together with how fast every metre can be taken
- People blend about 105 motion clips on the CPU and are skinned on the GPU, with one draw call per model and detail level. Eyelids, jaw, mouth, brows and eyes move in the vertex shader. Falls are simulated with Verlet integration
- Parked cars, street furniture, trees and crowds are drawn in batches with a level of detail chosen every frame
- Flames and explosions come from a 3D flow simulation written for this game: hot gas that rises, pulls in air, curls up, cools down and turns into soot. The game plays the pictures on cards that face the camera
- Wounds and burns are stored on the body itself, so they move with the skin and clothes
- The light in every shop is worked out once on a grid of 17 cm cells, next to the running game in a web worker: how much of the lamps each cell sees, and what walls, floor and shelves send back, for six directions
- Windows are recessed into the walls in the pixel shader, with real depth, side faces and sun shadows
- Hand-written shaders for per-object motion blur, bloom, ambient occlusion, depth of field, colour grading, the road mirror, rain on the windscreen and the 3D rooms behind every window
- Sound is mixed live with Web Audio: position, distance, Doppler shift, walls and echo for every source. The 503 spoken lines were made beforehand with an open speech model, [Kokoro](https://github.com/hexgrad/kokoro), with pace, melody and loudness set line by line
- About 15 MB to start. Sounds and voices (13 MB) load while you read the title screen. On a computer, another 20 MB of sharper people, house fronts, street objects and shop furniture loads during play. Songs are streamed
- Effects and resolution adapt to the machine, one step at a time, judged by pictures that arrive late. The pause menu can fix them at the best level

## Known limitations

- Apart from the ten shops, buildings cannot be entered
- Spoken lines are in Mandarin only
- On phones, people have simpler faces that do not move, and car mirrors stay blank
- Measured on one graphics card (RTX 4060 laptop, about 8 ms of graphics work per frame at 1080p) and in emulated phone screens. Not yet tested on other graphics cards or on real phones

## About

Made with Claude. The city, story, team and shop names are original. The people, the car bodies, the weapons, the parts of the house fronts, the tree branches and the photo materials come from free libraries, listed with their authors and licences in [assets/CREDITS.md](assets/CREDITS.md). This project is not affiliated with any existing game or its publisher.
