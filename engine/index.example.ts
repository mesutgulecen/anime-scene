import './cpu2d';   // must be the first import: keeps 2D canvases on the CPU (GPU memory must not fill up), see cpu2d.ts
import {registerRoot} from 'remotion';
import {Root} from './Root';
registerRoot(Root);
