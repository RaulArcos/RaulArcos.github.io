# Portfolio and product-page design

## Direction
An engineering portfolio and a working canvas for racing projects. Preserve the
existing black/red identity and the always-visible Racing Lab. Real interfaces,
photographs and plain descriptions take priority over decorative telemetry.

## Tokens
- Ground #0B0B0C; panels #0E0E10; text #EDEDEA; secondary #B4B4AF.
- Accent #E2483D; borders rgba(255,255,255,.14); focus #EDEDEA.
- Antonio for display headings, Archivo for prose, IBM Plex Mono for metadata.
- Prose 15–17px with 1.6 line height; metadata 11–12px. Controls at least 44px.
- Spacing follows the existing 8/16/24/32px rhythm. No new framework or dependencies.

## Media and interactions
- Project cards have real named destination links, with a stretched primary link
  that does not cover secondary source links or media controls.
- The overlay mosaic shows Delta, Input Telemetry, Relative and Radar using the
  existing demos. It explicitly identifies fictional data. Only visible demos run;
  hidden documents stop them. Reduced-motion users see static previews with an
  explicit play control.
- Timeline thumbnails use matching 4:3 viewports and contain the whole photo.
  Opening a photo uses a native dialog, original aspect ratio, keyboard navigation,
  Escape dismissal and focus restoration. No account or identity imagery is fabricated.
- No repeated entrance animation, scanning beam, blinking label or moving background.
  Actual telemetry and user-driven state changes remain animated.

## Responsive constraints
Project media must fit 320px phones through desktop widths. Text may wrap; no
horizontal overflow. The overlay launcher remains a tool, not a landing page:
preserve routes, saved settings, both overlay themes and transparent widget behavior.

## Validation and accepted limits
Use the existing Node suites and a real Chromium browser for media playback,
navigation, gallery controls, EN/ES and reduced-motion/hidden-page behavior.
Browser emulation is not physical iPhone/Android, live iRacing, OBS or compiled-app
certification. No deployment, release packaging, commit or push is implied.
