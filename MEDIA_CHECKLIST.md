# Portfolio media

## Available now

| Project | Media on the site | Attribution |
| --- | --- | --- |
| Sound Clouds | Final performance link, two hue-to-pitch stills, particle motion, spatial hashing experiment and early VR motion | John Atkins, ANU project report, figures 5.7a, 5.8b, 6.1a–b and 6.2b. The full report stays outside the site pending release approval. |
| COMP4610 | Sky and moon input images, stylised intermediates and the two original five-second output clips. Posters are actual video frames. | John Atkins — post-processing and parallax. Henry Chan — ML pipeline. Nikhila Gurusinge — Python cleanup, infrastructure and validation. Source artworks belong to their creators. The report credits a Pinterest source for the sky comparison. The moon artist is unconfirmed. |
| Résumé | Effects résumé PDF as supplied | John Atkins. |
| Procedural Fire | Flame Stream, Fire Strike, Fire Blast and a combat sequence. Trimmed silent gameplay clips with poster frames. | Captured in Avatar: Legend Reforged by John Atkins. |
| Stylised Water | Six silent clips with poster frames cover the control ring, arc, Water Whip, shield, Octopus Form and dome. White outlines in the later takes are rigid-body hitboxes. | Captured in Avatar: Legend Reforged by John Atkins. |
| GLSL Shader Framework and Shader Infrastructure | One shared water-ring clip shows changes to Fresnel, UV scale, wave strength and wave speed. | In-game capture by John Atkins. |
| Minecraft mods | Four public CurseForge release pages | The release pages carry the mod team credits. |

Additional COMP4610 outputs available locally include dark field, deep sea, sakura town and village. Match their input artwork and individual creator credits before adding further comparisons. Preserve the original academic archive separately.

## Record next

Fire and water have gameplay captures. Next, record one 6–10 second shot for air. Keep the camera steady and leave a beat before and after the action. Add a second angle when it reveals something the first hides. For geometry or parameter comparisons, keep the shape, lighting and camera matched. Keep the full-resolution master outside the site.

| Showcase | File to drop into the site | Suggested shot |
| --- | --- | --- |
| [Air Gust in motion](projects/air/index.html) | `assets/projects/air/air-gust.mp4` | Capture one gust against a background that leaves the winding strokes visible. |
| [Density, wireframe and shaded mesh](projects/procedural-meshes/index.html) | `assets/projects/procedural-meshes/surface-stages.mp4` | Record the same shape and camera across the available debug views. |
| [Trail cross-sections](projects/trails/index.html) | `assets/projects/trails/trail-shapes.mp4` | Compare a round trail with a sheet along the same path. |

## Mesh figures and follow-up capture

The procedural mesh page draws on three local AV3 revisions. `f8e94f3b` changes the density point stride from 16 to 4 bytes. `b10df57a` changes the triangle output stride from 96 to 48 bytes. `c1f85960` records 451 FPS during active remeshing without a paired baseline. The 6 December 2026 client log records three compute warm-ups per backend on an RTX 4070 Laptop GPU.

For a gameplay comparison, repeat the same water formation at a fixed camera, effect size, grid resolution and render distance on both revisions. Record GPU, backend, grid dimensions, triangle count and output bytes. Time from rebuild request to mesh availability separately from frame rate. Report the median and 95th percentile across repeated builds, then repeat at a second resolution.

## Details for the next editing pass

- For each elemental shader, pair a final gameplay loop with an isolated material or parameter variation. Confirm the ability and parameter names in the caption.
- The engineering pages currently use implementation descriptions and stage diagrams. John has cleared his Minecraft mod code for public excerpts. Verify hardware, resolution and timing method before reporting performance numbers.
- The seven Minecraft pages describe related systems from a collaborative mod. Confirm individual responsibilities before adding per-system authorship claims.
- The homepage pairs Sound Clouds with the Flame Stream preview. Add a Real-Time Surface Generation showcase when the matched density, wireframe and shaded capture is available. Keep the current honours still until a higher-resolution performance frame is available.
- Add the public LinkedIn link once available. Review the original artwork credits when better provenance becomes available.

