# 🔐 Security and privacy

## Contents

- [Report privately](#report-privately)
- [What belongs in a report](#what-belongs-in-a-report)
- [Embedding precautions](#embedding-precautions)

## Report privately

Use **Report a vulnerability** in the repository’s [Security tab](https://github.com/brajesh31-dev/stencilkit-ui/security) when private reporting is available. If the button is unavailable, use the [maintainer’s GitHub profile](https://github.com/brajesh31-dev) to look for a private contact method. Do not post credentials, sensitive reproduction data, or exploitable details in a public issue. For ordinary defects, see [Support](SUPPORT.md).

## What belongs in a report

Include the affected component and commit or release, browser and platform, impact, and a minimal reproduction using dummy data. Mention whether the issue occurs on the standalone demo or only in an integration. Avoid testing on anyone else’s accounts or systems, and redact identifiers, credentials, clipboard contents, and recordings.

Report issues against the latest version you can verify; no response SLA or security support window is promised here.

## Embedding precautions

| Surface | Application responsibility |
| --- | --- |
| Password reveal | The demo is not an authentication input. Use only sample text. Never include passwords in telemetry. |
| Microphone | Ask only when recording is requested, explain the purpose, and handle refusals without trapping the user. The original demo previews a local recording. Consumers control any further storage or upload. |
| Clipboard | Keep writes tied to the user’s explicit copy gesture. Don’t embed sensitive material in a public demo. |
| Scripts and assets | Pin a reviewed version or commit when vendoring. Validate where bundles come from and avoid loosening a site-wide content security policy just to accommodate a demo. |
