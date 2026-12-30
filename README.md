# Remotion product videos

[![checks](https://github.com/2xDeveloper/remotion-product-videos/actions/workflows/checks.yml/badge.svg)](https://github.com/2xDeveloper/remotion-product-videos/actions/workflows/checks.yml)

Short product and explainer videos written as React components and rendered frame by frame with [Remotion](https://www.remotion.dev). It is for people who want to see how titles, scenes and effects can be made with code, without a video editor.

![Five frames from the two how-to videos: a small green dinosaur on a round screen, chat bubbles and a pairing code](docs/how-to-videos.jpg)

## What it does

- `HowToUse` (56 seconds, 1080 x 1920) shows in ten scenes what [HeyBuddy](https://github.com/2xDeveloper/heybuddy), a talking character for the car dashboard, can do.
- `SetUp` (41 seconds, 1080 x 1920) shows how to set it up, from the power cable to the first question.
- `TapeTitles` (10 seconds, 1920 x 1080 and 1080 x 1920) shows titles that look like an old video tape and cut on a beat.
- `PiBoard` (5 seconds, 1920 x 1080) shows a Raspberry Pi 3 with labels that point to its parts.
- There is no filmed material. The only image files are the faces of HeyBuddy. Everything else is drawn in code.

![Four frames of the tape titles: letters snap in with color smears, then the last card types its text](docs/tape-titles.jpg)

## How it works

[`src/Root.tsx`](src/Root.tsx) lists the videos with their size and length. Each video is a React component that reads the current frame number and draws that one frame. Remotion opens the component in a headless browser, takes a picture of every frame and joins the pictures into a video file.

- **Scene lengths follow the narration.** [`src/how-to/SceneSeries.tsx`](src/how-to/SceneSeries.tsx) makes a scene longer when its spoken line needs more time, and gets the length of the whole video from the same numbers.
- **Shared parts for the how-to videos.** [`src/how-to/kit.tsx`](src/how-to/kit.tsx) holds the round screen, chat bubbles that type themselves, chips and a phone, so each scene stays short.
- **Everything sits on a beat grid.** [`src/tape/beat.ts`](src/tape/beat.ts) turns 140 beats per minute into frame numbers. The cuts, the color split and the torn picture in [`src/tape/effects.tsx`](src/tape/effects.tsx) use the same grid.
- **Random, but the same every time.** The letters in [`src/tape/GlitchText.tsx`](src/tape/GlitchText.tsx) snap in out of order. Their random numbers come from a fixed formula, so a frame looks the same in every render.
- **Callouts are data.** In [`src/board/PiBoard.tsx`](src/board/PiBoard.tsx) each label is a title, a text, a point on the board and a place next to it. The line between them grows on its own.

![The last frame of the Raspberry Pi 3 video with six labels](docs/pi-board.jpg)

## Run it

You need Node.js 20.19 or newer. Rendering needs the internet, because the fonts come from Google Fonts.

```
npm ci
npm run studio
```

This opens the Remotion Studio in the browser, where every video can be played. To make a picture or a video file:

```
npx remotion still PiBoard out/pi-board.png --frame=149
npx remotion render TapeTitles-Wide out/tape-titles.mp4
```

The names are `HowToUse`, `SetUp`, `TapeTitles-Wide`, `TapeTitles-Tall` and `PiBoard`. The first render downloads a headless Chrome. To use a Chrome that is already installed, add `--browser-executable="path/to/chrome"`.

`npm run lint` checks the code style and the types.

The spoken narration and the music are not included. To add your own narration:

1. Put MP3 files into `public/vo/`, named `how-to-use-0.mp3` to `how-to-use-9.mp3` and `set-up-0.mp3` to `set-up-7.mp3`, one for each scene.
2. Write their lengths in seconds into [`src/how-to/narration.json`](src/how-to/narration.json).
3. Set `voice` to `true` in [`src/Root.tsx`](src/Root.tsx).

## Built with

Remotion 4, React 19 and TypeScript. Fonts and licenses are listed in [CREDITS.md](CREDITS.md).

## Status

Finished videos, made between May and October 2026. In December 2026 they were joined into one project and changed to the current name of the product.
