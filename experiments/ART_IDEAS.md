# Creative Forge — art ideas

Pick a subject, try a visual style and give the piece its own music. These are ideas for future studies. The [shader art sandbox](shader-art/index.html) is the starting point.

## First study — a point-cloud flower

A luminous, lily-like flower floats against a nearly black background. From a distance the petals look translucent. Up close, each vein resolves into individual points. The centre glows gold and orange, fading through hot pink to violet and cyan at the curled edges. Long stamens rise above the petals, each tipped with a small cluster of light.

- [ ] Start with one curved petal made of `THREE.Points`. Gather more points along the veins and rim, leaving gaps between them.
- [ ] Arrange petals around a warm centre. Vary their length and curl slightly, then add stamens, a stem and leaves.
- [ ] Pass elapsed time to the vertex shader as `uTime`. Keep each leaf anchored at its base and let its tip sway. Offset the timing so the leaves move in a gentle wave.
- [ ] Scatter a second, sparser cloud of pollen around the bloom. Let a few grains drift in front of the petals and others behind.
- [ ] Keep orbit and zoom. Try a tap or click to open the petals and release a puff of pollen.
- [ ] Compose a quiet loop with sustained tones under the swaying leaves. Bring in a few glassy notes when the flower opens.

## Ideas to mix and match

### Visual styles

- [ ] Point clouds
- [ ] Voxels
- [ ] Low-poly and toon shading
- [ ] Realistic rendering
- [ ] Stylised rendering

### Subjects

- [ ] Flowers
- [ ] Trees
- [ ] Dragons
- [ ] Fractals
- [ ] Elements such as fire, water, earth and air

### Environments

- [ ] Floating islands
- [ ] Clouds and sacred architecture
- [ ] Ruins
- [ ] Village
- [ ] Snow and mountains

### Scenes

- [ ] Abstract sci-fi scenes with galaxies, neurons or other branching networks
- [ ] A Christmas tree

### Simulation

- [ ] Try boids for flocks moving through an environment.
- [ ] Experiment with particle systems for pollen, snow, sparks or drifting dust.

## Music and interaction

- [ ] Give each finished piece an original musical accompaniment. Let visitors start and mute the music, and keep the scene playable in silence.
- [ ] Try sharing one control between sound and motion. For the flower, the opening angle could control how bright the music sounds.

### Longer term — build an audiovisual composition tool

- [ ] Explore live-coded patterns inspired by Strudel and visual patching inspired by Pure Data.
- [ ] Prototype a small sequencer that can send the same timed event to a sound and a shader uniform.
- [ ] Use the flower as the first test. Edit a pattern while it plays and watch each note send a ripple of light along the petal veins.
