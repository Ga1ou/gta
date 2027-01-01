# Asset credits

| Files | Source | Author | Licence |
|---|---|---|---|
| `people.bin`, `people_hi.bin`, `people.json`, and the images whose names start with `courier`, `cop`, `gangA`, `gangB` or `p0` to `p15`; `masks.webp` | [Microsoft Rocketbox Avatar Library](https://github.com/microsoft/Microsoft-Rocketbox) | Microsoft | MIT, see `LICENSE-Rocketbox.txt` |
| Fighting, hit, get-up, reload and gun movements inside `people.bin` | [Mesh2Motion](https://github.com/Mesh2Motion/mesh2motion-app) | Mesh2Motion | CC0 |
| Talking, listening, laughing, sitting, waving and umbrella movements inside `moves.bin`, `moves.json` | [Microsoft Rocketbox Avatar Library](https://github.com/microsoft/Microsoft-Rocketbox) | Microsoft | MIT, see `LICENSE-Rocketbox.txt` |
| Swimming, climbing, jumping, rolling, dancing, guitar, fishing and work-out movements inside `moves.bin`, `moves.json` | [Mesh2Motion](https://github.com/Mesh2Motion/mesh2motion-app) | Mesh2Motion | CC0 |
| `car.bin`, `car.json` | [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept), (c) 2024 Darmstadt Graphics Group GmbH | Eric Chadwick | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `car2.bin`, `car2.json` | [Fictional supercar - V12 Goblin](https://sketchfab.com/3d-models/fictional-supercar-v12-goblin-0a20e49ad5774d778567cb5c3f345786) | ollitei | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `autos.bin`, `autos.json`, `autos_r.webp`, `autos_g.webp`, `autos_b.webp`, `lens.webp` | [Generic passenger car pack](https://sketchfab.com/3d-models/generic-passenger-car-pack-20f9af9b8a404d5cb022ac6fe87f21f5) | Comrade1280 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `guns.bin`, `guns.json`, `guns_s.bin`, `guns_s.json`, and the images whose names start with `guns_` | [Guns and explosives pack](https://3dmodelscc0.itch.io/free-cc0-guns-explosives-pack) and [melee weapons pack](https://3dmodelscc0.itch.io/free-cc0-melee-weapons-pack), as the GLB files converted by [BoQsc](https://github.com/BoQsc/cc0-guns-explosives-pack-glb) | 3dmodelscc0 | CC0 |
| `scoot.bin`, `scoot.json`, `scoot_s.bin`, `scoot_s.json`, `props.bin`, `props.json`, `props_hi.bin`, `props_hi.json`, `heavy.bin`, `heavy.json`, `heavy_hi.bin`, `heavy_hi.json` | Made for this game | Shaun Sun | Same as the game |
| `bark2_c.webp`, `smoke_c.webp` | [Babylon.js Assets](https://github.com/BabylonJS/Assets) | Babylon.js contributors | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `brick_*` | [large_red_bricks](https://polyhaven.com/a/large_red_bricks) | Rob Tuytel | CC0 |
| `whitebrick_*` | [whitewashed_brick](https://polyhaven.com/a/whitewashed_brick) | Charlotte Baglioni | CC0 |
| `concrete_*` | [concrete_slab_wall](https://polyhaven.com/a/concrete_slab_wall) | Dimitrios Savva | CC0 |
| `plaster_*` | [white_plaster_02](https://polyhaven.com/a/white_plaster_02) | Rob Tuytel | CC0 |
| `asphalt_c.webp` | [asphalt_02](https://polyhaven.com/a/asphalt_02) | Rob Tuytel | CC0 |
| `rooms.webp` (the rooms behind the windows) | [comfy_cafe](https://polyhaven.com/a/comfy_cafe), [bush_restaurant](https://polyhaven.com/a/bush_restaurant), [colorful_studio](https://polyhaven.com/a/colorful_studio), [provence_studio](https://polyhaven.com/a/provence_studio), [artist_workshop](https://polyhaven.com/a/artist_workshop), [reading_room](https://polyhaven.com/a/reading_room), [st_fagans_interior](https://polyhaven.com/a/st_fagans_interior), [vintage_measuring_lab](https://polyhaven.com/a/vintage_measuring_lab), [photo_studio_loft_hall](https://polyhaven.com/a/photo_studio_loft_hall), [hotel_room](https://polyhaven.com/a/hotel_room), [lythwood_room](https://polyhaven.com/a/lythwood_room), [childrens_hospital](https://polyhaven.com/a/childrens_hospital) | Poly Haven | CC0 |
| `trees.bin`, `trees.json`, and the ash and oak twigs in `leaves.webp` | [ez-tree](https://github.com/dgreenheck/ez-tree) | Daniel Greenheck | MIT, see `LICENSE-ez-tree.txt` |
| `hits.bin`, `hits.json` (recorded punches, metal, glass, wood and footsteps) | [Impact Sounds](https://kenney.nl/assets/impact-sounds) | Kenney, www.kenney.nl | CC0 |
| `grass_c.webp` | aerial_grass_rock from Texture Haven, now [Poly Haven](https://polyhaven.com/) | Poly Haven | CC0 |

## Changes made

- People: reduced triangle counts at three levels of detail, textures packed into one image each, motions from both libraries moved onto one skeleton and sampled into short loops. Aiming, riding, driving and hands-up poses were added. The movement of eyelids, jaw, mouth, brows and eyes was computed from the facial bones of the originals. Clothes and hair get other colours in the game.
- Car Concept: reduced triangle counts, textures and logos removed, recoloured, and turned into a sports car and a race car.
- Passenger car pack: nine of the cars scaled, cut into doors, bumpers, bonnets and other panels that can bend and fall off, textures reworked into one shared image, interiors, mirrors, steering wheels and number plates added, and two simpler versions made for cars further away.
- Weapons: seven models turned and scaled so that the hand sits at the origin, moving parts (slide, pump, bolt, magazine, pin) kept separate, textures packed into one image set, and a simpler version made for other people's guns and for phones.
- V12 Goblin: reduced triangle counts, texture baked into vertex colours, wheels replaced with those of Car Concept, recoloured, and given a race version with liveries, a wing, a splitter and a diffuser made in code.
- Photo materials, bark and smoke: resized and converted to WebP. The asphalt was made seamless.
- Interiors: twelve panoramas turned into small cube maps, with exposure and white balance evened out.
- Recorded sounds: trimmed, made mono, 24 kHz, packed into one file and mixed with the sounds the game makes in code.
- Trees: three shapes grown with ez-tree at two levels of detail, with new normals and shading. The palm leaf in the same sheet was drawn for this game.
