// Keep 2D canvases on the CPU: with angle on (needed for WebGL) Chrome puts every 2D canvas on the GPU;
// the scene paints hundreds of big canvases, so GPU memory fills up and the WebGL context is lost / frames come out black.
// This file must be the first import (src/index.ts). It does not touch the engine files.
const orig = HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, opts?: unknown) {
  if (type === '2d') opts = {...((opts as object) || {}), willReadFrequently: true};
  return (orig as (t: string, o?: unknown) => unknown).call(this, type, opts);
} as typeof HTMLCanvasElement.prototype.getContext;
