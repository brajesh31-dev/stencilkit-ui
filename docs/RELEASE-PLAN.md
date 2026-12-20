# 🎛️ StencilKit UI release plan

The live site stays available while changes are validated. Existing controls and public URLs are compatibility requirements, not a reason to skip fixing internals.

| Phase | Work | Exit check |
|---|---|---|
| 1. Baseline | Record the starting commit, build and measure the existing controls | Reproducible build and static checks |
| 2. Components | Preserve the original twelve, keep On Air and Cue Light, and add 15 studio companions | Old and new demos work with keyboard, pointer and touch |
| 3. Performance | Defer off-screen heavy work and inventory media duplication | Record before/after startup bytes and prevent bundle regressions |
| 4. Accessibility and safety | Reduced motion, names, focus, contrast, input and media handling; document asset rights | Interaction tests and explicit review of unresolved items |
| 5. Docs and repository | README with images and diagrams, contribution, support, security, notices and change history | References resolve and instructions follow actual behavior |
| 6. Continuous testing | Validate static builds, interactions, packaging and deployment separately | Passing required jobs and clean deployment inputs |
| 7. Package design | Framework-free umbrella and component-only installers | Test package contents and fresh installs with no source checkout |
| 8. Distribution | Publish rights-cleared GitHub assets/packages only; prepare npm handoff | Verify package identity, archive contents and license chain |
| 9. CDN and registry | Verify links, pinned URL and install parity | Fresh consumer verification against actual release |
| 10. Release and evidence | Changelog, release notes, Pages, tests and owner handoff | Tagged GitHub release, live checks, and precise outstanding blockers |

## Change flow

```mermaid
flowchart LR
  A[Baseline and source audit] --> B[Component and performance changes]
  B --> C[Static and browser tests]
  C --> D[Pack and verify]
  D --> E{Media redistribution cleared?}
  E -->|Yes| F[Release eligible artifacts]
  E -->|Not yet| G[Hold affected artifacts and document why]
  C --> H[GitHub Pages smoke test]
  F --> I[Owner npm approval or publish]
```

## Checkpoint

- The [gallery](https://brajesh31-dev.github.io/stencilkit-ui/) serves 29 controls, including all 15 studio additions. The original twelve media-bearing demos remain unchanged.
- The [media-free GitHub Release](https://github.com/brajesh31-dev/stencilkit-ui/releases/tag/media-free-v1.0.0) and GitHub Packages contain 17 individual controls plus one umbrella archive. The automatic source ZIP matched the allowlisted standalone source. All 17 CDN files match their tagged source.
- The npmjs staging run submitted all 18 exact v1.0.0 archives. It does not publish them. Separately, redistribution of the original artwork remains unresolved; those twelve demos are not in the packaged set.
- Original baseline: `c9834bf`. Existing Pages builds and deploys through GitHub Actions.
- Publish only after consumer checks and provenance checks. The npm owner retains final approval. Do not publish demo media just because the repository source code is MIT.
- Keep the release notes and this checklist consistent with confirmed results. No release channel counts as verified until its artifact can be fetched or installed.

## Verified milestones

- PR #1 deployed 14 controls via Actions. In a 375 × 810 cold-load comparison, Chromium requested 1,803,735 bytes of initial JavaScript bodies vs. 19,070,555 bytes in eager mode. These are local uncompressed script bodies, not a real-user network-speed measurement.
- PR #2 verified offline installation of three media-free package candidates. The validated archive manifest and tarballs are retained as a GitHub Actions artifact, not published npm versions.
- Open gate: original asset redistribution. ElevenLabs' [general publishing guidance](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform) distinguishes plan types and applicable rights, and the [product-specific terms](https://elevenlabs.io/creative-terms) include standalone-output restrictions where applicable. The repository credits the vendor but does not establish which plan or terms covered each recording. Verify that evidence or replace the sounds before expanding the package.
- A public GitHub Release includes [automatic source archives](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases). Review those payloads as well as manually attached tarballs before publishing a public release. None of this changes the current live demo.
- PR #3 added narrow-viewport and reduced-motion smoke checks for all 14 demos in Firefox and WebKit. Chromium runs the full interaction suite.
- PR #4 added a reproducible alternative: 24 synthesized cues and a beat, built separately from the original gallery. All four [CI jobs](https://github.com/brajesh31-dev/stencilkit-ui/actions/runs/50551517825) passed. The original gallery code and media remain unchanged.
- The two [commit-pinned CDN entries](PACKAGING.md#browser-scripts-without-a-package-manager) were fetched and compared byte-for-byte with the GitHub source. This is a source-based candidate, not a tagged release.
