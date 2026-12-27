# favouritedragon.github.io

Personal Portfolio --- Rendering, Technical Art and Creative Computing.

## Preview in IntelliJ

Open the repository folder in IntelliJ. In its Terminal run the following command from the folder containing `index.html`.

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local portfolio](http://127.0.0.1:8000/). Refresh after saving an edit. Ctrl+C stops the server. The site uses HTML, CSS and a small amount of JavaScript. No IDE extension, package install or build command is required.

## Edit the site

- Edit the project index in `index.html` and each case study in `projects/<project>/index.html`. The main links, content and university media work without JavaScript.
- Shared typography, colour and layout live in `assets/css/site.css`. The header and footer are static HTML. Apply navigation changes across the pages.
- The homepage features Sound Clouds and Elemental Rendering. Edit the four figures in the homepage achievements list and the corresponding Game Development copy together when refreshing download counts. The project release pages list the current counts.
- The four mod links lead to their CurseForge releases. The GitHub organisation links describe the planned move to GenesisMods. Update the wording and add individual repository links after the transfers.
- The About page links to contact details in the supplied Effects résumé. Add LinkedIn after the public profile is confirmed.
- The repository is intended for a branch-root Pages deployment. Keep raw recordings, source archives, private reports and personal working files outside the site.

## Add a recording

[The media checklist](MEDIA_CHECKLIST.md) lists the outstanding Air Gust gameplay capture. Drop an H.264 MP4 at the indicated path and refresh the project page over HTTP. Its existing capture slot becomes a captioned player. Before the file exists, localhost shows the intended filename under a disclosure. On the public host the empty slot stays hidden. The homepage shows a Flame Stream poster and loads the looping preview on request.

For additional galleries, put web-ready files in the corresponding project asset folder. The COMP4610 page demonstrates static images, a keyboard-operated comparison and a native video with a poster. For multiple encodings, add MP4 and WebM source elements to a native video. Use a normal image for WebP, JPEG, PNG or GIF. Prefer MP4/WebM for long motion sequences. For a completed capture that should also play with JavaScript disabled, replace its capture slot with ordinary video markup like the COMP4610 examples.

## IntelliJ and Git

Leave `.idea/` and `*.iml` untracked for this site. They describe local IntelliJ configuration and are unnecessary for Pages. Some teams share selected JetBrains project settings. This portfolio has no shared IDE configuration requirement. [JetBrains project settings](https://www.jetbrains.com/help/idea/configure-project-settings.html)

## Publish when ready

After reviewing the content and committing the intended site files, push to `main`. In the repository settings, open **Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. The empty `.nojekyll` file enables direct static serving. Check the home page, a nested project URL, the résumé and a missing URL after deployment. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Creative Forge

The [art ideas checklist](experiments/ART_IDEAS.md) starts with an interactive point-cloud flower and collects ideas for future scenes, simulations and music.

## Later

- Configure the chosen custom domain and HTTPS when the domain is ready.
- Explore an optional Three.js port of a single reusable shader function. Start with the Fresnel rim, replace Minecraft-specific imports and uniforms, then compare the same controls against a captured in-game reference. Label browser adaptations on the page.
- Design a styled résumé alongside the supplied Effects PDF.

## Illustrated technical studies

The surface and trail pages use local SVG figures and ordinary HTML. The four extraction stages share one sampled smooth union and camera. The trail diagrams show conceptual cross-sections along one path. They illustrate the distance field used by the mod and require no gameplay capture or WebGL. The surface illustrations use the marching-cubes case table from Three.js 0.179.1 (Cory Gene Bloyd / Paul Bourke; licence beside the figures).

The image study uses matched inputs and outputs from the COMP4610 TEST_KUWAHARA project archive, the dragonkin and processed_village exports, and the village depth comparison from Figure 7. Use the image-pair component for future pairs. Add data-aligned only after checking landmarks; without it or without JavaScript both labelled images remain side by side.
