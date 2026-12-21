import {Config} from '@remotion/cli/config';
// Required for the weather scene (WebGL2). Use together with cpu2d.ts; on its own it can turn 2D scenes black.
Config.setChromiumOpenGlRenderer('angle');
