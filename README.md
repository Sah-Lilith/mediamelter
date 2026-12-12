


# MediaMelter

# ARTIST'S MANIFESTO ON AI
i used AI only as a coding assistant while drafting this tool’s source code. the tool doesn’t use generative image models and doesn’t make artwork. any art you make with it is yours.

i think AI should be a tool for artists, not a stand-in for them. to paraphrase Susan Sontag: art is a form of consciousness, a way of pushing into the frontiers of experience and bringing something back.
that takes feeling, lived experience, culture, risk, and accountability. a computer can’t feel, so it shouldn’t be in charge of making art. AI can help build the tools but the art has to come from the people.

# **✦ Starry Stuff ✦**
Real-time glitch art and databending/datamoshing tool that runs entirely in your browser. Load images, videos and audio, melt, sort, displace and corrupt them, mix several sources together, react to music, and export stills, frame sequences or video with audio.

> Status: early. It runs as a single web page or as a desktop app (Windows, macOS, Linux).

## Desktop app

The desktop app wraps the same `index.html` in Electron. It works offline and has no network access.

```
npm install
npm start          # run it
npm run dist       # build an installer for your own OS into dist/
```

The builds are unsigned. On Windows choose **More info → Run anyway** at the SmartScreen prompt. On macOS right-click the app and choose **Open** the first time.

## Run it in a browser

It is a single file with no dependencies and no build step.

- Open `index.html` in a browser (Chrome or Edge recommended), or
- serve the folder: `python3 -m http.server` and visit `http://localhost:8000`.

To host it on GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / root**.

## Privacy

Everything happens locally in your browser. Loaded media is never uploaded, and the page makes no network requests. Presets and scenes are stored in your browser's local storage.

## What it does

- **GPU rendering**: the effects run on the graphics card at a working width of up to 1920 px (set under Export).
- **Melt**: directional drip, optical-flow melt (video), luminance displacement, re-inject and live video feed.
- **Color**: RGB split, bit crush, XOR, palette quantizing with dither, and custom palettes (editor, hex import, extract from the picture).
- **Retro**: VHS (wobble, tracking bands, colour bleed, grain) and CRT (curvature, scanlines, phosphor, vignette).
- **Pixel sort**: by luma, red, green, blue, hue, saturation, brightest channel or chroma, in eight directions including diagonals, with a full-line option.
- **Corruption**: JPEG, WebP or raw-pixel byte damage with eight damage types, plus corruption chance and a keep-intact amount.
- **Datamosh**: true datamosh (a real video codec with its keyframes dropped, plus smears and cuts) and a motion-based look-alike.
- **Time**: slit-scan, random frame swap, stutter and loop, frame stepping.
- **Several sources**: interlace, random square and rectangle chunks, a random-frames-of-itself mode (random chopped and moved bits for images), or a draggable timeline with glitchy transitions. Combine amount, chance and hold, a primary source, per-source effects.
- **Mask**: one global mask with paint-style selection tools (brush, rectangle, ellipse, freehand, polygon, contiguous) that limits where the effects you pick apply, while the others still cover the whole picture.
- **Audio**: multiple audio sources, audio-reactive modulators, record to the end of an audio file.
- **Control**: multiple LFOs, MIDI CC learn, presets, scenes (keyboard or MIDI recall), parameter automation, project files, lockable randomize.
- **Export**: stills, PNG frame zips, and video with the original audio. Frame rate option.

## Keys

`Space` play/pause · `←` `→` step · `S` save still · `1`-`9` show one source, `0` all · `Shift+1`-`Shift+8` recall scene · `+` `-` zoom the view (or use the mouse wheel; middle-drag to pan)

## MIDI

Uses the Web MIDI API (Chrome and Edge). Click **MIDI learn**, click a slider, then move a knob that sends a CC. Scenes recall with program change 0-7 or notes C4-G4.

## Browser notes

Video recording uses `MediaRecorder` and saves MP4 or WebM depending on the browser. Keep the tab in front while recording.
