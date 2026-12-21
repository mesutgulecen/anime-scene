// anime-scene: ready-made scenes of all three engines in one Root (hillside/meadow, weather and lighting, rain).
// In a Remotion project use this as src/Root.tsx (or add its <Composition>s to your existing Root).
// The weather scene uses WebGL2: remotion.config.ts must contain Config.setChromiumOpenGlRenderer('angle');
// Add --timeout=300000 to render commands: every browser tab paints the scene once on its first frame (30-60 s).
import React from 'react';
import {Composition} from 'remotion';
import {Hillside, HILLSIDE_SEC} from './anime/hillside/Hillside';
import {Forest, FOREST_SEC} from './anime/forest/Forest';
import {TreeSpecies} from './anime/tree/TreeSpecies';
import {WindClip, WIND_CLIPS} from './anime/WindScene';
import {HighlandScene} from './anime/highland/Highland';
import {RainPond, POND_SEC} from './anime/rain/PondScene';
import {RainCozy, COZY_SEC} from './anime/rain/RainScene';

// a mood made from one sentence = a few numbers written over a preset ("light rainy autumn evening")
const AUTUMN_EVENING = {
  skyTop: [64, 60, 92], skyMid: [150, 118, 120], skyHor: [232, 146, 96], sunVis: 0.45, sunCol: [255, 170, 96],
  cumulus: 0.6, overcast: 0.6, rim: 1.0, rimCol: [255, 140, 60], warmth: 2.4, sat: 0.95, exposure: 0.9,
  haze: 0.55, hazeCol: [220, 150, 110], rain: 0.55, wind: 0.6,
} as const;

// autumn hillside: `palette` for WindClip (warm sky, dry meadow) + autumn species + warm: 1
const AUTUMN = {
  sky: ['#3a5a9a', '#6f93c4', '#d3c7b0', '#f2dcb4'] as [string, string, string, string], hill: '#b3a08c',
  ground: ['#cdb06a', '#a98443', '#5e4a26'] as [string, string, string],
  bladeDark: ['#6a5326', '#7a5e2a', '#5a4a24', '#80622c'], bladeTip: ['#d8b86a', '#e6c97c', '#c9a65a', '#bf8f4a', '#e0b870'],
};
const AUTUMN_TREES = {mode: 'plain' as const, warm: 1, t0: 5.6, palette: AUTUMN, trees: [
  {id: 'faded', seed: 4, x: 1010, base: 985, scale: 0.8}, {id: 'rust', seed: 5, x: 600, base: 1010, scale: 1.25},
  {id: 'autumn', seed: 7, x: 1400, base: 1000, scale: 1.0}, {id: 'shrubDry', seed: 3, x: 1750, base: 1005, scale: 1.7}]};

const HD = {fps: 30, width: 1920, height: 1080} as const;

export const Root: React.FC = () => (
  <>
    {/* ===== HILLSIDE / MEADOW (motor: hillside + tree + forest) ===== */}
    <Composition id="Hillside-move" component={Hillside} defaultProps={{}} durationInFrames={HILLSIDE_SEC * 30} {...HD} />
    <Composition id="Hillside-still" component={Hillside} defaultProps={{at: 7.6, opts: {}}} durationInFrames={1} {...HD} />
    {(['still', 'move'] as const).map((m) => (
      <Composition key={m} id={`AnimeForest-${m}`} component={Forest} defaultProps={{mode: m}} durationInFrames={m === 'move' ? FOREST_SEC * 30 : 1} fps={30} width={1280} height={720} />
    ))}
    {[0, 1].map((pg) => <Composition key={`sp${pg}`} id={`AnimeTreeSpecies-${pg}`} component={TreeSpecies} defaultProps={{page: pg, seed: 0}} durationInFrames={1} {...HD} />)}
    {Object.entries(WIND_CLIPS).map(([k, v]) => <Composition key={k} id={`WindScene-${k}`} component={WindClip} defaultProps={v.p} durationInFrames={Math.round(v.sec * 30)} {...HD} />)}

    <Composition id="Autumn-still" component={WindClip} defaultProps={AUTUMN_TREES} durationInFrames={1} {...HD} />
    <Composition id="Autumn-move" component={WindClip} defaultProps={AUTUMN_TREES} durationInFrames={6 * 30} {...HD} />

    {/* ===== WEATHER AND LIGHTING (motor: highland, WebGL2) ===== */}
    <Composition id="Weather-timelapse" component={HighlandScene} defaultProps={{mode: 'timelapse' as const}} durationInFrames={20 * 30} {...HD} />
    <Composition id="Weather-still" component={HighlandScene} defaultProps={{mode: 'timelapse' as const, at: 1.5}} durationInFrames={1} {...HD} />
    <Composition id="Weather-preset" component={HighlandScene} defaultProps={{mode: 'preset' as const, preset: 'golden_hour' as const}} durationInFrames={8 * 30} {...HD} />
    <Composition id="Weather-storm-still" component={HighlandScene} defaultProps={{mode: 'timelapse' as const, at: 6.5}} durationInFrames={1} {...HD} />
    <Composition id="Weather-mist-still" component={HighlandScene} defaultProps={{mode: 'preset' as const, preset: 'cold_mist' as const, at: 2}} durationInFrames={1} {...HD} />
    <Composition id="Weather-snow-still" component={HighlandScene} defaultProps={{mode: 'preset' as const, preset: 'snow' as const, at: 2}} durationInFrames={1} {...HD} />
    <Composition id="Weather-wipe" component={HighlandScene} defaultProps={{mode: 'wipe' as const, a: 'flat' as const, b: 'golden_hour' as const}} durationInFrames={6 * 30} {...HD} />
    <Composition id="Weather-autumn" component={HighlandScene} defaultProps={{mode: 'preset' as const, preset: 'golden_hour' as const, custom: AUTUMN_EVENING as never}} durationInFrames={8 * 30} {...HD} />
    <Composition id="Weather-autumn-still" component={HighlandScene} defaultProps={{mode: 'preset' as const, preset: 'golden_hour' as const, custom: AUTUMN_EVENING as never, at: 2}} durationInFrames={1} {...HD} />

    {/* ===== RAIN (engine: rain; pond and veranda) ===== */}
    <Composition id="RainPond-move" component={RainPond} defaultProps={{}} durationInFrames={POND_SEC * 30} {...HD} />
    <Composition id="RainPond-still" component={RainPond} defaultProps={{at: 9, opts: {}}} durationInFrames={1} {...HD} />
    <Composition id="RainPond-drizzle" component={RainPond} defaultProps={{at: 9, opts: {amount: 0.3}}} durationInFrames={1} {...HD} />
    <Composition id="RainPond-downpour" component={RainPond} defaultProps={{at: 9, opts: {amount: 1.6}}} durationInFrames={1} {...HD} />
    <Composition id="RainCozy-move" component={RainCozy} defaultProps={{}} durationInFrames={COZY_SEC * 30} {...HD} />
    <Composition id="RainCozy-still" component={RainCozy} defaultProps={{at: 6, opts: {}}} durationInFrames={1} {...HD} />
  </>
);
export const RemotionRoot = Root;
