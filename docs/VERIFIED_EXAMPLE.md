# Verified example analysis

Ran against a local production server (`npm run build && npm start`) on **30 Nov 2026, 16:16 Asia/Rangoon**.

## Failure states

| Input | HTTP | Code | Notes |
| --- | --- | --- | --- |
| `http://127.0.0.1/` | 400 | `BLOCKED_DESTINATION` | Loopback blocked by outbound policy |
| `file:///etc/passwd` | 400 | `INVALID_URL` | Non-HTTP(S) rejected |

Failed analyses return actionable errors and are **not** replaced with sample results.

## Page A — https://example.com

- Viewports: desktop **1440×900**, mobile **390×844**
- Sections: 1 content block (body-level sparse page fallback)
- Controls: 1 link treated as action — **Learn more**
- Public DNS (A): `104.20.23.154`, `172.66.147.243`
- Public DNS (AAAA): `2606:4700:10::ac42:93f3`, `2606:4700:10::6814:179a`
- Hosting provider: not named (Cloudflare-range IPs alone are not treated as origin proof)

### Computed-style cross-check

Compared reported values to a live Playwright `getComputedStyle` pass on the same URL:

| Property | Reported | Live browser | Match |
| --- | --- | --- | --- |
| Section / body background | `rgba(0, 0, 0, 0)` | `rgba(0, 0, 0, 0)` | yes |
| Button label | Learn more | Learn more | yes |
| Button fill | `rgba(0, 0, 0, 0)` | `rgba(0, 0, 0, 0)` | yes |
| Button size | 87×22 | 87×22 | yes |
| Button radius | `0px` | `0px` | yes |
| Button text color | `rgb(0, 0, 238)` | `rgb(0, 0, 238)` | yes |

Artifacts: `docs/example-com.prompt.txt`, `docs/computed-style-check.json`.

## Page B — https://www.wikipedia.org

Visually different from example.com:

- Sections: 5 (content, navigation, form, footer, navigation)
- Buttons include a filled **Search** control (`rgb(51, 102, 204)`, radius `0px 2px 2px 0px`, 56×44)
- Section map, button styles, and generated prompt all differ from Page A

Artifact: `docs/wikipedia.prompt.txt`.

## Acceptance matrix

| Check | Result |
| --- | --- |
| Two visually different public pages | Pass — section maps / buttons / prompts differ |
| Button + section background vs computed styles | Pass — see table above |
| Mobile viewport 390×844 recorded | Pass |
| Desktop viewport 1440×900 recorded | Pass |
| Real public DNS A/AAAA shown | Pass |
| Failure states (loopback / bad scheme) | Pass |
| Copy prompt clipboard action | Verified in UI smoke (see walkthrough) |

Machine-readable summary: `docs/verify-report.json`.
