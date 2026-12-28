# Portfolio media and presentation

## What the continuation found

The inherited refactor already removed repeated career copy, decorative timers and
the long alternating timeline. Its remaining weak points were uneven photo
viewports, project cards without complete destinations, a GIF standing in for a
whole overlay suite, and decorative scanning/blinking/entrance effects still
present on the overlays page and launcher. Those are presentation observations,
not evidence of AI authorship.

The continuation keeps the racing/editorial identity. It uses working software and
real photographs instead of adding generic decoration or rewriting personal facts.

## Project media

- WebGPU Water Physics and WebGPU Solids Physics: `assets/webgpu-water.webp` and
  `assets/webgpu-solids.webp` are `docs/images/boat.gif` and `docs/images/excavator.gif`
  from each repository's README, converted to animated WebP. Reduced-motion visitors get
  the `-still.webp` frame. The picture opens the repository; "Try it now" opens the demo menu of that engine.
- iRCopilot: logo paired with `assets/ircopilot-interface.png`, copied from the
  product website's existing public `running.png`. It is an existing real interface
  screenshot, not a new authenticated capture or a claim about the latest UI.
- iRacing Overlays: Delta, Input Telemetry, Relative and Radar run from the existing
  static demos. Values are fictional and explicitly labeled. Only visible demos
  run; Pause, hidden documents and reduced-motion preference stop automatic play.
- Live FS Telemetry: `assets/fs-telemetry.mp4` comes from the project's README:
  https://github.com/RaulArcos/G24-Telemetry-Software . The README asset is a video,
  not a GIF: https://github.com/user-attachments/assets/b691ba97-b2c0-4a9c-93ff-64290d17f69a .
  Its poster is an unmodified frame of that recording. Playback is user-controlled
  with no preload, rather than downloading an autoplaying animation immediately.
- Robot: original project photo retained; primary destination is the project's
  repository. Every card has a stretched primary link; source links, playback
  controls and video controls remain independent targets.

## Photos

Timeline photos have matching 4:3 thumbnail viewports and shared content widths.
The whole image is contained, not destructively cropped. Buttons open the
original photograph in a native dialog; arrow keys/buttons navigate, Escape closes
and focus returns to the thumbnail. On phones the thumbnails form one column.

## Overlays page and app

The public page no longer uses the repeated ticker, scanning beam, blinking LIVE
caption or staggered entrance reveals. Secondary copy is brighter and larger.
Real demo updates, theme controls and user-requested enlarged previews remain.
The FAQ no longer promises negligible FPS impact or claims cached AI-session
ratings that contradict the app's documented unavailable-data behavior.

The sibling overlays application's launcher source uses quieter solid panels,
readable secondary text and no clock, scan beam, moving backdrop or blinking
running indicator. Actual running and saved-state feedback remain. Search,
appearance controls, Original/Glass widget rendering and telemetry contracts are
unchanged. Mobile launcher controls now flow in the page rather than trapping the
settings inside a small nested panel.

These launcher edits do not rebuild an installed executable or publish a new
download. Browser checks use the existing read-only preview server and intercept
test settings writes; they do not launch real overlays or alter saved settings.

## Verification boundaries

Automated site tests, overlays Node/Python suites and real Chromium checks cover
the new media, motion controls, galleries, link wiring and responsive layouts.
No physical iPhone/Android, native desktop transparency, live iRacing, OBS,
compiled-release or comprehensive performance certification is implied. LSP
servers are not installed; syntax checks and existing tests are the available
static/runtime validation. No commit, push, backend deployment or app release is
part of this change.
