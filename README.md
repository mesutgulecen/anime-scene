# anime-scene

A Claude Code skill that makes anime-style scenes drawn entirely in code (Remotion): windy hillsides with trees, grass and clouds; weather and lighting (golden hour, storm, mist, snow); rainy pond and veranda. It asks what you want, shows one frame first, and renders a clip once you approve.

> **Credit:** adapted from [Code Frames](https://github.com/code-frames)' MIT-licensed [anime-scenes](https://github.com/code-frames/codeframes-anime-scenes), [anime-weather](https://github.com/code-frames/codeframes-anime-weather) and [anime-rain](https://github.com/code-frames/codeframes-anime-rain) skills, and improved with a guided question flow, autumn colour palettes, a short-clip recipe and a tested setup.

## Install

1. Copy this folder into your project as `.claude/skills/anime-scene` (or into `~/.claude/skills/anime-scene`).
2. Open Claude Code in a Remotion project and describe your scene in one sentence, for example: *"a windy autumn hillside at golden hour"*.

The skill sets up the Remotion engine on first use (it asks before creating a project). It needs only `react` and `remotion`; nothing is downloaded while rendering.

## What you get

| Family | Examples |
|---|---|
| Hillside / meadow | 15 tree species in the wind, grass, bushes, clouds, fence and poles, autumn palette |
| Weather and lighting | golden hour, storm with lightning, cold mist, snow, 20 s transformation |
| Rainy pond / veranda | drops, ripples, bending reflections, eave drips |

Rendering is heavy: a still takes seconds to a minute, a 20–24 s clip takes tens of minutes. The weather scene uses WebGL2 and a lot of GPU memory.

## Türkçe

Türkçe yazarsanız skill, `tr/SKILL.tr.md` içindeki Türkçe söyleyişle aynı akışı izler.

## Licence

MIT, see `LICENSE`.
