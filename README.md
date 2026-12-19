# StencilKit UI

[Open the gallery](https://brajesh31-dev.github.io/stencilkit-ui/) · [GitHub](https://github.com/brajesh31-dev/stencilkit-ui) · [Registry](registry.json) · [Authoring skill](skills/stencilkit-ui/SKILL.md)

Brajesh Kumar ([@brajesh31-dev](https://github.com/brajesh31-dev))

Each Dead Air FM control ships as a standalone classic script with embedded art, sound and fonts. Open a guide for installation, keyboard controls and event values.

[Assignee](assignee/) · [Password](password/) · [Save](save/) · [Scratch](scratch/) · [Mute](mute/) · [Undo](undo/) · [Copy](copy/) · [Voice](voice/) · [Queue](queue/) · [Avatar](avatar/) · [Rating](rating/) · [Theme](theme/)

## Preview and verify

Run these commands from the repository root with Node.js and Python installed.

~~~sh
node build.mjs
node tools/build.mjs
node tools/check.mjs
node tools/docs.mjs
python -m http.server 8000
~~~

Open the [gallery](http://localhost:8000/gallery/) or [two-sided player](http://localhost:8000/dist/). The player is built from src/ into dist/. The demo scripts also supply the verified audio samples for rebuilds. Keep them in place.

In another terminal, install playwright-core locally and set CHROME to your Chromium or Chrome executable. Run the browser tests with a simulated microphone.

~~~sh
npm install --no-save --package-lock=false playwright-core
node tools/test.mjs
~~~

## Publishing

[GitHub Actions](.github/workflows/pages.yml) builds the player and publishes the repository root to GitHub Pages on pushes to main. Regenerate demo scripts and guides before committing source changes.

## Credits

See the [MIT license](LICENSE), [Anton notice](fonts/anton-OFL.txt) and [Archivo Black notice](fonts/archivoblack-OFL.txt). [SFX by elevenlabs.io](https://elevenlabs.io/). Preserve the sound credit when embedding controls. The [making-of notes](making-of/) cover artwork, synthesis and sample edits.
