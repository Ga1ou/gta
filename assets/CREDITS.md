# Asset credits

| Files | Source | Author | Licence |
|---|---|---|---|
| `people.bin`, `people_hi.bin`, `people.json`, and the images whose names start with `courier`, `cop`, `gangA`, `gangB` or `p0` to `p7` | [Microsoft Rocketbox Avatar Library](https://github.com/microsoft/Microsoft-Rocketbox) | Microsoft | MIT, see `LICENSE-Rocketbox.txt` |
| Fighting, hit, get-up, reload and gun movements inside `people.bin` | [Mesh2Motion](https://github.com/Mesh2Motion/mesh2motion-app) | Mesh2Motion | CC0 |
| `car.bin`, `car.json` | [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept), (c) 2024 Darmstadt Graphics Group GmbH | Eric Chadwick | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `car2.bin`, `car2.json` | [Fictional supercar - V12 Goblin](https://sketchfab.com/3d-models/fictional-supercar-v12-goblin-0a20e49ad5774d778567cb5c3f345786) | ollitei | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `leaf_c.webp`, `bark2_c.webp`, `smoke_c.webp` | [Babylon.js Assets](https://github.com/BabylonJS/Assets) | Babylon.js contributors | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `brick_*` | [large_red_bricks](https://polyhaven.com/a/large_red_bricks) | Rob Tuytel | CC0 |
| `whitebrick_*` | [whitewashed_brick](https://polyhaven.com/a/whitewashed_brick) | Charlotte Baglioni | CC0 |
| `concrete_*` | [concrete_slab_wall](https://polyhaven.com/a/concrete_slab_wall) | Dimitrios Savva | CC0 |
| `plaster_*` | [white_plaster_02](https://polyhaven.com/a/white_plaster_02) | Rob Tuytel | CC0 |
| `asphalt_c.webp` | [asphalt_02](https://polyhaven.com/a/asphalt_02) | Rob Tuytel | CC0 |
| `grass_c.webp` | aerial_grass_rock from Texture Haven, now [Poly Haven](https://polyhaven.com/) | Poly Haven | CC0 |

## Changes made

- People: reduced triangle counts at three levels of detail, textures packed into one image each, motions from both libraries moved onto one skeleton and sampled into short loops. Aiming, riding, driving and hands-up poses were added.
- Car Concept: reduced triangle counts, textures and logos removed, recoloured, and reshaped in the game into a coupe, a sedan, a delivery car and a race car.
- V12 Goblin: reduced triangle counts, texture baked into vertex colours, wheels replaced with those of Car Concept, recoloured, and given a race version with liveries, a wing, a splitter and a diffuser made in code.
- Photo materials, branches, bark and smoke: resized and converted to WebP. The asphalt was made seamless.
