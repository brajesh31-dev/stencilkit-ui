# 🧾 Third-party notices and asset provenance

## Contents

- [Asset inventory](#asset-inventory)
- [Distribution gate](#distribution-gate)

The [MIT license](LICENSE) covers the project software as stated in that file. It is not a substitute for terms governing separate fonts, artwork, audio, or tools. Embedding a resource in a generated JavaScript file does not change its terms.

## Asset inventory

| Asset | Location and provenance | Release treatment |
| --- | --- | --- |
| Anton | [Font notice](fonts/anton-OFL.txt), [font file](fonts/anton.woff2) | Preserve the bundled SIL Open Font License and credit. |
| Archivo Black | [Font notice](fonts/archivoblack-OFL.txt), [font file](fonts/archivo.woff2) | Preserve the bundled SIL Open Font License and credit. |
| Station artwork | [Processed WebP sheets](assets/), [production notes](making-of/), and [prompts](making-of/prompts.md) | Artwork by Brajesh Kumar, with its production method documented in the repository. Included in the full v1.1.0 release. |
| Kenney download-edition cues | [UI Audio](https://kenney.nl/assets/ui-audio), CC0 1.0. See the original notice and per-sample source hashes in the v1.1.0 ZIP. | Only included in the new downloadable edition; not a change to live gallery audio. |
| Synthesized cues | [Cue synthesis script](tools/synthesize.py), [remix script](tools/remix.py) | Check the lineage of each output. A remixed file can contain both synthesized material and external recordings. |
| Sound-effect recordings | [Production notes](making-of/#put-the-sound-on-the-gesture) credit ElevenLabs | Preserve “SFX by elevenlabs.io” where used. Attribution alone is not a redistribution license. |

## Distribution gate

Before creating an npm, registry, CDN, or release archive, review the exact shipped payload, including embedded assets. If a media item lacks clear evidence allowing redistribution in the intended channel, exclude it or replace it with a cleared alternative before publishing. Do not remove required notices from released bundles.
