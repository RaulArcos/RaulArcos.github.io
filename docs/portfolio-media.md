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

- The WebGPU and telemetry cards play silent looping videos (`assets/*-loop.mp4`, H.264,
  30 fps) with a `.webp` poster. They load and play only while on screen; reduced-motion
  visitors get the poster. The pictures open the repository; "Try it now" opens `both-demos/`.
- WebGPU Water Physics: a dump truck crossing the road ford of `solids-demos/offroad/`
  (filmed at commit 49c7044, when the ford was shallower), and
  the 720p recording `7-hard-turns.mp4` in `gif-ideas/` of its repository.
- WebGPU Solids Physics: the original recording behind `excavator.gif` of its README (at 2.3
  times its speed), and a bulldozer on the dunes of `solids-demos/offroad/`.
- iRCopilot: logo paired with `assets/ircopilot-interface.png`, copied from the
  product website's existing public `running.png`. It is an existing real interface
  screenshot, not a new authenticated capture or a claim about the latest UI.
- iRacing Overlays: Delta, Input Telemetry, Relative and Radar run from the existing
  static demos. Values are fictional. Only visible demos run; hidden
  documents and the reduced-motion preference stop automatic play.
- Live FS Telemetry: `assets/fs-telemetry-loop.mp4` loops the recording from the project's
  README at twice its speed, without the orange top bar and with its white background
  extended above and below. Reduced-motion visitors get `fs-telemetry-still.webp`. The
  source is `assets/fs-telemetry.mp4`, kept for new conversions and not used by the page:
  https://github.com/user-attachments/assets/b691ba97-b2c0-4a9c-93ff-64290d17f69a .
  Beside it, `assets/fs-wheel-loop.mp4` is the video from the README of
  https://github.com/RaulArcos/G24-SteeringWheelDisplay-Software , also at twice its
  speed and without the black sides. Each half opens its own repository.
- Robot: the original cut-out photo on a soft gradient, next to `assets/robot-map.webp`,
  a crop of the map figure of the project. The primary destination is the repository.
  Every card has a stretched primary link; source links and
  pictures remain independent targets.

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
