# Synthesized audio candidate

The live gallery currently uses mixes with credited ElevenLabs samples. The legacy remix code references five exact files from the vendor’s public sample library; it does not record a license grant for repackaging those files. A public URL and a credit are not a redistribution grant.

This candidate generates 24 short cues and a stereo loop from the repository’s oscillator and seeded-noise design. It uses no downloaded samples and cannot overwrite the gallery bundles. It is an alternative to resolving the original recordings' redistribution license, not a license for the artwork.

## Rebuild in private staging

Use Python with NumPy and SciPy and a Node.js installation. Choose two new directories outside the repository:

```sh
python3 tools/synth-only.py /tmp/stencilkit-audio-candidate
node tools/build.mjs --synth-audio-dir=/tmp/stencilkit-audio-candidate --candidate-dir=/tmp/stencilkit-bundle-candidate
```

The builder compares the audio hashes before embedding. The command emits twelve standalone scripts as candidates; it does not modify the checked-in assets, existing demos, or public packages. Original artwork and OFL fonts remain present in the candidate scripts. Validate artwork rights separately before adding any candidate to a release or registry. If swapping the default audio later, listen for cue timing and mix changes and re-run all interaction tests first.
