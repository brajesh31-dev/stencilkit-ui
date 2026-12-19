# StencilKit package delivery

## What's in the media-free candidate

| Install name | Entry |
|---|---|
| `@brajesh31-dev/stencilkit-ui` | Both rights-cleared studio controls, with separate subpath exports |
| `@brajesh31-dev/stencilkit-on-air` | On Air only |
| `@brajesh31-dev/stencilkit-cue-light` | Cue Light only |

These are release-candidate names, not a claim that the versions are published to npm. The original twelve demo bundles still work via the gallery, but are excluded from the package candidates until their embedded assets have a verified redistribution license. See the [asset notices](../THIRD_PARTY_NOTICES.md).

## Build → inspect → install

```sh
npm ci --ignore-scripts
npm run pack:verify
node tools/check-packed.mjs
```

The pack step checks the package identity, contents, license inclusion and declared entry points. The install step uses the three local tarballs in a new directory with networking and lifecycle scripts disabled, then resolves the umbrella and component entry points. No npm login is needed for either check. GitHub Actions retains the tested archives and a manifest containing their package integrity strings.

An installed module registers custom elements when executed in a browser. Import it in browser application code, not server-rendering code.

```js
import '@brajesh31-dev/stencilkit-on-air';
```

## Before a public registry release

- Confirm the intended scope and version. Approve npm stages only through the account owner's normal authentication.
- Confirm the release package and source commit match the checked artifacts. Do not turn a draft into a claim that every demo is distributed.
- Verify fresh installation and registry metadata after release. Never replace an existing version or tag to ship different contents.
