<h1 align="center">cinematic-3d-video</h1>

<p align="center">
  <b>Type one sentence, get a rendered 3D video.</b><br>
  A <a href="https://docs.claude.com">Claude skill</a> that writes a 3D scene as code, renders it frame by frame and hands you an MP4.
</p>

<p align="center">
  <a href="https://github.com/cumalibilgic/cinematic-3d-video/actions/workflows/ci.yml"><img src="https://github.com/cumalibilgic/cinematic-3d-video/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://github.com/cumalibilgic/cinematic-3d-video/releases"><img src="https://img.shields.io/github/v/release/cumalibilgic/cinematic-3d-video" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/cumalibilgic/cinematic-3d-video" alt="License: MIT"></a>
</p>

<p align="center">
  <a href="README.tr.md">Türkçe</a> · <a href="docs/gallery.md">Gallery</a> · <a href="#install">Install</a> · <a href="#what-to-ask">What to ask</a> · <a href="docs/guide.md">Guide</a>
</p>

<p align="center">
  <img src="docs/pulse-en.webp" width="100%" alt="PULSE: a 12-second launch film for a made-up API monitoring tool"><br>
  <sub>PULSE, a launch film for a made-up API monitoring tool: 12 seconds, three shots, all code. By <a href="https://github.com/250541024">@250541024</a>.</sub>
</p>

**You write:**

> Make a 10-second cinematic 3D intro for "AURORA" with glowing rings and a slow camera orbit.

**You get** an MP4. Claude writes the scene, checks a few still frames, renders the video on your computer and hands it to you with
the scene, so you can ask for changes ("warmer light", "slower camera").

## Examples

<table>
  <tr>
    <td align="center"><a href="examples/golden-hour"><img src="examples/golden-hour/preview.webp" width="440" alt="A sailing boat at sunset"></a><br><sub>Golden hour at sea</sub></td>
    <td align="center" rowspan="2"><a href="examples/vertical-social"><img src="examples/vertical-social/preview.webp" width="296" alt="Vertical social ad"></a><br><sub>Vertical ad for Reels and Shorts</sub></td>
  </tr>
  <tr>
    <td align="center"><a href="examples/product-turntable"><img src="examples/product-turntable/preview.webp" width="440" alt="A perfume bottle turning in studio light"></a><br><sub>Product turntable</sub></td>
  </tr>
</table>

**[See all of them in the gallery](docs/gallery.md)**, each with a prompt to try and a command to start from it: `title-reveal`, `fly-through`,
`3d-title`, `kinetic-type`, `data-bars`, `app-promo`, `podcast-clip`, `audio-reactive` and `pulse`.

Videos can have music and sound effects: [play one with sound](examples/audio-reactive/preview.mp4).

## Quick start

**1. Get the tools:** Node.js 22+, git, ffmpeg, and Chrome or Edge. Then open a new terminal.

**Windows** (Edge, which is already there, is enough as the browser):

```powershell
winget install OpenJS.NodeJS.LTS Git.Git Gyan.FFmpeg
```

**macOS**, with [Homebrew](https://brew.sh) (leave out the last line if you have Chrome or Edge):

```bash
brew install node git ffmpeg
brew install --cask google-chrome
```

**Linux** (Debian, Ubuntu). Get Node.js 22 or newer from [nodejs.org](https://nodejs.org/en/download), because the one from apt is too old, and
[Chrome](https://www.google.com/chrome/), then:

```bash
sudo apt update && sudo apt install git ffmpeg
```

A graphics card is not required, but it makes rendering much faster.

**2. See it work.** This makes a five-second video with your name in it, `hello.mp4` in the current folder. Answer `y` if npx asks:

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --hello "Ada"
```

<details>
<summary><b>Something went wrong?</b></summary>

- `EALLOWGIT`? The `--allow-git=root` part is missing: npm 12 downloads from GitHub only with it.
- PowerShell says that running scripts is disabled? Type `npx.cmd` instead of `npx`.
- `npx` is not found, or the error names `git`? Then Node.js or git from step 1 is missing, or the terminal is still the old one.
- For anything else, run the command with `--doctor --deep` instead of `--hello "Ada"`: it starts ffmpeg and the browser and says how to fix what does not work.

</details>

**3. Install the skill.** Install [Claude Code](https://code.claude.com/docs) if you do not have it (it needs a paid Claude plan or an API account).
Start it, or restart it if it was open, and type:

```
/plugin install cinematic-3d-video --marketplace cumalibilgic/cinematic-3d-video
```

**4. Ask for a video,** in your own words. [What to ask](#what-to-ask) has a few prompts to start from.

## Install

The tools and the plugin command are in [Quick start](#quick-start); the plugin is the recommended way. For photoreal videos also install
[Blender](https://www.blender.org/download/) 4.x or 5.x (on Windows `winget install BlenderFoundation.Blender`); everything else works without it.

<details>
<summary><b>Update the plugin, or install it on an older Claude Code</b></summary>

To update, run these and restart Claude Code:

```bash
claude plugin marketplace update cinematic-3d-video
claude plugin update cinematic-3d-video@cinematic-3d-video
```

To get new releases automatically, turn it on once: type `/plugin` in Claude Code, open the **Marketplaces** tab, select
`cinematic-3d-video` and turn on auto-update. It is off by default.

On Claude Code older than 2.1.275, add the marketplace first:

```
/plugin marketplace add cumalibilgic/cinematic-3d-video
/plugin install cinematic-3d-video@cinematic-3d-video
```

</details>

<details>
<summary><b>Claude.ai or the desktop app</b></summary>

Download [`cinematic-3d-video.zip`](https://github.com/cumalibilgic/cinematic-3d-video/releases/latest/download/cinematic-3d-video.zip)
from the latest release and upload it under *Settings, Capabilities, Skills*. The skill needs a session that can run
Node, ffmpeg and Chrome, so it works best in Claude Code or a desktop session with code execution.

To build the zip yourself, zip the `cinematic-3d-video` folder; the zip must contain that folder with `SKILL.md` inside.

</details>

<details>
<summary><b>As a skill folder, to edit the skill or stay on a release</b></summary>

Use this instead of the plugin, not next to it: Claude would see the skill twice.

```bash
# macOS / Linux
git clone https://github.com/cumalibilgic/cinematic-3d-video ~/.claude/skills/cinematic-3d-video
# Windows (PowerShell)
git clone https://github.com/cumalibilgic/cinematic-3d-video "$env:USERPROFILE\.claude\skills\cinematic-3d-video"
```

Run `git pull` in that folder to update. `git clone` follows `main`, where finished work lands between
[releases](https://github.com/cumalibilgic/cinematic-3d-video/releases); an installed plugin gets only releases. To keep the folder on the latest release, run this in it, and again after `git fetch` to move to a newer one:

```bash
git checkout "$(git describe --tags --abbrev=0 origin/main)"
```

</details>

<details>
<summary><b>Antigravity (App, CLI, IDE)</b></summary>

`SKILL.md` follows the open Agent Skills format. Antigravity finds it in its global skills folder, or in
`.agents/skills/cinematic-3d-video` inside a workspace:

```bash
# macOS / Linux
git clone https://github.com/cumalibilgic/cinematic-3d-video ~/.gemini/config/skills/cinematic-3d-video
# Windows (PowerShell)
git clone https://github.com/cumalibilgic/cinematic-3d-video "$env:USERPROFILE\.gemini\config\skills\cinematic-3d-video"
```

</details>

## What to ask

Describe the video; Claude runs the commands. Some prompts to start from:

- *"A 6-second product turntable of a glossy black wireless earbud case on a reflective floor, soft studio light."*
- *"A camera fly-through of a neon city made of floating cubes, 15 seconds, 4k, with motion blur."*
- *"A transparent logo sting for 'NOVA' I can drop over my YouTube videos."*
- *"An abstract loop that pulses with `track.mp3`, square format for Instagram."*

The [gallery](docs/gallery.md) has one for every example.

## How it works

```
scene.html (Three.js)  -->  headless Chrome, one frame at a time  -->  ffmpeg  -->  video.mp4
```

The renderer steps a virtual clock instead of recording in real time, so a heavy scene takes longer to render but never
stutters. It has no npm dependencies. For photoreal work there is a headless Blender path.

## Made with cinematic-3d-video

<table>
  <tr>
    <td width="400"><img src="https://github.com/user-attachments/assets/0bfd4584-9e16-4e26-b852-092b5c7579d4" width="380" alt="RepoDNA promo video"></td>
    <td><b><a href="https://github.com/Cihanak1/RepoDNA">RepoDNA</a> promo</b> by <a href="https://github.com/Cihanak1">@Cihanak1</a><br>30 seconds, in 16:9 and 4:5 (<a href="https://github.com/cumalibilgic/cinematic-3d-video/issues/47">#47</a>)</td>
  </tr>
</table>

Made one? [Open an issue](https://github.com/cumalibilgic/cinematic-3d-video/issues/new?template=video.yml) with a link or a GIF, and it can
be added here.

## More

- [Gallery](docs/gallery.md): every example, with a prompt and a command
- [Guide](docs/guide.md): render by hand, every common option, the examples, what is in the repository, known limits
- [Page contract](references/contract.md): render your own web page, with or without Three.js
- [Troubleshooting](references/troubleshooting.md): black frames, slow renders, QA warnings
- [Contributing](CONTRIBUTING.md): tests and pull requests

Thanks to [@250541024](https://github.com/250541024), [@EmreCansever](https://github.com/EmreCansever),
[@Ohualtex](https://github.com/Ohualtex) and [@Cihanak1](https://github.com/Cihanak1) for their contributions.

MIT licensed, see [LICENSE](LICENSE). If this skill saved you time, a ⭐ helps other people find it.
