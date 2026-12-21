---
name: anime-scene
description: Makes anime-style scenes drawn entirely in code (Remotion) and guides the user step by step - asks what they want, offers choices, shows one still first, renders a clip only after approval. Three engines - windy hillside/meadow with trees, grass, bushes and clouds; weather and lighting (golden hour, storm, lightning, mist, snow); rainy pond and veranda (drops, ripples, bending reflections). Use for "anime scene", "anime landscape", trees in the wind, autumn hillside, rain scene, pond, storm, snow, mist, golden hour, or to change the season, light, rain or wind of such a scene. Türkçe kullanıcı için tr/SKILL.tr.md.
---

# Anime scene (guided)

Everything is drawn in code: no AI images, stock video or downloaded textures. Every frame is a pure function of time (no `Math.random`), so the same frame always renders the same.

**Language:** talk to the user in the language they write. If they write Turkish, use the wording in `tr/SKILL.tr.md` (same flow). File, variable and command names stay in English.

## How to talk to the user
The user is a filmmaker or content creator, not a programmer. **Never say setting names (`amount`, `warm`, `palette`, `STRIKE_T`, `knob`, `warp`...), engine names or commands to the user**; use plain words ("rain strength", "warm autumn colours", "the moment the lightning strikes"). Setting names are only for your own work in this file.

## Flow (every request, in this order)
1. **Read the sentence, don't ask.** Take what the user already said (place, season, weather, strength, length) and don't ask it again. Fill gaps with defaults. If the user says "doesn't matter", take the option marked **(Recommended)**.
2. **Honesty gate.** If the request goes beyond what the three engines can do (table below), say so **immediately** and offer the 2–3 closest realistic options. For someone who wants everything, say "a new scene means hours of work".
3. **Ask, offer choices** (one round at most, 4 questions): scene family first, then 2–3 questions for that family, all in the same message. Use `AskUserQuestion` if available, otherwise a short numbered list; one option per question is marked "(Recommended)". Once the family is chosen, read the matching `guides/` file (species, setting names and ranges are there).
4. **Summary + approval.** One paragraph with the choices, which ready-made scene it will be built from, and the estimated time.
5. **Setup check** (once per project, below), then **one still**. Open the still with `Read`, **critique it yourself** against the checklist, fix if needed, then show it. Even if the user asks directly for a clip, make a still first and say so ("let's look at one frame first, 1–2 min").
6. **Revision loop.** Translate the user's wish into one setting ("more rain" = `amount`), re-render the still. If three tries don't work, stop and explain.
7. **Clip.** Draft first (`--scale=0.5`), full resolution after approval. Tell the time before starting; run long renders in the background.
8. **Delivery.** Give the file path and a one-line summary of the settings so the same scene can be reproduced.

## What is where (honesty table)
| Request | Hillside/meadow | Weather and lighting | Pond | Veranda |
|---|---|---|---|---|
| trees, grass, bushes, clouds in wind | **yes** (15 tree species) | a little (one oak, valley) | trees yes | trees yes |
| rain | no | **yes** (`rain`, over the valley) | **yes** (drops, ripples, reflection) | **yes** (eave drips, puddle) |
| lightning | no | **only here** | no | no |
| snow, mist | no | **only here** | no | no |
| lake / pond, water reflection | no | river (in the valley) | **only here** | puddle |
| night | no (evening via `palette`) | **no preset**; build with `custom` numbers, look at the still first | no (dusk) | no (lantern lit) |
| season: autumn | **yes** (`palette`) | via `custom` | no | no |
| season: bare winter trees, spring blossom | species **missing** (a new species must be added) | snow yes | no | no |
| a place of their own (e.g. lakeside + night + lightning) | a new scene must be written: **hours**, not a clip | | | |

The engines **do not mix**: no storm on the hillside, no lightning over the pond. If the request mixes them, say: "Not all in one ready scene. Closest three options: A, B, C." (Real example: "night lakeside + downpour + lightning" → A: stormy night valley (weather, river), B: rainy pond, no lightning, dusk (**Recommended**: light and quick), C: new scene. Don't call dusk "night"; say plainly "no night, but dusk".)

## Questions (by chosen family; at most 4 asked)
**Family (always):** Windy hillside/meadow (Recommended, most ready) / Weather and lighting / Rainy pond / Rainy veranda. Output (always, same message): one still (Recommended) / short clip (how many seconds?) / full scene clip.

**Hillside / meadow → 2–3 questions**
1. Ready full scene (24 s, summer, camera glides; `Hillside-*`) or their own trees (`WindClip`)?
2. Season: summer (Recommended) / autumn (`autumn`, `rust`, `faded`, `shrubDry` species + `warm: 1` **and** `palette`; see `AUTUMN` in `Root.example.tsx`. Without `palette` the ground stays summer green).
3. Trees: one old tree / group of three / row; wind: light breeze / strong gust (the gust is aligned to the middle of the clip with `t0`). For bushes, fence, poles (`guides/bushes.md`, `guides/poles-fences.md`) use `AnimeForest-*`.

**Weather and lighting → 2–3 questions**
1. Mood: golden hour / storm + lightning / cold mist / snow / their own sentence (numbers over a preset via `custom`, see `AUTUMN_EVENING`; table in `guides/weather.md`).
2. One moment (`mode: 'preset'`), a 20 s transformation (`timelapse`: golden hour → storm → mist → snow) or a before/after wipe (`wipe`)?
3. If lightning: at which second (`STRIKE_T`, default 8.0 s; **in a short clip it must not strike before the clip starts**, see below).

**Rainy pond / veranda → 2–3 questions**
1. Strength: drizzle (`amount: 0.3`) / normal (1, Recommended) / downpour (1.6) / drizzle to downpour (`knob`). On the veranda the same number is `opts.amount`; plus `wet` (wet ground).
2. A wind gust? (pond: between 6–13 s; in a short clip don't cut the gust in half, shift with `t0`).
3. Camera (pond only): slow push-in (Recommended) / fixed (`opts.lock: <seconds>`). Koi, lantern and hanging branch are in the scene; reflection bend `warp` and `shimmer` stay on.

## Short clip (user wants 10 s, scene is 20–24 s)
Don't shorten scene durations, take a **frame range**: `--frames=0-299` (first 10 s). The key moment (lightning at 8 s, pond gust 6–13 s, hillside gust ~7.5 s) must fall inside the range: shift the range (`--frames=150-449`), or pull `STRIKE_T` (weather.ts) earlier, or give `t0` on the pond. A moment outside the range is never seen; say so in the summary.

## Setup (once per project)
1. **Remotion project.** If `package.json` has no `remotion`, **ask first**, then: `npx create-video@latest --blank` (Node 18+). Tested with Remotion 4.0.529, React 19.
2. **Copy the engine:** this skill's `engine/anime/` folder to the project's `src/anime/`; `engine/cpu2d.ts` as `src/cpu2d.ts`.
3. **Register:** `engine/Root.example.tsx` → `src/Root.tsx` (in an empty project; otherwise add its `<Composition>`s to the existing Root). `engine/index.example.ts` → `src/index.ts` (**`import './cpu2d'` must be the first line**).
4. **Render setting:** `engine/remotion.config.example.ts` → `remotion.config.ts` (`Config.setChromiumOpenGlRenderer('angle')`). The weather scene needs WebGL2 and fails with "WebGL2 is not available" without it. **Never enable it without `cpu2d.ts`:** with angle on, Chrome puts every 2D canvas on the GPU, GPU memory fills up, the hillside scene renders black and the weather scene crashes (seen on a 16 GB Mac).
5. **Check:** `npx remotion still Hillside-still out/check.png --timeout=300000` must work and give a sunny hillside. **Open the frame with `Read`: the file should be several MB; under 100 KB or black means the setup is broken**, fix it before installing anything else.

The engine needs only `react` and `remotion`; nothing is downloaded at render time.

## Commands
| What | Command |
|---|---|
| one still | `npx remotion still <CompositionId> out/name.png --timeout=300000` |
| draft clip | `npx remotion render <CompositionId> out/name.mp4 --timeout=300000 --concurrency=4 --scale=0.5` |
| full clip | `npx remotion render <CompositionId> out/name.mp4 --timeout=300000 --concurrency=4` |
| studio | `npx remotion studio` (**refresh the page** when changing scenes: engines keep small module-level settings per scene; renders are unaffected, Studio may keep the old scene's settings) |

Write long-output commands to a log file (`... > out/render.log 2>&1`) instead of the screen; on errors read the end of the log. Ask before starting a render and run it in the background.

## Ready compositions (`Root.example.tsx`)
- Hillside: `Hillside-move` / `Hillside-still` (24 s; still takes an `at` second), `AnimeForest-still|move` (1280x720, meadow with fence and poles), `AnimeTreeSpecies-0|1` (species sheets), `WindScene-<key>`: `oak poplar pine trio branch jelly layers cloth leafcloth grass autumn`, `Autumn-still|move` (autumn hillside).
- Weather: `Weather-timelapse` (20 s), `Weather-still`, `Weather-preset` (`preset: flat|golden_hour|storm|cold_mist|snow`), `Weather-wipe`, `Weather-autumn(-still)`, `Weather-storm-still`, `-mist-still`, `-snow-still`.
- Rain: `RainPond-move|still|drizzle|downpour`, `RainCozy-move|still`.

A composition id contains only ASCII letters, digits and `-` (otherwise Remotion errors). Add a new scene **without breaking the old one**, under a new id (one `<Composition>` in `Root.tsx`); copy a ready one, don't start from an empty file.

## Frame checklist (look yourself before showing the user)
- Does the scene fit the frame, is the main subject (tree, pond, valley) visible, are the edges empty?
- Broken colours: is the whole frame black/white/grey? (Weather scene renders black if WebGL is off → setup step 4.)
- Trees too small, or foreground grass off-ground vivid green (when autumn is wanted)? Do the leaves fit the season?
- Does rain look like a "scratched screen", a cluster of white lines? (lower `amount`.) Does lightning whiten the whole frame in the weather scene? (it must not.)
- Is there a water reflection that bends with the rain (compare side by side with `warp: false`)?
- Does the same tree repeat (same seed/scale)? No text, logo or extra element was added.

## Rules
- **One still first, then video.** Never start a clip without looking at the still. For a clip, render and inspect a still from the start, middle and end.
- **No frozen frames:** the scene is rendered in motion, even for a still moment.
- For close-ups don't scale the output up: render **locally** with `view`/`zoom` (stays sharp).
- Keep numbers in the range the presets use: `halation ≤ 0.15`, `haze ≤ 0.9`, `rim ≤ 1.8`, near rain layer faint and thin. More looks like a "filter".
- No dimming of the whole frame (in a storm darkness comes from far to near); rain doesn't start before the clouds; lightning is 2 frames on, 2 frames off.
- Never add `Math.random` to the paint loop; use a hash even for colour (otherwise the whole layout shifts).
- Rendering is heavy: `--concurrency=4` (less on a small machine), `--scale=0.5` for drafts; every browser tab paints the scene once (30–85 s) and its first frame arrives that late, so always `--timeout=300000`.

## Time estimates (tell the user up front)
Measured on a MacBook, Apple M5, 16 GB; varies by machine:
| Job | Time |
|---|---|
| hillside, own trees (`WindClip`) one still | 5–7 s |
| full hillside scene (`Hillside-still`) one still | 30–40 s (~85 s the first time) |
| rainy veranda one still | ~13 s |
| rainy pond close-up one still | ~33 s |
| 3 s draft clip (`--scale=0.5`): hillside / veranda | ~9 s / ~31 s |
| full scene clip 20–24 s, 1080p | tens of minutes (earlier measurement: a 24 s custom scene at half resolution took 10 min) |
| weather and lighting one still | heavy, can take long; always try with a 5 min limit (see below) |

### Weather engine note (WebGL2, heavy)
The weather scene uses WebGL2 and a lot of GPU memory. With little memory the WebGL context can be lost (a "Highland shader:" error); `cpu2d.ts` removes that error but frames get slower. If the user picks weather, first try `Weather-still` with a **5 min limit** (`--timeout=300000`); if it doesn't finish, don't force it: steer to the rain or hillside scene.

## When the user wants something permanent
For "always autumn", "rain is always a downpour", update the matching default in the list below in this file and follow it from then on.

Defaults: time of day afternoon, season summer, wind steady breeze + one strong gust at ~7 s, weather transformation 20 s (golden hour → storm → mist → snow), rain `amount: 1` and ~9° slant, camera low 1.35 m and a 20 s push-in, size 1920x1080, 30 fps.

## Safety and licence
The code imports only `react` and `remotion`; no network, `eval` or file access. **Don't add** network/exec code to the engine files. MIT licence: `LICENSE` stays with every copy.
