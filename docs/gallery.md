# Gallery

Every example in the repository. [Türkçe](gallery.tr.md) · [Back to the README](../README.md)

There are two ways to use each one:

- **Ask Claude:** copy the prompt and change it to fit. Claude makes you a new video, not a copy of the one here: these examples were
  tuned step by step.
- **Start from the example:** the command copies the scene into a new folder, `my-video`, and prints the commands that preview and render it.
  It needs the tools from [Quick start](../README.md#quick-start), but not the skill. Change the text and colours in `index.html`.

## Launch film

<a href="../examples/pulse"><img src="../examples/pulse/preview.webp" width="640" alt="Launch film"></a>

[`pulse`](../examples/pulse), 12 s. Five shots with cuts: live dashboard panels, an alert, and a logo that lights up. By [@250541024](https://github.com/250541024).

> A 12-second launch film for my API monitoring tool PULSE: live dashboard panels, a latency spike, then the logo.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example pulse
```

## Golden hour at sea

<a href="../examples/golden-hour"><img src="../examples/golden-hour/preview.webp" width="480" alt="Golden hour at sea"></a>

[`golden-hour`](../examples/golden-hour), 8 s. A sailing boat at sunset. Sky and water are drawn by shaders, with a vignette and film grain.

> An 8-second shot of a small sailing boat at sunset, warm and calm, with the title "The long way home".

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example golden-hour
```

## Product turntable

<a href="../examples/product-turntable"><img src="../examples/product-turntable/preview.webp" width="480" alt="Product turntable"></a>

[`product-turntable`](../examples/product-turntable), 5 s. A glass perfume bottle turns until its name faces the camera.

> A 6-second product turntable of an amber perfume bottle called NOCTIS on a polished dark floor.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example product-turntable
```

## Vertical ad

<a href="../examples/vertical-social"><img src="../examples/vertical-social/preview.webp" width="280" alt="Vertical ad"></a>

[`vertical-social`](../examples/vertical-social), 7 s, 9:16. Three shots with hard cuts: the product lands, the offer, the call to action.

> A 7-second vertical ad for my steel bottle Aurora: it lands, comes in three colours at 30% off, ends on "Shop now".

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example vertical-social
```

## App promo

<a href="../examples/app-promo"><img src="../examples/app-promo/preview.webp" width="480" alt="App promo"></a>

[`app-promo`](../examples/app-promo), 11 s. Your app screenshots on a 3D phone, one sentence per screen.

> An 11-second promo for my app from these three screenshots, one short sentence for each.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example app-promo
```

## Podcast clip

<a href="../examples/podcast-clip"><img src="../examples/podcast-clip/preview.webp" width="280" alt="Podcast clip"></a>

[`podcast-clip`](../examples/podcast-clip), 9:16. A microphone, a wave that follows the voice, and captions from an SRT file. Give it your recording with `--audio`.

> A vertical clip from `episode.mp3` with captions from `episode.srt` and a wave that follows the voice.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example podcast-clip
```

## Title reveal

<a href="../examples/title-reveal"><img src="../examples/title-reveal/preview.webp" width="480" alt="Title reveal"></a>

[`title-reveal`](../examples/title-reveal), 5 s. A gold emblem turns in and the name lights up under it.

> A 5-second logo reveal for AURORA: a gold emblem turns in, sparks fly, the name fades in.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example title-reveal
```

## 3D title

<a href="../examples/3d-title"><img src="../examples/3d-title/preview.webp" width="480" alt="3D title"></a>

[`3d-title`](../examples/3d-title), 6 s. Small cubes fly in and build the words.

> A 3D title that says "SEASON TWO", built from small cubes that fly in.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example 3d-title
```

## Kinetic typography

<a href="../examples/kinetic-type"><img src="../examples/kinetic-type/preview.webp" width="480" alt="Kinetic typography"></a>

[`kinetic-type`](../examples/kinetic-type), 9 s. Words built letter by letter, in any frame shape.

> Kinetic typography for the sentence "Ideas in motion, frame by frame", white and yellow on black.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example kinetic-type
```

## Animated data

<a href="../examples/data-bars"><img src="../examples/data-bars/preview.webp" width="480" alt="Animated data"></a>

[`data-bars`](../examples/data-bars), 7 s. 3D bars grow and the numbers count up with them.

> Animate our yearly revenue as growing 3D bars: 12, 19, 31, 48 and 74 million, 2022 to 2026.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example data-bars
```

## Camera fly-through

<a href="../examples/fly-through"><img src="../examples/fly-through/preview.webp" width="480" alt="Camera fly-through"></a>

[`fly-through`](../examples/fly-through), 5 s. The camera flies through neon gates.

> A camera fly-through of a dark neon tunnel, 10 seconds, with motion blur.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example fly-through
```

## Music visual

<a href="../examples/audio-reactive"><img src="../examples/audio-reactive/preview.webp" width="480" alt="A stage with glowing rings and bars that move with the music"></a>

[`audio-reactive`](../examples/audio-reactive), 5 s. A stage that pulses with the music. Give it your track with `--audio track.mp3`. Here it is with sound:

https://github.com/user-attachments/assets/5769cc4d-3739-4275-9a2f-41fe842dbbde

> An abstract loop that pulses with `track.mp3`, square format for Instagram.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example audio-reactive
```

## Yours

Made a video with this skill? [Open an issue](https://github.com/cumalibilgic/cinematic-3d-video/issues/new?template=video.yml), and it can be added to the README.
