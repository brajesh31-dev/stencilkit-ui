# StencilKit package delivery

## Full download edition v1.1.0

[Download all 29 controls](https://github.com/brajesh31-dev/stencilkit-ui/releases/tag/v1.1.0), or pick a single tarball. The release ships a browser-ready source ZIP, a pinned component registry and checksums. It uses the original StencilKit artwork and CC0 Kenney replacement cues; it does not change the sounds in the existing live gallery.

```sh
# GitHub Packages (authenticated)
npm i @brajesh31-dev/stencilkit-ui@1.1.0 --registry=https://npm.pkg.github.com
# Example: one control
npm i @brajesh31-dev/stencilkit-queue@1.1.0 --registry=https://npm.pkg.github.com
```

For a browser script or a shadcn registry install without GitHub Packages authentication, pin the release line:

```html
<script defer src="https://cdn.jsdelivr.net/gh/brajesh31-dev/stencilkit-ui@v1.1.0/queue/queue.js"></script>
<stencilkit-ui-queue></stencilkit-ui-queue>
```

```sh
npx shadcn add https://cdn.jsdelivr.net/gh/brajesh31-dev/stencilkit-ui@v1.1.0/queue.json
```

The public npm registry is separate; check the exact version on npm before relying on the shorter npm install command. While v1.1.0 is pending, v1.0.0 is available on npm and includes the media-free subset only.

## What’s in the media-free release

The umbrella `@brajesh31-dev/stencilkit-ui` includes 17 standalone controls. On Air and Cue Light are the two earlier companions; the 15 studio additions are separately installable too. See the [package allowlist](../tools/package-scope.mjs) for the exact slugs; each individual name is `@brajesh31-dev/stencilkit-<slug>`.

These packages are verified on [GitHub Packages](https://github.com/brajesh31-dev/stencilkit-ui/actions/runs/50563610967) and downloadable from the [public GitHub Release](https://github.com/brajesh31-dev/stencilkit-ui/releases/tag/media-free-v1.0.0). All 29 demos remain in the [live gallery](https://brajesh31-dev.github.io/stencilkit-ui/). The original twelve bundles are not in these 18 archives because v1.0.0 was intentionally built without their embedded media. See the [asset notices](../THIRD_PARTY_NOTICES.md).

## Install

Configure [GitHub Packages authentication](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry), then:

```sh
npm i @brajesh31-dev/stencilkit-ui@1.0.0 --registry=https://npm.pkg.github.com
```

For a public download without GitHub registry credentials, install the [release tarball](https://github.com/brajesh31-dev/stencilkit-ui/releases/download/media-free-v1.0.0/brajesh31-dev-stencilkit-ui-1.0.0.tgz) using `npm install <file.tgz>`. npmjs is separate: v1.0.0 is live. Use `npm i @brajesh31-dev/stencilkit-ui@1.0.0` to pin the media-free version.

## Build → inspect → install

```sh
npm ci --ignore-scripts
npm run pack:verify
node tools/check-packed.mjs
node tools/test-packed-browser.mjs  # with Playwright Chromium installed
```

The pack step checks the package identity, contents, license inclusion and declared entry points. The install step uses all eighteen local tarballs in a new directory with networking and lifecycle scripts disabled, then verifies fingerprints and resolves the umbrella and component entry points. The browser check loads the installed umbrella and tests each individual package in isolation to ensure it never registers unrelated controls. No npm login is needed for either check. GitHub Actions retains the tested archives and a manifest containing their package integrity strings.

An installed module registers custom elements when executed in a browser. Import it in browser application code, not server-rendering code.

```js
import '@brajesh31-dev/stencilkit-on-air';
```

## Media-free source download

`node tools/package-source.mjs` creates a deterministic ZIP with inline previews and 37 allowlisted files (including the 17 individual guides and MIT license). Extract it and run a static local server to use the components without npm. The uploaded ZIP and the tag’s automatic GitHub source ZIP were compared file-for-file before publication.

## Browser scripts without a package manager

For a plain HTML page, [jsDelivr’s GitHub delivery](https://www.jsdelivr.com/documentation) lets you load only the selected browser script without an npm account. These examples use the exact media-free release tag. All 17 scripts matched their tagged source byte for byte:

```html
<script defer src="https://cdn.jsdelivr.net/gh/brajesh31-dev/stencilkit-ui@media-free-v1.0.0/on-air/on-air.js"></script>
<script defer src="https://cdn.jsdelivr.net/gh/brajesh31-dev/stencilkit-ui@media-free-v1.0.0/cue-light/cue-light.js"></script>
<stencilkit-ui-on-air></stencilkit-ui-on-air>
<stencilkit-ui-cue-light></stencilkit-ui-cue-light>
```

Use only the script and element you need. Load each script once. To self-host, copy the same JavaScript file and the [MIT license](../LICENSE). These URLs serve repository JavaScript, not registry tarballs.

## Release checks for future versions

- Confirm the intended scope and version. Approve npm stages only through the account owner's normal authentication.
- Confirm the release package and source commit match the checked artifacts. Do not turn a draft into a claim that every demo is distributed.
- Verify fresh installation and registry metadata after release. Never replace an existing version or tag to ship different contents.
